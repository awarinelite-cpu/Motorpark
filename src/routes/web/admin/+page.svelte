<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { auth, db } from '$lib/firebase';
  import { onAuthStateChanged } from 'firebase/auth';
  import { doc, getDoc, collection, onSnapshot, updateDoc } from 'firebase/firestore';
  import WebShell from '$lib/components/WebShell.svelte';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';

  const nav = [['Admin Panel', '/web/admin', '▦'], ['Drivers', '/web/admin/drivers', '🚌']];
  let allowed = $state(false);
  let drivers = $state([]);
  let bookings = $state([]);

  onMount(() => {
    let offs = [];
    const offAuth = onAuthStateChanged(auth, async (u) => {
      if (!u) return goto('/login');
      const role = (await getDoc(doc(db, 'users', u.uid)).catch(() => null))?.data()?.role;
      if (role !== 'admin') return goto('/login');
      allowed = true;
      offs = [
        onSnapshot(collection(db, 'drivers'), (s) => (drivers = s.docs.map((d) => ({ id: d.id, ...d.data() })))),
        onSnapshot(collection(db, 'bookings'), (s) => (bookings = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.date < b.date ? 1 : -1))))
      ];
    });
    return () => { offAuth(); offs.forEach((f) => f()); };
  });

  const live = $derived(bookings.filter((b) => b.status !== 'cancelled'));
  const stats = $derived([
    ['Drivers', drivers.filter((d) => d.active).length],
    ['Bookings', live.length],
    ['Awaiting payment', live.filter((b) => b.status === 'pending').length],
    ['Paid revenue', naira(live.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0))]
  ]);
  const markPaid = (b) => updateDoc(doc(db, 'bookings', b.id), { status: 'paid' });
</script>

<WebShell items={nav} active="Admin Panel" title="Admin Dashboard">
  {#if !allowed}
    <p>Checking access…</p>
  {:else}
    <div class="stats">{#each stats as [l, v]}<div class="stat"><small>{l}</small><b>{v}</b></div>{/each}</div>
    <div class="panel">
      <h3>Bookings</h3>
      <div class="scroll">
        <table>
          <thead><tr><th>Ref</th><th>Date</th><th>Route</th><th>Driver</th><th>Seats</th><th>Total</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {#each bookings as b (b.id)}
              <tr><td>#{b.ref}</td><td>{b.date}</td><td>Lagos → {destName(b.destination)}</td><td>{b.driverName}</td><td>{b.seats.join(', ')}</td><td>{naira(b.total)}</td>
                <td><span class="st {b.status}">{b.status}</span></td>
                <td>{#if b.status === 'pending'}<button onclick={() => markPaid(b)}>Mark paid</button>{/if}</td></tr>
            {:else}<tr><td colspan="8" class="muted">No bookings yet.</td></tr>{/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}
</WebShell>

<style>
  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 14px; }
  .stat, .panel { background: #fff; border-radius: 12px; padding: 16px; box-shadow: var(--shadow); }
  .stat { display: flex; flex-direction: column; gap: 6px; } .stat b { font-size: 22px; color: #14602b; } small { color: var(--muted); font-size: 12px; }
  h3 { margin: 0 0 12px; } .scroll { overflow-x: auto; } table { width: 100%; border-collapse: collapse; font-size: 13px; white-space: nowrap; }
  th { text-align: left; color: var(--muted); font-size: 11px; padding: 6px 8px; } td { padding: 10px 8px; border-top: 1px solid var(--line); } .muted { color: var(--muted); }
  .st { padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 700; background: #fff4e5; color: #c47a00; text-transform: capitalize; } .st.paid { background: #e6f4ea; color: #14602b; } .st.cancelled { background: #f3e1e1; color: #a33; }
  td button { background: #14602b; color: #fff; border-radius: 8px; padding: 6px 12px; font-weight: 600; }
  @media (max-width: 900px) { .stats { grid-template-columns: 1fr 1fr; } }
</style>
