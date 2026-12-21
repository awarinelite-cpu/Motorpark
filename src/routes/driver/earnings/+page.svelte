<script>
  import DriverShell from '$lib/components/DriverShell.svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import { myBookings } from '$lib/driverData';
  import { localDate, shiftDay, fmtDate } from '$lib/adminData';
  import { naira } from '$lib/data';

  const today = localDate();
  const month = today.slice(0, 7);
  let live = $derived($myBookings.filter((b) => b.status !== 'cancelled'));
  const sum = (l) => l.reduce((s, b) => s + b.total, 0);
  let paid = $derived(live.filter((b) => b.status === 'paid'));
  let pending = $derived(live.filter((b) => b.status === 'pending'));
  let last7 = $derived(Array.from({ length: 7 }, (_, i) => { const d = shiftDay(today, i - 6); return { label: new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short' }), value: sum(paid.filter((b) => b.date === d)) }; }));
  let days = $derived(
    Object.entries(live.reduce((m, b) => ((m[b.date] ??= []).push(b), m), {})).map(([date, bs]) => ({ date, seats: bs.reduce((s, b) => s + b.seats.length, 0), paid: sum(bs.filter((b) => b.status === 'paid')), due: sum(bs.filter((b) => b.status === 'pending')) }))
      .filter((d) => d.date <= today).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 30)
  );
</script>

<DriverShell title="Earnings" sub="Fares collected from your passengers">
  <div class="d-stats">
    <div class="d-stat"><small>This month</small><b>{naira(sum(paid.filter((b) => b.date.startsWith(month))))}</b></div>
    <div class="d-stat"><small>All time collected</small><b>{naira(sum(paid))}</b></div>
    <div class="d-stat warn"><small>Still to collect</small><b>{naira(sum(pending))}</b></div>
    <div class="d-stat"><small>Seats sold</small><b>{live.reduce((s, b) => s + b.seats.length, 0)}</b></div>
  </div>

  <div class="d-card"><h2>Last 7 days</h2><BarChart data={last7} format={naira} height={130} /></div>

  <div class="d-card">
    <h2>Daily summary</h2>
    {#each days as d (d.date)}
      <a class="row" href="/driver/passengers?date={d.date}"><div><b>{d.date === today ? 'Today' : fmtDate(d.date)}</b><small>{d.seats} seat{d.seats === 1 ? '' : 's'}</small></div>
        <div class="r"><b>{naira(d.paid)}</b>{#if d.due}<small class="w">{naira(d.due)} unpaid</small>{/if}</div></a>
    {:else}<p class="d-empty">No earnings yet.</p>{/each}
  </div>
</DriverShell>

<style>
  .row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-top: 1px solid #edf1ef; } .row:first-of-type { border-top: 0; }
  .row div { display: flex; flex-direction: column; } .r { align-items: flex-end; } .r b { color: #14602b; } small { color: #6b7a77; } .w { color: #c47a00; font-weight: 600; }
</style>
