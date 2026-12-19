<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { listenMyBookings, naira } from '$lib/data';
  import { user } from '$lib/session';
  import { cancelBooking } from '$lib/bookings';

  let all = $state([]);
  let tab = $state('Upcoming');
  let busyId = $state('');
  const today = new Date().toISOString().slice(0, 10);

  $effect(() => {
    if ($user === null) goto('/login');
    if ($user) return listenMyBookings($user.uid, (l) => (all = l));
  });

  let shown = $derived(
    all.filter((b) =>
      tab === 'Cancelled' ? b.status === 'cancelled' : tab === 'Upcoming' ? b.status !== 'cancelled' && b.date >= today : b.status !== 'cancelled' && b.date < today
    )
  );
  async function cancel(b) {
    if (!confirm('Cancel this booking?')) return;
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
      <div class="top"><b>Lagos → {destName(b.destination)}</b><span class="st {b.status}">{b.status === 'pending' ? 'Awaiting payment' : b.status === 'paid' ? 'Paid' : 'Cancelled'}</span></div>
      <p>{b.date} • Seat{b.seats.length > 1 ? 's' : ''} {b.seats.join(', ')}</p>
      <p>Driver: {b.driverName} • {naira(b.total)}</p>
      <small>Booking ID: #{b.ref}</small>
      {#if b.status !== 'cancelled' && b.date >= today}
        <div class="acts"><a href="/trips">Track Trip</a><button disabled={busyId === b.id} onclick={() => cancel(b)}>Cancel</button></div>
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
  .top { display: flex; justify-content: space-between; align-items: center; } .top b { font-size: 19px; }
  .st { font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px; background: #fff4e5; color: #c47a00; } .st.paid { background: #e6f4ea; color: #14602b; } .st.cancelled { background: #f3e1e1; color: #a33; }
  p { margin: 0; color: #3d4a47; } small { color: #6b7a77; }
  .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
  .acts a { background: #eaf6ee; color: #14602b; text-align: center; font-weight: 700; padding: 11px; border-radius: 12px; } .acts button { background: #fff; border: 2px solid #14602b; color: #14602b; font-weight: 700; border-radius: 12px; }
  .empty { text-align: center; color: #6b7a77; margin-top: 30px; }
</style>
