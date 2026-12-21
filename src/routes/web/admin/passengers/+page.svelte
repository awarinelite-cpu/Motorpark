<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { users, bookings, ts, fmtDate } from '$lib/adminData';
  import { naira } from '$lib/data';
  import { downloadCsv } from '$lib/csv';

  let q = $state('');
  let rows = $derived(
    $users
      .filter((u) => u.role !== 'admin' && u.role !== 'driver')
      .map((u) => {
        const bs = $bookings.filter((b) => b.uid === u.id && b.status === 'paid');
        const phone = [...$bookings].reverse().find((b) => b.uid === u.id && b.passengerPhone)?.passengerPhone ?? '';
        return { ...u, phone, trips: bs.length, spent: bs.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0) };
      })
      .filter((u) => { const t = q.trim().toLowerCase(); return !t || [u.name, u.email, u.phone].some((x) => (x ?? '').toLowerCase().includes(t)); })
      .sort((a, b) => (ts(b.createdAt)?.getTime() ?? 0) - (ts(a.createdAt)?.getTime() ?? 0))
  );
  const exportCsv = () => downloadCsv('passengers.csv', [['Name', 'Email', 'Phone', 'Joined', 'Bookings', 'Paid total'], ...rows.map((u) => [u.name, u.email, u.phone, ts(u.createdAt)?.toISOString().slice(0, 10) ?? '', u.trips, u.spent])]);
</script>

<AdminShell title="Passengers" subtitle="{rows.length} registered passenger{rows.length === 1 ? '' : 's'}">
  {#snippet actions()}<button class="a-btn ghost" onclick={exportCsv}>Export CSV</button>{/snippet}
  <div class="a-filters"><input type="search" placeholder="Search name, email or phone…" bind:value={q} /></div>
  <div class="a-panel"><div class="a-scroll"><table class="a-table">
    <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Paid bookings</th><th>Total paid</th></tr></thead>
    <tbody>
      {#each rows as u (u.id)}
        <tr><td><b>{u.name || '—'}</b></td><td>{u.email || '—'}</td><td>{u.phone || '—'}</td>
          <td class="a-muted">{ts(u.createdAt) ? fmtDate(ts(u.createdAt).toISOString().slice(0, 10)) : '—'}</td><td>{u.trips}</td><td>{naira(u.spent)}</td></tr>
      {:else}<tr><td colspan="6" class="a-empty">No passengers yet. They appear here after their first login.</td></tr>{/each}
    </tbody>
  </table></div></div>
</AdminShell>
