<script>
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { signOut } from 'firebase/auth';
  import { auth } from '$lib/firebase';
  import { me } from '$lib/driverData';

  let { title = '', sub = '', children, actions } = $props();
  const nav = [
    ['Home', '/driver', 'M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3z'],
    ['Passengers', '/driver/passengers', 'M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM9 13c-3.500 0-7 1.700-7 4v3h14v-3c0-2.300-3.500-4-7-4zm8 0c-.5 0-1 0-1.500.1 1.500 1 2.500 2.300 2.500 3.900v3h4v-3c0-2-2.500-4-5-4z'],
    ['Trips', '/driver/trips', 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z'],
    ['Earnings', '/driver/earnings', 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm2 11v4h2v-4zm4-6v10h2V8zm4 4v6h2v-6z'],
    ['Profile', '/driver/profile', 'M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.500-9 6v2h18v-2c0-3.500-4-6-9-6z']
  ];
  $effect(() => { if ($me.state === 'out') goto('/login'); });
  const on = (href) => $page.url.pathname.replace(/\/$/, '') === href;
  const logout = async () => { await signOut(auth); goto('/login'); };
</script>

<svelte:head><title>{title ? title + ' • ' : ''}BusConnect Driver</title></svelte:head>

<div class="stage">
  <main class="page">
    {#if $me.state === 'checking' || $me.state === 'out'}
      <p class="gate">Loading…</p>
    {:else if $me.state === 'denied'}
      <div class="gate"><h1>Drivers only</h1><p>This account isn't a driver account.</p><a href="/home">Go to the app</a><button onclick={logout}>Log out</button></div>
    {:else}
      <header>
        <div><h1>{title}</h1>{#if sub}<p>{sub}</p>{/if}</div>
        <div class="act">{@render actions?.()}</div>
      </header>
      {#if $me.profile && $me.profile.active === false}
        <p class="off">Your driver account is currently disabled. Contact admin.</p>
      {/if}
      <div class="body">{@render children()}</div>
      <nav>
        {#each nav as [label, href, d]}
          <a {href} class:on={on(href)}><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d={d} /></svg><span>{label}</span></a>
        {/each}
      </nav>
    {/if}
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  .page { width: 100%; max-width: var(--app-w); min-height: 100dvh; display: flex; flex-direction: column; background: linear-gradient(#cfe7fa 0, #f4faf7 200px, #fff 100%); }
  .gate { margin: auto; text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center; padding: 24px; color: #6b7a77; }
  .gate h1 { margin: 0; color: #14602b; } .gate a, .gate button { background: #14602b; color: #fff; padding: 12px 22px; border-radius: 30px; font-weight: 700; } .gate button { background: #fff; color: #c0392b; border: 2px solid #c0392b; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; padding: max(18px, env(safe-area-inset-top)) 16px 8px; }
  h1 { margin: 0; font-size: 26px; font-weight: 800; color: #0d2a1b; } header p { margin: 2px 0 0; color: #3d4a47; font-size: 14px; }
  .act { display: flex; gap: 8px; }
  .off { margin: 4px 16px; background: #f3e1e1; color: #a33; border-radius: 14px; padding: 12px; font-weight: 600; font-size: 14px; }
  .body { flex: 1; padding: 8px 14px 20px; display: flex; flex-direction: column; gap: 14px; min-width: 0; }
  nav { position: sticky; bottom: 0; z-index: 10; display: grid; grid-template-columns: repeat(5, 1fr); background: #fff; border-radius: 24px 24px 0 0; padding: 10px 4px 14px; box-shadow: 0 -6px 20px rgba(20,60,40,.08); }
  nav a { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: clamp(10px, 3vw, 13px); font-weight: 500; color: #14231f; position: relative; }
  nav a.on { color: #14602b; font-weight: 700; } nav a.on::after { content: ''; position: absolute; bottom: -9px; width: 40px; height: 3px; border-radius: 3px; background: #14602b; }
</style>
