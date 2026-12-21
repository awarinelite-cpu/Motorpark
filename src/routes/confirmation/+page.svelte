<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { lastBooking } from '$lib/draft';

  onMount(() => { if (!$lastBooking) goto('/my-bookings'); });
  let b = $derived($lastBooking);
</script>

<AppPage title="Booking Confirmed" back="/home">
  {#if b}
    <div class="ok">
      <div class="check"><svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="#fff" stroke-width="3.200"><path d="M5 12l5 5 9-10" /></svg></div>
      <h2>Payment successful!</h2>
      <p>Your seat{b.seats.length > 1 ? 's are' : ' is'} reserved. Show your Booking ID to the driver at the park.</p>
    </div>

    <div class="ticket">
      <div class="ref"><small>Booking ID</small><b>#{b.ref}</b></div>
      <div class="row"><span>Route</span><b>Lagos → {destName(b.destination)}</b></div>
      <div class="row"><span>Driver</span><b>{b.driverName}</b></div>
      <div class="row"><span>Date</span><b>{b.date}</b></div>
      <div class="row"><span>Seat{b.seats.length > 1 ? 's' : ''}</span><b>{b.seats.join(', ')}</b></div>
      <div class="row"><span>Amount paid</span><b>{naira(b.total)}</b></div>
      <div class="row"><span>Status</span><b class="paid">Paid ✓</b></div>
    </div>

    <a class="btn" href="/my-bookings">View My Bookings</a>
    <a class="link" href="/home">Back to Home</a>
  {/if}
</AppPage>

<style>
  .ok { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; padding-top: 8px; }
  .check { width: 100px; height: 100px; border-radius: 50%; background: #1f9d3a; display: grid; place-items: center; box-shadow: 0 0 0 12px #dff2e4; margin-bottom: 10px; }
  h2 { margin: 6px 0 0; font-size: 26px; color: #14602b; } .ok p { margin: 0; color: #3d4a47; max-width: 300px; }
  .ticket { background: #fff; border-radius: 22px; padding: 6px 18px 10px; box-shadow: 0 6px 20px rgba(20,60,40,.1); }
  .ref { background: #eaf6ee; margin: 12px 0 4px; border-radius: 14px; padding: 12px; text-align: center; display: flex; flex-direction: column; } .ref small { color: #6b7a77; } .ref b { font-size: 22px; letter-spacing: 1px; color: #14602b; }
  .row { display: flex; justify-content: space-between; padding: 11px 0; border-bottom: 1px solid #edf1ef; } .row:last-child { border: 0; } .row span { color: #6b7a77; } .paid { color: #14602b; }
  .btn { background: #f57c10; color: #fff; text-align: center; font-weight: 700; font-size: 19px; padding: 16px; border-radius: 40px; margin-top: 4px; }
  .link { text-align: center; color: #14602b; font-weight: 700; }
</style>
