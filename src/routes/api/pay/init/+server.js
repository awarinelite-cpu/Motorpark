import { json } from '@sveltejs/kit';
import { randomBytes } from 'node:crypto';
import { ConfigError, adminDb, userFrom, FieldValue } from '$lib/server/admin';
import { initTransaction, claimId, lagosToday } from '$lib/server/paystack';

const HOLD_MS = 15 * 60 * 1000;
const bad = (message, status = 400) => json({ error: message }, { status });

export async function POST({ request, url }) {
  try {
    const user = await userFrom(request);
    if (!user) return bad('Please log in again.', 401);

    const { driverId, date, seats, phone } = await request.json().catch(() => ({}));
    if (typeof driverId !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') || !Array.isArray(seats)) return bad('Invalid request.');
    if (date < lagosToday()) return bad('That date has already passed.');
    const picked = [...new Set(seats.map(Number))].sort((a, b) => a - b);
    if (!picked.length || picked.length > 6 || picked.some((n) => !Number.isInteger(n) || n < 1)) return bad('Choose between 1 and 6 seats.');
    if (typeof phone !== 'string' || phone.replace(/\D/g, '').length < 7) return bad('A phone number is required.');

    const db = adminDb();
    const now = Date.now();
    const bookingRef = db.collection('bookings').doc();
    const reference = 'BC' + randomBytes(5).toString('hex').toUpperCase();

    let booking;
    try {
      booking = await db.runTransaction(async (t) => {
        const dSnap = await t.get(db.doc(`drivers/${driverId}`));
        if (!dSnap.exists || dSnap.data().active === false) throw new Error('This bus is not available.');
        const d = dSnap.data();
        if (!(d.fare > 0)) throw new Error('The fare for this bus has not been set yet.');
        if (picked.some((n) => n > (d.seats ?? 18))) throw new Error('That seat does not exist on this bus.');

        const claimRefs = picked.map((s) => db.doc(`seatClaims/${claimId(driverId, date, s)}`));
        const claims = await Promise.all(claimRefs.map((r) => t.get(r)));
        const stale = []; // expired holds, or my own earlier unpaid hold, that we may take over
        for (const c of claims) {
          if (!c.exists) continue;
          const x = c.data();
          const held = x.heldUntil && x.heldUntil > now;
          if (!x.heldUntil || (held && x.uid !== user.uid)) throw new Error('One of those seats was just taken. Please pick again.');
          stale.push(x.bookingId);
        }
        const oldIds = [...new Set(stale)].filter(Boolean);
        const old = await Promise.all(oldIds.map((id) => t.get(db.doc(`bookings/${id}`))));

        // --- writes ---
        old.forEach((o) => { if (o.exists && o.data().status === 'pending') t.update(o.ref, { status: 'cancelled', cancelReason: 'replaced or expired' }); });
        const data = {
          ref: reference, uid: user.uid, status: 'pending', method: 'online',
          passengerName: user.name ?? '', passengerEmail: user.email ?? '', passengerPhone: phone.trim(),
          driverId, driverName: d.name, destination: d.destination, date, seats: picked, fare: d.fare, total: d.fare * picked.length,
          holdUntil: now + HOLD_MS, createdAt: FieldValue.serverTimestamp()
        };
        t.set(bookingRef, data);
        claimRefs.forEach((r, i) => t.set(r, { uid: user.uid, driverId, date, seat: picked[i], bookingId: bookingRef.id, heldUntil: now + HOLD_MS }));
        return data;
      });
    } catch (e) {
      return bad(e.message || 'Could not reserve those seats.', 409);
    }

    const release = async () => {
      const b = db.batch();
      picked.forEach((s) => b.delete(db.doc(`seatClaims/${claimId(driverId, date, s)}`)));
      b.update(bookingRef, { status: 'cancelled', cancelReason: 'payment could not start' });
      await b.commit().catch(() => {});
    };

    const email = user.email;
    if (!email) { await release(); return bad('Your account needs an email address to pay.'); }
    const init = await initTransaction({
      email, amount: booking.total * 100, currency: 'NGN', reference,
      callback_url: `${url.origin}/payment/verify`,
      metadata: { bookingId: bookingRef.id, driverId, date, seats: picked }
    });
    if (!init.ok) { await release(); return bad('Could not start the payment. Please try again.', 502); }

    return json({ authorization_url: init.data.authorization_url, reference, holdUntil: booking.holdUntil });
  } catch (e) {
    if (e instanceof ConfigError) return bad('Online payment is not set up yet. Please contact support.', 503);
    console.error('pay/init', e);
    return bad('Something went wrong. Please try again.', 500);
  }
}
