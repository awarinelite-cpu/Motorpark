import { readable } from 'svelte/store';
import { collection, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '$lib/firebase';

/** Signed-in driver: { state: 'checking' | 'out' | 'denied' | 'ok', uid, user, profile } */
export const me = readable({ state: 'checking' }, (set) => {
  let off = () => {};
  const offAuth = onAuthStateChanged(auth, async (u) => {
    off(); off = () => {};
    if (!u) return set({ state: 'out' });
    const base = (await getDoc(doc(db, 'users', u.uid)).catch(() => null))?.data();
    if (base?.role !== 'driver') return set({ state: 'denied' });
    const emit = (extra = {}) => set({ state: 'ok', uid: u.uid, user: u, profile: { id: u.uid, email: u.email, ...base, ...extra } });
    emit();
    // the drivers doc holds the live fare / seats / active flag set by admin
    off = onSnapshot(doc(db, 'drivers', u.uid), (s) => s.exists() && emit(s.data()), () => {});
  });
  return () => { offAuth(); off(); };
});

function mine(path, field, init, map) {
  return readable(init, (set) => {
    let off = () => {};
    const offAuth = onAuthStateChanged(auth, (u) => {
      off(); off = () => {};
      if (!u) return set(init);
      off = onSnapshot(query(collection(db, path), where(field, '==', u.uid)), (s) => set(map(s.docs.map((d) => ({ id: d.id, ...d.data() })))), () => set(init));
    });
    return () => { offAuth(); off(); };
  });
}

/** only PAID bookings reach the driver: no payment, no reservation */
export const myBookings = mine('bookings', 'driverId', [], (l) => l.filter((b) => b.status === 'paid'));
/** trip status by date: { '2026-12-21': { status } } */
export const myTrips = mine('trips', 'driverId', {}, (l) => Object.fromEntries(l.map((t) => [t.date, t])));

export const STEPS = [['scheduled', 'Scheduled'], ['boarding', 'Boarding'], ['departed', 'Departed'], ['arrived', 'Arrived']];
