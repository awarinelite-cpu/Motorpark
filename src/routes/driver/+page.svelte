<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { auth, db } from '$lib/firebase';
  import { onAuthStateChanged, signOut } from 'firebase/auth';
  import { doc, getDoc } from 'firebase/firestore';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import { destName } from '$lib/routes';

  let me = $state(null);
  onMount(() =>
    onAuthStateChanged(auth, async (u) => {
      if (!u) return goto('/login');
      const data = (await getDoc(doc(db, 'users', u.uid)).catch(() => null))?.data();
      if (data?.role !== 'driver') return goto('/login');
      me = data;
    })
  );
  const logout = async () => { await signOut(auth); goto('/login'); };
</script>

<svelte:head><title>Driver • BusConnect</title></svelte:head>

<div class="stage">
  <main>
    {#if !me}
      <p class="load">Loading…</p>
    {:else}
      <header><h1>Hello, {me.name} 👋</h1><button onclick={logout}>Log out</button></header>
      <div class="bus"><GreenBus /></div>
      <div class="card">
        <small>Your route</small>
        <b>Lagos → {destName(me.destination)}</b>
        {#if me.plate}<span>Bus: {me.plate}</span>{/if}
      </div>
      <div class="card"><small>Passenger manifest</small><span>Bookings for your trip will appear here.</span></div>
    {/if}
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  main { width: 100%; max-width: var(--app-w); padding: 24px 16px; display: flex; flex-direction: column; gap: 14px; background: linear-gradient(#cfe7fa, #f4faf7 300px); }
  header { display: flex; justify-content: space-between; align-items: center; } h1 { margin: 0; font-size: 24px; color: #14602b; }
  header button { background: #fff; border-radius: 20px; padding: 8px 14px; font-weight: 600; color: #14602b; }
  .card { background: #fff; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 4px; box-shadow: var(--shadow); }
  .card small { color: var(--muted); } .card b { font-size: 22px; } .load { text-align: center; margin-top: 40vh; }
</style>
