<script>
  import { goto } from '$app/navigation';
  import { signOut, updateProfile } from 'firebase/auth';
  import { auth } from '$lib/firebase';
  import AppPage from '$lib/components/AppPage.svelte';
  import { user } from '$lib/session';

  let name = $state('');
  let saved = $state(false);
  $effect(() => {
    if ($user === null) goto('/login');
    if ($user && !name) name = $user.displayName ?? '';
  });
  async function save(e) {
    e.preventDefault();
    await updateProfile(auth.currentUser, { displayName: name.trim() });
    saved = true;
  }
  const logout = async () => { await signOut(auth); goto('/login'); };
</script>

<AppPage title="Profile" back="/home">
  {#if $user}
    <div class="who">
      <div class="av">{#if $user.photoURL}<img src={$user.photoURL} alt="" />{:else}{(name || $user.email || '?')[0].toUpperCase()}{/if}</div>
      <b>{name || 'Traveler'}</b><span>{$user.email ?? ''}</span>
    </div>
    <form onsubmit={save}>
      <label>Full name<input bind:value={name} required /></label>
      <button>Save changes</button>
      {#if saved}<p class="ok">Saved.</p>{/if}
    </form>
    <button class="out" onclick={logout}>Log out</button>
  {/if}
</AppPage>

<style>
  .who { display: flex; flex-direction: column; align-items: center; gap: 4px; background: #fff; border-radius: 24px; padding: 22px; box-shadow: 0 4px 16px rgba(20,60,40,.1); }
  .av { width: 84px; height: 84px; border-radius: 50%; background: linear-gradient(135deg, #14602b, #1f9d3a); color: #fff; font-size: 34px; font-weight: 800; display: grid; place-items: center; overflow: hidden; } .av img { width: 100%; height: 100%; object-fit: cover; }
  .who b { font-size: 22px; } .who span { color: #6b7a77; }
  form { background: #fff; border-radius: 22px; padding: 16px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 16px rgba(20,60,40,.08); }
  label { display: flex; flex-direction: column; gap: 6px; font-weight: 600; font-size: 13px; color: #6b7a77; } input { border: 2px solid #e1e8e4; border-radius: 14px; padding: 13px; font-size: 16px; }
  form button { background: #14602b; color: #fff; font-weight: 700; height: 50px; border-radius: 40px; } .ok { margin: 0; color: #14804a; font-weight: 600; }
  .out { background: #fff; border: 2px solid #c0392b; color: #c0392b; font-weight: 700; height: 50px; border-radius: 40px; }
</style>
