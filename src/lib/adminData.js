import { readable } from 'svelte/store';
import { collection, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '$lib/firebase';

/** Live collection that starts once the user is signed in. Rules decide who may read it. */
function live(path) {
  return readable([], (set) => {
    let off = () => {};
    const offAuth = onAuthStateChanged(auth, (u) => {
      off(); off = () => {};
      if (!u) return set([]);
      off = onSnapshot(collection(db, path), (s) => set(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => set([]));
    });
    return () => { offAuth(); off(); };
  });
}

export const bookings = live('bookings');
export const drivers = live('drivers');
export const users = live('users');
export const messages = live('supportMessages');

export const ts = (v) => (v?.toDate ? v.toDate() : null);
export const localDate = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const shiftDay = (iso, n) => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return localDate(d); };
export const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const fmtDateTime = (d) => (d ? d.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—');
