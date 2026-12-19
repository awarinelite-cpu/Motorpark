import { writable } from 'svelte/store';

const KEY = 'bc_draft';
const has = typeof sessionStorage !== 'undefined';
const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };

/** The booking being built: { driverId, driverName, destination, date, pax, fare, seats[] } */
export const draft = writable(has ? load() : null);
draft.subscribe((v) => {
  if (!has) return;
  v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY);
});
export const lastBooking = writable(null);
