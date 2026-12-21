<script>
  import { page } from '$app/stores';
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { bookings, drivers, ts, fmtDate, fmtDateTime } from '$lib/adminData';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { naira, holdExpired } from '$lib/data';
  import { cancelBooking } from '$lib/bookings';
  import { downloadCsv } from '$lib/csv';
  import { doc, updateDoc } from 'firebase/firestore';
  import { db } from '$lib/firebase';

  let q = $state('');
  let status = $state($page.url.searchParams.get('status') ?? 'all');
  let dest = $state('all');
  let driver = $state('all');
  let date = $state('');
  let busy = $state('');

  const eff = (b) => (holdExpired(b) ? 'expired' : b.status);
  let rows = $derived(
    [...$bookings]
      .filter((b) => status === 'all' || eff(b) === status)
      .filter((b) => dest === 'all' || b.destination === dest)
      .filter((b) => driver === 'all' || b.driverId === driver)
      .filter((b) => !date || b.date === date)
      .filter((b) => {
        const t = q.trim().toLowerCase();
        return !t || [b.ref, b.passengerName, b.passengerEmail, b.passengerPhone, b.driverName].some((x) => (x ?? '').toLowerCase().includes(t));
      })
      .sort((a, b) => (ts(b.createdAt)?.getTime() ?? Date.now()) - (ts(a.createdAt)?.getTime() ?? Date.now()))
  );
  let total = $derived(rows.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0));

  async function markPaid(b) { busy = b.id; await updateDoc(doc(db, 'bookings', b.id), { status: 'paid' }).catch(() => alert('Could not update.')); busy = ''; }
  async function refunded(b) {
    if (!confirm(`Mark #${b.ref} as refunded? Do this after refunding ${naira(b.total)} in your Paystack dashboard.`)) return;
    busy = b.id; await updateDoc(doc(db, 'bookings', b.id), { status: 'cancelled', refunded: true }).catch(() => alert('Could not update.')); busy = '';
  }
  async function cancel(b) {
    if (!confirm(`Cancel booking #${b.ref}? Its seats will be freed.${b.status === 'paid' ? ' It was paid, so refund it in your Paystack dashboard.' : ''}`)) return;
    busy = b.id; try { await cancelBooking(b); } catch { alert('Could not cancel.'); } busy = '';
  }
  const exportCsv = () =>
    downloadCsv('bookings.csv', [
      ['Ref', 'Booked', 'Trip date', 'Route', 'Driver', 'Passenger', 'Phone', 'Email', 'Seats', 'Total', 'Method', 'Status'],
      ...rows.map((b) => [b.ref, fmtDateTime(ts(b.createdAt)), b.date, 'Lagos → ' + destName(b.destination), b.driverName, b.passengerName, b.passengerPhone, b.passengerEmail, b.seats.join(' '), b.total, b.method, b.status])
    ]);
</script>

<AdminShell title="Bookings" subtitle="{rows.length} booking{rows.length === 1 ? '' : 's'} • {naira(total)} paid">
  {#snippet actions()}<button class="a-btn ghost" onclick={exportCsv}>Export CSV</button>{/snippet}

  <div class="a-filters">
    <input type="search" placeholder="Search ref, name, phone, driver…" bind:value={q} />
    <select bind:value={status}><option value="all">All statuses</option><option value="paid">Paid</option><option value="pending">Awaiting payment</option><option value="refund_due">Refund due</option><option value="expired">Expired holds</option><option value="cancelled">Cancelled</option></select>
    <select bind:value={dest}><option value="all">All destinations</option>{#each DESTINATIONS as d}<option value={d.id}>{d.name}</option>{/each}</select>
    <select bind:value={driver}><option value="all">All drivers</option>{#each $drivers as d}<option value={d.id}>{d.name}</option>{/each}</select>
    <input type="date" bind:value={date} aria-label="Trip date" />
    {#if q || status !== 'all' || dest !== 'all' || driver !== 'all' || date}
      <button class="a-btn ghost" onclick={() => { q = ''; status = dest = driver = 'all'; date = ''; }}>Clear</button>
    {/if}
  </div>

  <div class="a-panel"><div class="a-scroll"><table class="a-table stack">
    <thead><tr><th>Ref</th><th>Booked</th><th>Passenger</th><th>Trip</th><th>Driver</th><th>Seats</th><th>Total</th><th>Status</th><th></th></tr></thead>
    <tbody>
      {#each rows as b (b.id)}
        <tr>
          <td data-label="Ref"><b>#{b.ref}</b></td>
          <td data-label="Booked" class="a-muted">{fmtDateTime(ts(b.createdAt))}</td>
          <td data-label="Passenger">{b.passengerName || '—'}<br /><span class="a-muted">{b.passengerPhone || b.passengerEmail || ''}</span></td>
          <td data-label="Trip">Lagos → {destName(b.destination)}<br /><span class="a-muted">{fmtDate(b.date)}</span></td>
          <td data-label="Driver">{b.driverName}</td><td data-label="Seats">{b.seats.join(', ')}</td><td data-label="Total"><b>{naira(b.total)}</b></td>
          <td data-label="Status"><span class="a-pill {eff(b)}">{eff(b) === 'pending' ? 'awaiting payment' : eff(b) === 'refund_due' ? 'refund due' : eff(b)}</span></td>
          <td><div class="a-row">
            {#if b.status === 'pending' && eff(b) === 'pending'}<button class="a-btn sm" disabled={busy === b.id} onclick={() => markPaid(b)} title="Only if you confirmed the payment yourself">Mark paid</button>{/if}
            {#if b.status === 'refund_due'}<button class="a-btn orange sm" disabled={busy === b.id} onclick={() => refunded(b)}>Mark refunded</button>
            {:else if b.status !== 'cancelled' && eff(b) !== 'expired'}<button class="a-btn danger sm" disabled={busy === b.id} onclick={() => cancel(b)}>Cancel</button>{/if}
          </div></td>
        </tr>
      {:else}<tr><td colspan="9" class="a-empty">No bookings match.</td></tr>{/each}
    </tbody>
  </table></div></div>
</AdminShell>
