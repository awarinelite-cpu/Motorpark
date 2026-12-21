<script>
  import { goto } from '$app/navigation';
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { auth, db } from '$lib/firebase';
  import { updateProfile, sendPasswordResetEmail, signOut } from 'firebase/auth';
  import { doc, updateDoc } from 'firebase/firestore';
  import { DESTINATIONS } from '$lib/routes';
  import { drivers } from '$lib/adminData';
  import { user } from '$lib/session';

  let name = $state('');
  let msg = $state('');
  let err = $state('');
  $effect(() => { if ($user && !name) name = $user.displayName ?? ''; });

  async function save(e) {
    e.preventDefault(); msg = err = '';
    try {
      await updateProfile(auth.currentUser, { displayName: name.trim() });
      await updateDoc(doc(db, 'users', auth.currentUser.uid), { name: name.trim() });
      msg = 'Profile saved.';
    } catch { err = 'Could not save.'; }
  }
  async function reset() {
    msg = err = '';
    try { await sendPasswordResetEmail(auth, $user.email); msg = `Password reset email sent to ${$user.email}.`; } catch { err = 'Could not send the email.'; }
  }
  const logout = async () => { await signOut(auth); goto('/login'); };
</script>

<AdminShell title="Settings">
  <div class="a-grid">
    <form class="a-panel" onsubmit={save}>
      <h2>Your account</h2>
      <div class="a-form">
        <label class="a-field full">Display name<input bind:value={name} required /></label>
        <label class="a-field full">Email<input value={$user?.email ?? ''} disabled /></label>
      </div>
      {#if msg}<p class="a-ok">{msg}</p>{/if}{#if err}<p class="a-err">{err}</p>{/if}
      <div class="a-row" style="margin-top:12px">
        <button class="a-btn">Save</button>
        <button type="button" class="a-btn ghost" onclick={reset}>Email me a password reset</button>
        <button type="button" class="a-btn danger" onclick={logout}>Log out</button>
      </div>
    </form>

    <div class="a-panel">
      <h2>Service</h2>
      <table class="a-table"><tbody>
        <tr><td class="a-muted">Origin</td><td><b>Lagos</b></td></tr>
        <tr><td class="a-muted">Destinations</td><td><b>{DESTINATIONS.map((d) => d.name).join(', ')}</b></td></tr>
        <tr><td class="a-muted">Active drivers</td><td><b>{$drivers.filter((d) => d.active).length}</b></td></tr>
        <tr><td class="a-muted">Payment</td><td><b>Online via Paystack (card, transfer, USSD)</b></td></tr>
      </tbody></table>
      <p class="a-muted" style="font-size:12px;margin:12px 0 0">Destinations are tied to each driver's account. To add another admin, set <code>role</code> to <code>admin</code> on their <code>users</code> document in Firebase.</p>
    </div>
  </div>
</AdminShell>
