<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { bookings, drivers, localDate, shiftDay, fmtDate } from '$lib/adminData';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';

  let date = $state(localDate());
  let trips = $derived(
    $drivers
      .filter((d) => d.active)
      .map((d) => {
        const bs = $bookings.filter((b) => b.driverId === d.id && b.date === date && b.status === 'paid');
        const seats = bs.reduce((s, b) => s + b.seats.length, 0);
        return { d, bs, seats, cap: d.seats ?? 18, paid: bs.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0), due: bs.filter((b) => b.status === 'pending').reduce((s, b) => s + b.total, 0) };
      })
      .sort((a, b) => b.seats - a.seats)
  );
</script>

<AdminShell title="Trips" subtitle="Passenger manifest per driver for {fmtDate(date)}">
  {#snippet actions()}
    <button class="a-btn ghost" onclick={() => (date = shiftDay(date, -1))}>‹ Prev</button>
    <input type="date" bind:value={date} class="dt" aria-label="Trip date" />
    <button class="a-btn ghost" onclick={() => (date = shiftDay(date, 1))}>Next ›</button>
    <button class="a-btn" onclick={() => window.print()}>Print</button>
  {/snippet}

  {#each trips as t (t.d.id)}
    <div class="a-panel">
      <h2><span>{t.d.name} — Lagos → {destName(t.d.destination)}{t.d.plate ? ' • ' + t.d.plate : ''}</span>
        <span class="a-muted">{t.seats}/{t.cap} seats • {naira(t.paid)} paid</span></h2>
      <div class="a-bar" style="margin-bottom:12px"><i style="width:{Math.min(100, (t.seats / t.cap) * 100)}%"></i></div>
      {#if t.bs.length}
        <div class="a-scroll"><table class="a-table">
          <thead><tr><th>Seat(s)</th><th>Passenger</th><th>Phone</th><th>Amount</th><th>Boarded</th><th>Ref</th></tr></thead>
          <tbody>
            {#each [...t.bs].sort((a, b) => a.seats[0] - b.seats[0]) as b (b.id)}
              <tr><td><b>{b.seats.join(', ')}</b></td><td>{b.passengerName || b.passengerEmail || '—'}</td><td>{b.passengerPhone || '—'}</td><td>{naira(b.total)}</td><td>{#if b.boarded}<span class="a-pill paid">Boarded</span>{:else}<span class="a-muted">—</span>{/if}</td><td class="a-muted">#{b.ref}</td></tr>
            {/each}
          </tbody>
        </table></div>
      {:else}<p class="a-muted" style="margin:0">No paid bookings for this trip yet.</p>{/if}
    </div>
  {:else}
    <div class="a-panel"><p class="a-muted" style="margin:0">No active drivers yet. Add one under Drivers.</p></div>
  {/each}
</AdminShell>

<style>
  .dt { border: 2px solid #e1e8e4; border-radius: 10px; padding: 7px 10px; background: #fff; font-family: inherit; }
</style>
