import { json } from '@sveltejs/kit';
import { validSignature, confirmByReference } from '$lib/server/paystack';

/** Paystack calls this when a charge succeeds, even if the passenger closed the browser. */
export async function POST({ request }) {
  const raw = await request.text();
  try {
    if (!validSignature(raw, request.headers.get('x-paystack-signature'))) return new Response('invalid signature', { status: 401 });
    const event = JSON.parse(raw);
    if (event.event === 'charge.success' && event.data?.reference) await confirmByReference(event.data.reference);
    return json({ ok: true });
  } catch (e) {
    console.error('paystack webhook', e);
    return new Response('error', { status: 500 }); // Paystack retries on non-2xx
  }
}
