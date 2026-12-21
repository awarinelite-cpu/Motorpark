<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import { bookings, drivers, localDate, shiftDay, fmtDate } from '$lib/adminData';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { downloadCsv } from '$lib/csv';

  let to = $state(localDate());
  let from = $state(shiftDay(localDate(), -29));
  // filtered by trip date
  let rows = $derived($bookings.filter((b) => b.status !== 'cancelled' && b.date >= from && b.date <= to));
  let paid = $derived(rows.filter((b) => b.status === 'paid'));
  const sum = (l) => l.reduce((s, b) => s + b.total, 0);
  const seatsOf = (l) => l.reduce((s, b) => s + b.seats.length, 0);

  let days = $derived.by(() => {
    const out = []; let d = from; let n = 0;
    while (d <= to && n < 366) { out.push(d); d = shiftDay(d, 1); n++; }
    return out;
  });
  let perDay = $derived(days.map((d) => ({ date: d, bs: rows.filter((b) => b.date === d) })).map(({ date, bs }) => ({ date, count: bs.length, seats: seatsOf(bs), paid: sum(bs.filter((b) => b.status === 'paid')), due: sum(bs.filter((b) => b.status === 'pending')) })));
  let chart = $derived(perDay.slice(-14).map((r) => ({ label: r.date.slice(5), value: r.paid })));
  let perDriver = $derived(
    $drivers.map((d) => { const bs = rows.filter((b) => b.driverId === d.id); return { name: d.name, dest: d.destination, count: bs.length, seats: seatsOf(bs), paid: sum(bs.filter((b) => b.status === 'paid')) }; }).filter((r) => r.count).sort((a, b) => b.paid - a.paid)
  );
  let perDest = $derived(DESTINATIONS.map((d) => { const bs = rows.filter((b) => b.destination === d.id); return { name: d.name, count: bs.length, seats: seatsOf(bs), paid: sum(bs.filter((b) => b.status === 'paid')), due: sum(bs.filter((b) => b.status === 'pending')) }; }));

  const exportCsv = () => downloadCsv(`report_${from}_to_${to}.csv`, [['Date', 'Bookings', 'Seats', 'Paid', 'Pending'], ...perDay.map((r) => [r.date, r.count, r.seats, r.paid, r.due])]);
</script>

<AdminShell title="Reports" subtitle="By trip date, {fmtDate(from)} – {fmtDate(to)}">
  {#snippet actions()}
    <button class="a-btn ghost" onclick={exportCsv}>Export CSV</button><button class="a-btn" onclick={() => window.print()}>Print</button>
  {/snippet}
  <div class="a-filters">
    <label class="a-field">From<input type="date" bind:value={from} max={to} /></label>
    <label class="a-field">To<input type="date" bind:value={to} min={from} /></label>
    <button class="a-btn ghost" style="align-self:flex-end" onclick={() => { to = localDate(); from = shiftDay(to, -6); }}>Last 7 days</button>
    <button class="a-btn ghost" style="align-self:flex-end" onclick={() => { to = localDate(); from = shiftDay(to, -29); }}>Last 30 days</button>
  </div>

  <div class="a-stats">
    <div class="a-stat"><small>Paid revenue</small><b>{naira(sum(paid))}</b></div>
    <div class="a-stat warn"><small>Awaiting payment</small><b>{naira(sum(rows.filter((b) => b.status === 'pending')))}</b></div>
    <div class="a-stat"><small>Bookings</small><b>{rows.length}</b></div>
    <div class="a-stat"><small>Seats sold</small><b>{seatsOf(rows)}</b></div>
    <div class="a-stat"><small>Average per booking</small><b>{rows.length ? naira(Math.round(sum(rows) / rows.length)) : '—'}</b></div>
  </div>

  <div class="a-panel"><h2>Paid revenue per day {#if perDay.length > 14}<span class="a-muted">(last 14 days of range)</span>{/if}</h2><BarChart data={chart} format={naira} /></div>

  <div class="a-grid">
    <div class="a-panel"><h2>By destination</h2><div class="a-scroll"><table class="a-table">
      <thead><tr><th>Destination</th><th>Bookings</th><th>Seats</th><th>Paid</th><th>Pending</th></tr></thead>
      <tbody>{#each perDest as r}<tr><td><b>{r.name}</b></td><td>{r.count}</td><td>{r.seats}</td><td>{naira(r.paid)}</td><td>{naira(r.due)}</td></tr>{/each}</tbody></table></div></div>
    <div class="a-panel"><h2>By driver</h2><div class="a-scroll"><table class="a-table">
      <thead><tr><th>Driver</th><th>Route</th><th>Bookings</th><th>Seats</th><th>Paid</th></tr></thead>
      <tbody>{#each perDriver as r}<tr><td><b>{r.name}</b></td><td>{destName(r.dest)}</td><td>{r.count}</td><td>{r.seats}</td><td>{naira(r.paid)}</td></tr>
        {:else}<tr><td colspan="5" class="a-empty">No bookings in this range.</td></tr>{/each}</tbody></table></div></div>
  </div>

  <div class="a-panel"><h2>Daily breakdown</h2><div class="a-scroll"><table class="a-table">
    <thead><tr><th>Date</th><th>Bookings</th><th>Seats</th><th>Paid</th><th>Pending</th></tr></thead>
    <tbody>{#each [...perDay].reverse().filter((r) => r.count) as r}<tr><td>{fmtDate(r.date)}</td><td>{r.count}</td><td>{r.seats}</td><td>{naira(r.paid)}</td><td>{naira(r.due)}</td></tr>
      {:else}<tr><td colspan="5" class="a-empty">No bookings in this range.</td></tr>{/each}</tbody></table></div></div>
</AdminShell>
