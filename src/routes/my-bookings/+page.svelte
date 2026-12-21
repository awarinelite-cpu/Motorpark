<script>
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { listenMyBookings, naira, isLive } from '$lib/data';
  import { user } from '$lib/session';
  import { cancelBooking } from '$lib/bookings';
  import { draft } from '$lib/draft';

  let all = $state([]);
  let tab = $state('Upcoming');
  let busyId = $state('');
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  $effect(() => {
    if ($user === null) goto('/login');
    if ($user) return listenMyBookings($user.uid, (l) => (all = l));
  });

  let shown = $derived(
    all.filter((b) => (tab === 'Cancelled' ? b.status === 'cancelled' : isLive(b) && (tab === 'Upcoming' ? b.date >= today : b.date < today)))
  );
  const until = (b) => new Date(b.holdUntil).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const label = { paid: 'Paid', pending: 'Awaiting payment', cancelled: 'Cancelled', refund_due: 'Refund due' };

  function payNow(b) {
    draft.set({ driverId: b.driverId, driverName: b.driverName, destination: b.destination, date: b.date, pax: b.seats.length, fare: b.fare, seats: b.seats });
    goto('/payment');
  }
  async function cancel(b) {
    if (!confirm('Release these seats?')) return;
    busyId = b.id;
    try { await cancelBooking(b); } catch { alert('Could not cancel. Try again.'); }
    busyId = '';
  }
</script>

<AppPage title="My Bookings" nav="bookings">
  <div class="tabs">
    {#each ['Upcoming', 'Past', 'Cancelled'] as t}<button class:on={tab === t} onclick={() => (tab = t)}>{t}</button>{/each}
  </div>

  {#each shown as b (b.id)}
    <div class="card">
      <div class="top"><b>Lagos → {destName(b.destination)}</b><span class="st {b.status}">{label[b.status] ?? b.status}</span></div>
      <p>{b.date} • Seat{b.seats.length > 1 ? 's' : ''} {b.seats.join(', ')}</p>
      <p>Driver: {b.driverName} • {naira(b.total)}</p>
      <small>Booking ID: #{b.ref}</small>

      {#if b.status === 'pending'}
        <p class="hold">Not reserved yet. Seats are held until {until(b)}. Pay to confirm them.</p>
        <div class="acts"><button class="pay" onclick={() => payNow(b)}>Pay now</button><button class="can" disabled={busyId === b.id} onclick={() => cancel(b)}>Release</button></div>
      {:else if b.status === 'paid' && b.date >= today}
        <div class="acts one"><a href="/trips">Track Trip</a></div>
        <small class="note">To change or cancel a paid booking, contact <a href="/support">support</a>.</small>
      {:else if b.status === 'refund_due'}
        <p class="hold">Your payment was received but the seats were taken. A refund is being arranged. <a href="/support">Contact support</a>.</p>
      {/if}
    </div>
  {:else}
    <p class="empty">No {tab.toLowerCase()} bookings.</p>
  {/each}
</AppPage>

<style>
  .tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .tabs button { background: #fff; border: 2px solid #e1e8e4; border-radius: 30px; padding: 11px; font-weight: 700; color: #3d4a47; } .tabs .on { background: #14602b; border-color: #14602b; color: #fff; }
  .card { background: #fff; border-radius: 22px; padding: 16px; box-shadow: 0 4px 16px rgba(20,60,40,.1); display: flex; flex-direction: column; gap: 4px; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; } .top b { font-size: 19px; }
  .st { font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px; background: #fff4e5; color: #c47a00; white-space: nowrap; } .st.paid { background: #e6f4ea; color: #14602b; } .st.cancelled, .st.refund_due { background: #f3e1e1; color: #a33; }
  p { margin: 0; color: #3d4a47; } small { color: #6b7a77; } .note a, .hold a { color: #14602b; font-weight: 700; }
  .hold { background: #fff4e5; color: #8a5a00; border-radius: 12px; padding: 10px 12px; margin-top: 6px; font-size: 14px; }
  .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; } .acts.one { grid-template-columns: 1fr; }
  .acts a { background: #eaf6ee; color: #14602b; text-align: center; font-weight: 700; padding: 11px; border-radius: 12px; }
  .pay { background: #f57c10; color: #fff; font-weight: 700; border-radius: 12px; padding: 11px; } .can { background: #fff; border: 2px solid #14602b; color: #14602b; font-weight: 700; border-radius: 12px; }
  .empty { text-align: center; color: #6b7a77; margin-top: 30px; }
</style>
