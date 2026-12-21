<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { drivers, users, bookings } from '$lib/adminData';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { createDriver } from '$lib/drivers';
  import { auth, db } from '$lib/firebase';
  import { sendPasswordResetEmail } from 'firebase/auth';
  import { doc, updateDoc } from 'firebase/firestore';

  const blank = () => ({ name: '', email: '', password: '', phone: '', plate: '', fare: '', seats: 18, destination: DESTINATIONS[0].id });
  let form = $state(blank());
  let showForm = $state(false);
  let busy = $state(false);
  let msg = $state('');
  let err = $state('');
  let editing = $state(null); // { id, ...fields }

  const emailOf = (id) => $users.find((u) => u.id === id)?.email ?? '';
  const stats = (id) => {
    const bs = $bookings.filter((b) => b.driverId === id && b.status !== 'cancelled');
    return { trips: bs.length, revenue: bs.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0) };
  };

  async function submit(e) {
    e.preventDefault(); msg = err = '';
    if (form.password.length < 6) { err = 'Password must be at least 6 characters.'; return; }
    busy = true;
    try {
      await createDriver({ ...form, email: form.email.trim() });
      msg = `Driver account created for ${form.name}. Share the email and password with them.`;
      form = blank(); showForm = false;
    } catch (x) {
      err = x?.code === 'auth/email-already-in-use' ? 'That email already has an account.' : x?.message ?? 'Could not create driver.';
    }
    busy = false;
  }
  async function save() {
    err = msg = '';
    const f = { name: editing.name.trim(), phone: editing.phone, plate: editing.plate, destination: editing.destination, fare: Number(editing.fare), seats: Number(editing.seats) };
    if (!f.name || !(f.fare > 0) || !(f.seats > 0)) { err = 'Name, fare and seats are required.'; return; }
    try {
      await updateDoc(doc(db, 'drivers', editing.id), f);
      await updateDoc(doc(db, 'users', editing.id), f).catch(() => {});
      editing = null; msg = 'Driver updated.';
    } catch { err = 'Could not save changes.'; }
  }
  const toggle = (d) => updateDoc(doc(db, 'drivers', d.id), { active: !d.active });
  async function reset(d) {
    const email = emailOf(d.id);
    if (!email) { err = 'No email on file for this driver.'; return; }
    try { await sendPasswordResetEmail(auth, email); msg = `Password reset email sent to ${email}.`; } catch { err = 'Could not send the reset email.'; }
  }
</script>

<AdminShell title="Drivers" subtitle="Each driver's account sets the destination passengers book">
  {#snippet actions()}<button class="a-btn orange" onclick={() => (showForm = !showForm)}>{showForm ? 'Close' : '+ New driver'}</button>{/snippet}

  {#if msg}<p class="a-ok">{msg}</p>{/if}{#if err}<p class="a-err">{err}</p>{/if}

  {#if showForm}
    <form class="a-panel" onsubmit={submit}>
      <h2>Create driver account</h2>
      <div class="a-form">
        <label class="a-field">Full name<input bind:value={form.name} required placeholder="e.g. Charles" /></label>
        <label class="a-field">Login email<input bind:value={form.email} type="email" required /></label>
        <label class="a-field">Temporary password<input bind:value={form.password} required minlength="6" /></label>
        <label class="a-field">Phone<input bind:value={form.phone} type="tel" /></label>
        <label class="a-field">Bus plate number<input bind:value={form.plate} /></label>
        <label class="a-field">Destination<select bind:value={form.destination}>{#each DESTINATIONS as d}<option value={d.id}>Lagos → {d.name}</option>{/each}</select></label>
        <label class="a-field">Fare per seat (₦)<input bind:value={form.fare} type="number" min="1" required /></label>
        <label class="a-field">Number of seats<input bind:value={form.seats} type="number" min="1" max="60" required /></label>
      </div>
      <p><button class="a-btn" disabled={busy}>{busy ? 'Creating…' : 'Create driver'}</button></p>
    </form>
  {/if}

  <div class="a-panel"><div class="a-scroll"><table class="a-table stack">
    <thead><tr><th>Driver</th><th>Destination</th><th>Fare</th><th>Seats</th><th>Plate</th><th>Bookings</th><th>Paid revenue</th><th>Status</th><th></th></tr></thead>
    <tbody>
      {#each $drivers as d (d.id)}
        {#if editing?.id === d.id}
          <tr><td colspan="9" class="wrap"><div class="a-form">
            <label class="a-field">Name<input bind:value={editing.name} /></label>
            <label class="a-field">Phone<input bind:value={editing.phone} type="tel" /></label>
            <label class="a-field">Plate<input bind:value={editing.plate} /></label>
            <label class="a-field">Destination<select bind:value={editing.destination}>{#each DESTINATIONS as x}<option value={x.id}>Lagos → {x.name}</option>{/each}</select></label>
            <label class="a-field">Fare (₦)<input bind:value={editing.fare} type="number" min="1" /></label>
            <label class="a-field">Seats<input bind:value={editing.seats} type="number" min="1" max="60" /></label>
          </div><p class="a-row"><button class="a-btn sm" onclick={save}>Save</button><button class="a-btn ghost sm" onclick={() => (editing = null)}>Cancel</button></p></td></tr>
        {:else}
          <tr>
            <td data-label="Driver"><b>{d.name}</b><br /><span class="a-muted">{emailOf(d.id) || d.phone || ''}</span></td>
            <td data-label="Destination">Lagos → {destName(d.destination)}</td><td data-label="Fare">{d.fare ? naira(d.fare) : '—'}</td><td data-label="Seats">{d.seats ?? 18}</td><td data-label="Plate">{d.plate || '—'}</td>
            <td data-label="Bookings">{stats(d.id).trips}</td><td data-label="Paid revenue">{naira(stats(d.id).revenue)}</td>
            <td data-label="Status"><span class="a-pill" class:active={d.active} class:off={!d.active}>{d.active ? 'Active' : 'Disabled'}</span></td>
            <td><div class="a-row">
              <button class="a-btn ghost sm" onclick={() => (editing = { ...d, fare: d.fare ?? '', phone: d.phone ?? '', plate: d.plate ?? '' })}>Edit</button>
              <button class="a-btn ghost sm" onclick={() => toggle(d)}>{d.active ? 'Disable' : 'Enable'}</button>
              <button class="a-btn ghost sm" onclick={() => reset(d)}>Reset password</button>
            </div></td>
          </tr>
        {/if}
      {:else}<tr><td colspan="9" class="a-empty">No drivers yet. Click “+ New driver”.</td></tr>{/each}
    </tbody>
  </table></div></div>
</AdminShell>
