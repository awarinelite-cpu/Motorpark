import { json } from '@sveltejs/kit';
import { ConfigError, userFrom } from '$lib/server/admin';
import { confirmByReference } from '$lib/server/paystack';

export async function POST({ request }) {
  try {
    const user = await userFrom(request);
    if (!user) return json({ status: 'auth' }, { status: 401 });
    const { reference } = await request.json().catch(() => ({}));
    if (typeof reference !== 'string' || !/^BC[0-9A-Z]+$/.test(reference)) return json({ status: 'missing' }, { status: 400 });

    const result = await confirmByReference(reference);
    // only the owner may see the booking details
    if (result.booking && result.booking.uid !== user.uid) return json({ status: 'missing' }, { status: 403 });
    const b = result.booking;
    return json({
      status: result.status,
      message: result.message,
      booking: b && { id: b.id, ref: b.ref, status: b.status, driverName: b.driverName, destination: b.destination, date: b.date, seats: b.seats, total: b.total }
    });
  } catch (e) {
    if (e instanceof ConfigError) return json({ status: 'error', message: 'Online payment is not set up yet.' }, { status: 503 });
    console.error('pay/verify', e);
    return json({ status: 'error' }, { status: 500 });
  }
}
