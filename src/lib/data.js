import { collection, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '$lib/firebase';
import { SEED_DRIVERS } from '$lib/routes';

export const DEFAULT_SEATS = 18;
export const naira = (n) => '₦' + Number(n).toLocaleString('en-NG');

/** Active drivers (falls back to the seed list until real drivers exist). */
export function listenDrivers(cb) {
  return onSnapshot(
    query(collection(db, 'drivers'), where('active', '==', true)),
    (s) => { const l = s.docs.map((d) => ({ id: d.id, ...d.data() })); cb(l.length ? l : SEED_DRIVERS); },
    () => cb(SEED_DRIVERS)
  );
}

export async function getDriver(id) {
  const seed = SEED_DRIVERS.find((d) => d.id === id);
  if (seed) return seed;
  const s = await getDoc(doc(db, 'drivers', id)).catch(() => null);
  return s?.exists() ? { id: s.id, ...s.data() } : null;
}

/** Seats taken for a driver on a date. Expired unpaid holds, and my own unpaid hold, count as free. */
export function listenTakenSeats(driverId, date, cb, myUid) {
  return onSnapshot(
    query(collection(db, 'seatClaims'), where('driverId', '==', driverId), where('date', '==', date)),
    (s) => {
      const now = Date.now();
      cb(new Set(s.docs.map((d) => d.data()).filter((c) => !(c.heldUntil && (c.heldUntil < now || c.uid === myUid))).map((c) => c.seat)));
    },
    () => cb(new Set())
  );
}

/** An unpaid booking whose 15-minute seat hold has run out is treated as if it never existed. */
export const holdExpired = (b) => b.status === 'pending' && b.holdUntil && b.holdUntil < Date.now();
export const isLive = (b) => b.status !== 'cancelled' && !holdExpired(b);

export function listenMyBookings(uid, cb) {
  return onSnapshot(
    query(collection(db, 'bookings'), where('uid', '==', uid)),
    (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.date < b.date ? 1 : -1))),
    () => cb([])
  );
}
