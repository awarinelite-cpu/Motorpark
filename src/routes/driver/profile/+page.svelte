<script>
  import { goto } from '$app/navigation';
  import DriverShell from '$lib/components/DriverShell.svelte';
  import { me } from '$lib/driverData';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { auth } from '$lib/firebase';
  import { signOut, sendPasswordResetEmail } from 'firebase/auth';

  let msg = $state('');
  let err = $state('');
  let p = $derived($me.profile);
  async function reset() {
    msg = err = '';
    try { await sendPasswordResetEmail(auth, $me.user.email); msg = `Password reset email sent to ${$me.user.email}.`; } catch { err = 'Could not send the email.'; }
  }
  const logout = async () => { await signOut(auth); goto('/login'); };
  let rows = $derived(p ? [['Route', 'Lagos → ' + destName(p.destination)], ['Fare per seat', p.fare ? naira(p.fare) : 'Not set'], ['Seats on bus', p.seats ?? 18], ['Bus plate', p.plate || '—'], ['Phone', p.phone || '—'], ['Email', $me.user?.email ?? '—']] : []);
</script>

<DriverShell title="Profile">
  {#if p}
    <div class="who">
      <div class="av">{(p.name || '?')[0].toUpperCase()}</div>
      <b>{p.name}</b><span class="d-pill" class:paid={p.active !== false} class:cancelled={p.active === false}>{p.active === false ? 'Disabled' : 'Active driver'}</span>
    </div>
    <div class="d-card">
      {#each rows as [k, v]}<div class="row"><span class="d-muted">{k}</span><b>{v}</b></div>{/each}
      <p class="note">Your route, fare and seats are set by admin. Contact admin to change them.</p>
    </div>
    {#if msg}<p class="ok">{msg}</p>{/if}{#if err}<p class="bad">{err}</p>{/if}
    <button class="d-btn ghost" onclick={reset}>Email me a password reset</button>
    <button class="out" onclick={logout}>Log out</button>
  {/if}
</DriverShell>

<style>
  .who { display: flex; flex-direction: column; align-items: center; gap: 6px; background: #fff; border-radius: 24px; padding: 22px; box-shadow: 0 4px 16px rgba(20,60,40,.1); }
  .av { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #14602b, #1f9d3a); color: #fff; font-size: 34px; font-weight: 800; display: grid; place-items: center; } .who b { font-size: 22px; }
  .row { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #edf1ef; } .row:first-of-type { border-top: 0; } .row b { text-align: right; word-break: break-word; }
  .note { margin: 4px 0 0; color: #6b7a77; font-size: 13px; } .ok { color: #14804a; font-weight: 600; margin: 0; } .bad { color: #c0392b; font-weight: 600; margin: 0; }
  .out { background: #fff; border: 2px solid #c0392b; color: #c0392b; font-weight: 700; height: 52px; border-radius: 40px; }
</style>
