import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from '$env/dynamic/private';
import { ConfigError, adminDb, FieldValue } from '$lib/server/admin';

const secret = () => {
  if (!env.PAYSTACK_SECRET_KEY) throw new ConfigError('Server is missing PAYSTACK_SECRET_KEY.');
  return env.PAYSTACK_SECRET_KEY;
};

async function call(path, init = {}) {
  const res = await fetch('https://api.paystack.co' + path, {
    ...init,
    headers: { Authorization: `Bearer ${secret()}`, 'Content-Type': 'application/json', ...init.headers }
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok && json.status, data: json.data, message: json.message };
}

export const initTransaction = (body) => call('/transaction/initialize', { method: 'POST', body: JSON.stringify(body) });
export const verifyTransaction = (reference) => call('/transaction/verify/' + encodeURIComponent(reference));

export function validSignature(rawBody, signature) {
  if (!signature) return false;
  const expected = createHmac('sha512', secret()).update(rawBody).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const claimId = (driverId, date, seat) => `${driverId}_${date}_${seat}`;

/** Lagos is UTC+1 all year */
export const lagosToday = () => new Date(Date.now() + 3600e3).toISOString().slice(0, 10);

/**
 * Marks a booking paid after Paystack confirmed the charge. Makes the seat claims permanent.
 * If the hold had expired and another passenger took a seat meanwhile, the booking becomes
 * `refund_due` so the admin can refund it.
 */
export async function finalizePaid(bookingId, tx) {
  const db = adminDb();
  const ref = db.doc(`bookings/${bookingId}`);
  return db.runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists) return { status: 'missing' };
    const b = snap.data();
    if (b.status === 'paid') return { status: 'paid', booking: { id: bookingId, ...b } };
    if (b.status === 'refund_due') return { status: 'refund_due', booking: { id: bookingId, ...b } };

    const claimRefs = b.seats.map((s) => db.doc(`seatClaims/${claimId(b.driverId, b.date, s)}`));
    const claims = await Promise.all(claimRefs.map((r) => t.get(r)));
    const conflict = claims.some((c) => c.exists && c.data().bookingId !== bookingId);
    const paidFields = { paidAt: FieldValue.serverTimestamp(), paystackId: String(tx.id ?? ''), method: tx.channel ?? 'card', amountPaid: tx.amount / 100 };

    if (conflict || b.status === 'cancelled') {
      t.update(ref, { status: 'refund_due', ...paidFields });
      return { status: 'refund_due', booking: { id: bookingId, ...b, status: 'refund_due' } };
    }
    claims.forEach((c, i) => {
      if (c.exists) t.update(claimRefs[i], { heldUntil: FieldValue.delete() });
      else t.set(claimRefs[i], { uid: b.uid, driverId: b.driverId, date: b.date, seat: b.seats[i], bookingId });
    });
    t.update(ref, { status: 'paid', holdUntil: FieldValue.delete(), ...paidFields });
    return { status: 'paid', booking: { id: bookingId, ...b, status: 'paid' } };
  });
}

/** Verifies with Paystack and finalizes. Returns { status, booking? } */
export async function confirmByReference(reference) {
  const db = adminDb();
  const found = await db.collection('bookings').where('ref', '==', reference).limit(1).get();
  if (found.empty) return { status: 'missing' };
  const doc = found.docs[0];
  const b = doc.data();
  if (b.status === 'paid' || b.status === 'refund_due') return { status: b.status, booking: { id: doc.id, ...b } };

  const v = await verifyTransaction(reference);
  if (!v.ok) return { status: 'error', message: v.message };
  const tx = v.data;
  if (tx.status !== 'success') return { status: tx.status === 'abandoned' || tx.status === 'failed' ? 'failed' : 'pending' };
  if (tx.amount !== b.total * 100 || tx.currency !== 'NGN') return { status: 'mismatch' };
  return finalizePaid(doc.id, tx);
}
