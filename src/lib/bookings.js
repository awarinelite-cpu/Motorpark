import { doc, writeBatch } from 'firebase/firestore';
import { db } from '$lib/firebase';

const claimId = (driverId, date, seat) => `${driverId}_${date}_${seat}`;

/** Cancels a booking and frees its seats. Passengers may only cancel unpaid ones (rules); admin may cancel any. */
export async function cancelBooking(b) {
  const batch = writeBatch(db);
  batch.update(doc(db, 'bookings', b.id), { status: 'cancelled' });
  for (const seat of b.seats) batch.delete(doc(db, 'seatClaims', claimId(b.driverId, b.date, seat)));
  await batch.commit();
}
