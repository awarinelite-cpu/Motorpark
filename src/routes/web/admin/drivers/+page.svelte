<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { auth, db } from '$lib/firebase';
  import { onAuthStateChanged } from 'firebase/auth';
  import { doc, getDoc, collection, onSnapshot, updateDoc } from 'firebase/firestore';
  import WebShell from '$lib/components/WebShell.svelte';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { createDriver } from '$lib/drivers';

  const nav = [['Admin Panel', '/web/admin', '▦'], ['Drivers', '/web/admin/drivers', '🚌'], ['Users', '/web/admin', '☺'], ['Reports', '/web/admin', '▤'], ['Settings', '/web/admin', '⚙']];

  let allowed = $state(false);
  let drivers = $state([]);
  let form = $state({ name: '', email: '', password: '', phone: '', plate: '', fare: '', seats: 18, destination: DESTINATIONS[0].id });
  let busy = $state(false);
  let msg = $state('');
  let err = $state('');

  onMount(() => {
    let offList = () => {};
    const offAuth = onAuthStateChanged(auth, async (u) => {
      if (!u) return goto('/login');
      const role = (await getDoc(doc(db, 'users', u.uid)).catch(() => null))?.data()?.role;
      if (role !== 'admin') return goto('/login');
      allowed = true;
      offList = onSnapshot(collection(db, 'drivers'), (s) => (drivers = s.docs.map((d) => ({ id: d.id, ...d.data() }))));
    });
    return () => { offAuth(); offList(); };
  });

  async function submit(e) {
    e.preventDefault(); msg = err = '';
    if (form.password.length < 6) { err = 'Password must be at least 6 characters.'; return; }
    busy = true;
    try {
      await createDriver({ ...form, email: form.email.trim() });
      msg = `Driver account created for ${form.name}.`;
      form = { name: '', email: '', password: '', phone: '', plate: '', fare: '', seats: 18, destination: form.destination };
    } catch (x) {
      err = x?.code === 'auth/email-already-in-use' ? 'That email already has an account.' : x?.message ?? 'Could not create driver.';
    }
    busy = false;
  }
  const toggle = (d) => updateDoc(doc(db, 'drivers', d.id), { active: !d.active });
</script>

<WebShell items={nav} active="Drivers" title="Drivers">
  {#if !allowed}
    <p>Checking access…</p>
  {:else}
    <div class="cols">
      <form class="panel" onsubmit={submit}>
        <h3>Create driver account</h3>
        <label>Full name<input bind:value={form.name} required placeholder="e.g. Charles" /></label>
        <label>Login email<input bind:value={form.email} type="email" required /></label>
        <label>Temporary password<input bind:value={form.password} type="text" required minlength="6" /></label>
        <label>Phone<input bind:value={form.phone} type="tel" /></label>
        <label>Bus plate number<input bind:value={form.plate} /></label>
        <label>Fare per seat (₦)<input bind:value={form.fare} type="number" min="1" required /></label>
        <label>Number of seats<input bind:value={form.seats} type="number" min="1" max="60" required /></label>
        <label>Destination
          <select bind:value={form.destination}>{#each DESTINATIONS as d}<option value={d.id}>Lagos → {d.name}</option>{/each}</select>
        </label>
        {#if err}<p class="err">{err}</p>{/if}{#if msg}<p class="ok">{msg}</p>{/if}
        <button disabled={busy}>{busy ? 'Creating…' : 'Create driver'}</button>
      </form>

      <div class="panel">
        <h3>All drivers ({drivers.length})</h3>
        <table>
          <thead><tr><th>Name</th><th>Destination</th><th>Fare</th><th>Seats</th><th>Plate</th><th>Status</th></tr></thead>
          <tbody>
            {#each drivers as d (d.id)}
              <tr><td>{d.name}</td><td>{destName(d.destination)}</td><td>{d.fare ? '₦' + d.fare.toLocaleString() : '—'}</td><td>{d.seats ?? 18}</td><td>{d.plate || '—'}</td>
                <td><button class="chip" class:off={!d.active} onclick={() => toggle(d)}>{d.active ? 'Active' : 'Disabled'}</button></td></tr>
            {:else}<tr><td colspan="6" class="muted">No drivers yet.</td></tr>{/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}
</WebShell>

<style>
  .cols { display: grid; grid-template-columns: 1fr 1.3fr; gap: 14px; align-items: start; }
  .panel { background: #fff; border-radius: 12px; padding: 18px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 10px; }
  h3 { margin: 0 0 4px; }
  label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--muted); font-weight: 600; }
  input, select { border: 1px solid var(--line); border-radius: 8px; padding: 10px; font-size: 14px; color: var(--ink); }
  form button { background: #14602b; color: #fff; border-radius: 10px; padding: 12px; font-weight: 700; }
  .err { color: #c0392b; margin: 0; font-size: 13px; } .ok { color: #14804a; margin: 0; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; } th { text-align: left; color: var(--muted); font-size: 11px; padding: 6px 4px; }
  td { padding: 10px 4px; border-top: 1px solid var(--line); } .muted { color: var(--muted); }
  .chip { background: #e6f4ea; color: #14602b; border-radius: 20px; padding: 4px 12px; font-size: 12px; font-weight: 700; } .chip.off { background: #f3e1e1; color: #a33; }
  @media (max-width: 900px) { .cols { grid-template-columns: 1fr; } }
</style>
