import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '$lib/firebase';

const claimId = (driverId, date, seat) => `${driverId}_${date}_${seat}`;

/** Creates the booking and claims each seat atomically. Fails if any seat was just taken. */
export async function createBooking(d, user, method, phone = '') {
  const uid = user.uid;
  const ref = 'BC' + Math.random().toString(36).slice(2, 8).toUpperCase();
  const bref = doc(collection(db, 'bookings'));
  const data = {
    ref, uid, method, status: 'pending',
    passengerName: user.displayName ?? '', passengerEmail: user.email ?? '', passengerPhone: phone,
    driverId: d.driverId, driverName: d.driverName, destination: d.destination,
    date: d.date, seats: d.seats, fare: d.fare, total: d.fare * d.seats.length,
    createdAt: serverTimestamp()
  };
  const batch = writeBatch(db);
  batch.set(bref, data);
  for (const seat of d.seats)
    batch.set(doc(db, 'seatClaims', claimId(d.driverId, d.date, seat)), { uid, driverId: d.driverId, date: d.date, seat, bookingId: bref.id });
  await batch.commit();
  return { id: bref.id, ...data };
}

export async function cancelBooking(b) {
  const batch = writeBatch(db);
  batch.update(doc(db, 'bookings', b.id), { status: 'cancelled' });
  for (const seat of b.seats) batch.delete(doc(db, 'seatClaims', claimId(b.driverId, b.date, seat)));
  await batch.commit();
}
