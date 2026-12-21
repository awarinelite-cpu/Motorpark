<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { auth, db } from '$lib/firebase';
  import { onAuthStateChanged, signOut } from 'firebase/auth';
  import { doc, getDoc } from 'firebase/firestore';
  import { bookings, messages } from '$lib/adminData';

  let { title = '', subtitle = '', actions, children } = $props();
  let status = $state('checking'); // checking | ok | denied
  let me = $state(null);

  const nav = [
    ['Dashboard', '/web/admin', 'M3 13h8V3H3zm0 8h8v-6H3zm10 0h8V11h-8zm0-18v6h8V3z'],
    ['Bookings', '/web/admin/bookings', 'M3 7a2 2 0 012-2h14a2 2 0 012 2v3a2 2 0 100 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 100-4zm5 1v2h8V8zm0 5v2h8v-2z'],
    ['Trips', '/web/admin/trips', 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z'],
    ['Drivers', '/web/admin/drivers', 'M4 5h13a3 3 0 013 3v8h-2a2.500 2.500 0 01-5 0H9a2.500 2.500 0 01-5 0H2V7a2 2 0 012-2zm1 2v4h12V8a1 1 0 00-1-1z'],
    ['Passengers', '/web/admin/passengers', 'M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM9 13c-3.500 0-7 1.700-7 4v3h14v-3c0-2.300-3.500-4-7-4zm8 0c-.5 0-1 0-1.500.1 1.500 1 2.500 2.300 2.500 3.900v3h4v-3c0-2-2.500-4-5-4z'],
    ['Reports', '/web/admin/reports', 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm2 11v4h2v-4zm4-6v10h2V8zm4 4v6h2v-6z'],
    ['Messages', '/web/admin/messages', 'M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H8l-5 4V6a2 2 0 011-2z'],
    ['Settings', '/web/admin/settings', 'M12 8a4 4 0 100 8 4 4 0 000-8zm9 5v-2l-2.200-.7a7 7 0 00-.6-1.400l1.100-2-1.400-1.400-2 1.100a7 7 0 00-1.400-.6L14 3h-2l-.7 2.200a7 7 0 00-1.400.6l-2-1.100L6.500 6.100l1.100 2a7 7 0 00-.6 1.400L5 11v2l2.200.7c.1.500.3 1 .6 1.400l-1.100 2 1.400 1.400 2-1.100c.4.300.9.500 1.400.6L12 21h2l.7-2.200c.5-.1 1-.3 1.400-.6l2 1.100 1.400-1.400-1.100-2c.3-.4.500-.9.600-1.400z']
  ];

  onMount(() =>
    onAuthStateChanged(auth, async (u) => {
      if (!u) { goto('/login'); return; }
      const role = (await getDoc(doc(db, 'users', u.uid)).catch(() => null))?.data()?.role;
      if (role !== 'admin') { status = 'denied'; return; }
      me = u; status = 'ok';
    })
  );

  const logout = async () => { await signOut(auth); goto('/login'); };
  let pending = $derived($bookings.filter((b) => b.status === 'pending').length);
  let unread = $derived($messages.filter((m) => !m.resolved).length);
  const badge = (label) => (label === 'Bookings' ? pending : label === 'Messages' ? unread : 0);
  const active = (href) => ($page.url.pathname === href || $page.url.pathname === href + '/');
</script>

<svelte:head><title>{title ? title + ' • ' : ''}BusConnect Admin</title></svelte:head>

{#if status === 'checking'}
  <div class="gate"><p>Checking access…</p></div>
{:else if status === 'denied'}
  <div class="gate">
    <h1>Admin access only</h1>
    <p>This account doesn't have permission to open the admin area.</p>
    <a href="/home">Go to the app</a>
    <button onclick={logout}>Log out</button>
  </div>
{:else}
  <div class="shell">
    <aside>
      <div class="logo"><span>🚌</span><b><i>Bus</i>Connect</b><small>Admin</small></div>
      <nav>
        {#each nav as [label, href, d]}
          <a {href} class:on={active(href)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d={d} /></svg>
            <span>{label}</span>
            {#if badge(label)}<em>{badge(label)}</em>{/if}
          </a>
        {/each}
      </nav>
      <div class="me">
        <small>{me?.displayName || 'Admin'}</small>
        <button onclick={logout}>Log out</button>
      </div>
    </aside>

    <main>
      <header>
        <div><h1>{title}</h1>{#if subtitle}<p>{subtitle}</p>{/if}</div>
        <div class="actions">{@render actions?.()}</div>
      </header>
      {@render children()}
    </main>
  </div>
{/if}

<style>
  .gate { min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; padding: 24px; }
  .gate h1 { margin: 0; color: #14602b; } .gate p { margin: 0; color: #6b7a77; }
  .gate a, .gate button { background: #14602b; color: #fff; padding: 12px 22px; border-radius: 30px; font-weight: 700; }
  .gate button { background: #fff; color: #c0392b; border: 2px solid #c0392b; }

  .shell { display: grid; grid-template-columns: 230px minmax(0, 1fr); min-height: 100dvh; background: #f3f7f5; }
  aside { background: #14602b; color: #d6ecdc; padding: 18px 12px; display: flex; flex-direction: column; gap: 6px; position: sticky; top: 0; height: 100dvh; overflow-y: auto; }
  .logo { display: flex; align-items: center; gap: 8px; color: #fff; margin: 4px 8px 16px; font-size: 20px; }
  .logo b { font-weight: 800; letter-spacing: -.5px; } .logo i { font-style: normal; } .logo b { color: #fff; }
  .logo small { margin-left: auto; background: #f57c10; color: #fff; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 10px; }
  nav { display: flex; flex-direction: column; gap: 4px; }
  nav a { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 12px; font-size: 14px; font-weight: 600; position: relative; }
  nav a:hover { background: rgba(255,255,255,.1); } nav a.on { background: #f57c10; color: #fff; }
  nav em { margin-left: auto; background: #e53935; color: #fff; font-style: normal; font-size: 11px; font-weight: 700; min-width: 20px; height: 20px; border-radius: 10px; display: grid; place-items: center; padding: 0 5px; }
  .me { margin-top: auto; display: flex; flex-direction: column; gap: 8px; padding: 12px 8px 0; border-top: 1px solid rgba(255,255,255,.15); }
  .me small { opacity: .85; } .me button { background: rgba(255,255,255,.12); color: #fff; border-radius: 10px; padding: 9px; font-weight: 600; }

  main { padding: 24px 28px 40px; min-width: 0; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
  header h1 { margin: 0; font-size: 26px; color: #0d2a1b; } header p { margin: 4px 0 0; color: #6b7a77; }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }

  @media (max-width: 900px) {
    .shell { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr; }
    aside { position: sticky; top: 0; z-index: 20; height: auto; flex-direction: row; align-items: center; padding: 8px 10px; gap: 8px; overflow: visible; }
    .logo { margin: 0; font-size: 16px; } .logo small { display: none; }
    nav { flex-direction: row; overflow-x: auto; flex: 1; scrollbar-width: none; } nav a { white-space: nowrap; padding: 9px 12px; } nav a span { display: inline; }
    .me { margin: 0; padding: 0; border: 0; flex-direction: row; align-items: center; } .me small { display: none; } .me button { padding: 8px 12px; font-size: 13px; white-space: nowrap; }
    main { padding: 16px 14px 40px; } header h1 { font-size: 22px; }
  }
  @media (max-width: 520px) { nav a svg { display: none; } }
</style>
