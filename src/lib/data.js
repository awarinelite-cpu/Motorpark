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

/** Seats already claimed for a driver on a date. */
export function listenTakenSeats(driverId, date, cb) {
  return onSnapshot(
    query(collection(db, 'seatClaims'), where('driverId', '==', driverId), where('date', '==', date)),
    (s) => cb(new Set(s.docs.map((d) => d.data().seat))),
    () => cb(new Set())
  );
}

export function listenMyBookings(uid, cb) {
  return onSnapshot(
    query(collection(db, 'bookings'), where('uid', '==', uid)),
    (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.date < b.date ? 1 : -1))),
    () => cb([])
  );
}
