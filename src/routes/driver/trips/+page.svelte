<script>
  import DriverShell from '$lib/components/DriverShell.svelte';
  import { myBookings, myTrips, STEPS } from '$lib/driverData';
  import { localDate, fmtDate } from '$lib/adminData';
  import { naira } from '$lib/data';

  const today = localDate();
  let tab = $state('Upcoming');
  let trips = $derived(
    Object.entries(
      $myBookings.filter((b) => b.status !== 'cancelled').reduce((m, b) => ((m[b.date] ??= []).push(b), m), {})
    ).map(([date, bs]) => ({
      date, count: bs.length, seats: bs.reduce((s, b) => s + b.seats.length, 0),
      paid: bs.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0), due: bs.filter((b) => b.status === 'pending').reduce((s, b) => s + b.total, 0),
      status: $myTrips[date]?.status ?? 'scheduled'
    }))
  );
  let shown = $derived(
    trips.filter((t) => (tab === 'Upcoming' ? t.date >= today : t.date < today)).sort((a, b) => (tab === 'Upcoming' ? (a.date > b.date ? 1 : -1) : a.date < b.date ? 1 : -1))
  );
  const label = (s) => STEPS.find(([id]) => id === s)?.[1];
</script>

<DriverShell title="My Trips" sub="Every day you have passengers booked">
  <div class="tabs">{#each ['Upcoming', 'Past'] as t}<button class:on={tab === t} onclick={() => (tab = t)}>{t}</button>{/each}</div>

  {#each shown as t (t.date)}
    <a class="d-card" href="/driver/passengers?date={t.date}">
      <div class="top"><b>{t.date === today ? 'Today' : fmtDate(t.date)}</b><span class="d-pill" class:paid={t.status === 'arrived'}>{label(t.status)}</span></div>
      <div class="meta"><span>{t.seats} seat{t.seats === 1 ? '' : 's'} • {t.count} booking{t.count === 1 ? '' : 's'}</span><span class="g">{naira(t.paid)} collected</span></div>
      {#if t.due}<span class="due">{naira(t.due)} still to collect</span>{/if}
    </a>
  {:else}
    <p class="d-empty">No {tab.toLowerCase()} trips.</p>
  {/each}
</DriverShell>

<style>
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .tabs button { background: #fff; border: 2px solid #e1e8e4; border-radius: 30px; padding: 11px; font-weight: 700; color: #3d4a47; } .tabs .on { background: #14602b; border-color: #14602b; color: #fff; }
  .top { display: flex; justify-content: space-between; align-items: center; } .top b { font-size: 18px; }
  .meta { display: flex; justify-content: space-between; color: #3d4a47; font-size: 14px; flex-wrap: wrap; gap: 4px; } .g { color: #14602b; font-weight: 700; } .due { color: #c47a00; font-weight: 700; font-size: 13px; }
</style>
