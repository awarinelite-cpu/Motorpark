<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import { bookings, drivers, users, ts, localDate, shiftDay, fmtDate } from '$lib/adminData';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { naira, isLive } from '$lib/data';
  import { doc, updateDoc } from 'firebase/firestore';
  import { db } from '$lib/firebase';

  const today = localDate();
  let live = $derived($bookings.filter((b) => isLive(b) && b.status !== 'refund_due'));
  let refunds = $derived($bookings.filter((b) => b.status === 'refund_due'));
  let paid = $derived(live.filter((b) => b.status === 'paid'));
  let pending = $derived(live.filter((b) => b.status === 'pending'));
  let revenue = $derived(paid.reduce((s, b) => s + b.total, 0));
  let owed = $derived(pending.reduce((s, b) => s + b.total, 0));
  let passengers = $derived($users.filter((u) => u.role !== 'admin' && u.role !== 'driver').length);

  // bookings made in the last 7 days
  let last7 = $derived(
    Array.from({ length: 7 }, (_, i) => {
      const day = shiftDay(today, i - 6);
      const value = paid.filter((b) => (ts(b.createdAt) ? localDate(ts(b.createdAt)) : today) === day).length;
      return { label: new Date(day + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short' }), value };
    })
  );
  let byDest = $derived(DESTINATIONS.map((d) => ({ label: d.name, value: paid.filter((b) => b.destination === d.id).reduce((s, b) => s + b.total, 0) })));

  // today's & tomorrow's trips: seats booked vs capacity
  let upcoming = $derived(
    $drivers
      .filter((d) => d.active)
      .flatMap((d) =>
        [today, shiftDay(today, 1)].map((date) => {
          const seats = paid.filter((b) => b.driverId === d.id && b.date === date).reduce((s, b) => s + b.seats.length, 0);
          return { id: d.id + date, name: d.name, destination: d.destination, date, seats, cap: d.seats ?? 18 };
        })
      )
      .filter((t) => t.seats > 0)
  );
  let recent = $derived([...$bookings].sort((a, b) => (ts(b.createdAt)?.getTime() ?? Date.now()) - (ts(a.createdAt)?.getTime() ?? Date.now())).slice(0, 6));
  const markPaid = (b) => updateDoc(doc(db, 'bookings', b.id), { status: 'paid' });
</script>

<AdminShell title="Dashboard" subtitle="Lagos → Uzebba and Sabo Gida Ora">
  <div class="a-stats">
    <div class="a-stat"><small>Paid revenue</small><b>{naira(revenue)}</b><span>{paid.length} paid booking{paid.length === 1 ? '' : 's'}</span></div>
    <div class="a-stat"><small>Payments in progress</small><b>{naira(owed)}</b><span><a href="/web/admin/bookings?status=pending">{pending.length} seat hold{pending.length === 1 ? '' : 's'} →</a></span></div>
    {#if refunds.length}<div class="a-stat warn"><small>Refunds due</small><b>{refunds.length}</b><span><a href="/web/admin/bookings?status=refund_due">Review →</a></span></div>{/if}
    <div class="a-stat"><small>Paid bookings</small><b>{paid.length}</b><span>{paid.reduce((s, b) => s + b.seats.length, 0)} seats sold</span></div>
    <div class="a-stat"><small>Active drivers</small><b>{$drivers.filter((d) => d.active).length}</b><span>{$drivers.length} total</span></div>
    <div class="a-stat"><small>Passengers</small><b>{passengers}</b><span>registered accounts</span></div>
  </div>

  <div class="a-grid">
    <div class="a-panel"><h2>Paid bookings — last 7 days</h2><BarChart data={last7} /></div>
    <div class="a-panel"><h2>Paid revenue by destination</h2><BarChart data={byDest} format={naira} /></div>
  </div>

  <div class="a-grid">
    <div class="a-panel">
      <h2>Today &amp; tomorrow's trips <a href="/web/admin/trips">Manifests →</a></h2>
      <div class="a-scroll"><table class="a-table">
        <thead><tr><th>Driver</th><th>Route</th><th>Date</th><th>Seats filled</th></tr></thead>
        <tbody>
          {#each upcoming as t (t.id)}
            <tr><td><b>{t.name}</b></td><td>Lagos → {destName(t.destination)}</td><td>{t.date === today ? 'Today' : 'Tomorrow'}</td>
              <td><div class="a-row"><div class="a-bar"><i style="width:{Math.min(100, (t.seats / t.cap) * 100)}%"></i></div><span>{t.seats}/{t.cap}</span></div></td></tr>
          {:else}<tr><td colspan="4" class="a-empty">No bookings for today or tomorrow yet.</td></tr>{/each}
        </tbody>
      </table></div>
    </div>

    <div class="a-panel">
      <h2>Recent bookings <a href="/web/admin/bookings">View all →</a></h2>
      <div class="a-scroll"><table class="a-table">
        <thead><tr><th>Ref</th><th>Passenger</th><th>Trip</th><th>Total</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {#each recent.filter((b) => isLive(b) || b.status === 'cancelled') as b (b.id)}
            <tr><td>#{b.ref}</td><td>{b.passengerName || b.passengerEmail || '—'}</td><td>{destName(b.destination)} • {fmtDate(b.date)}</td><td>{naira(b.total)}</td>
              <td><span class="a-pill {b.status}">{b.status}</span></td>
              <td>{#if b.status === 'pending'}<button class="a-btn sm" onclick={() => markPaid(b)} title="Only if you confirmed the payment yourself">Mark paid</button>{/if}</td></tr>
          {:else}<tr><td colspan="6" class="a-empty">No bookings yet.</td></tr>{/each}
        </tbody>
      </table></div>
    </div>
  </div>
</AdminShell>
