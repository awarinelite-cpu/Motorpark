<script>
  import { onMount } from 'svelte';
  import { auth } from '$lib/firebase';
  import { onAuthStateChanged } from 'firebase/auth';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import BottomNav from '$lib/components/BottomNav.svelte';

  let name = $state('Traveler');
  let photo = $state('');
  let from = $state({ city: 'Lagos', park: 'Jibowu Park' });
  let to = $state({ city: 'Enugu', park: 'Main Park' });
  let date = $state('2026-04-26');
  let pax = $state(1);

  onMount(() =>
    onAuthStateChanged(auth, (u) => {
      if (u?.displayName) name = u.displayName.split(' ')[0];
      if (u?.photoURL) photo = u.photoURL;
    })
  );

  const swap = () => ([from, to] = [to, from]);
  let dateLabel = $derived(
    new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  );

  const dests = [
    ['Abuja', '₦18,000', ['#8ec3ee', '#5b9a5a']],
    ['Benin City', '₦16,000', ['#f0b79a', '#b24a3c']],
    ['Enugu', '₦17,000', ['#a9d3f0', '#c4573f']],
    ['Port Harcourt', '₦20,000', ['#b7dcf3', '#7a8f3a']]
  ];
  const quick = [
    ['My Bookings', '', '/my-bookings', 'M6 2h9l5 5v15H6zm8 1.500V8h4.500zM9 12h8v2H9zm0 4h8v2H9z'],
    ['Track Trip', '', '/home', 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z'],
    ['Wallet', '₦12,500', '/home', 'M3 6a2 2 0 012-2h13v3h2v13H5a2 2 0 01-2-2zm14 7a1.500 1.500 0 100 3 1.500 1.500 0 000-3z'],
    ['Support', '', '/home', 'M12 2a8 8 0 00-8 8v6a3 3 0 003 3h1v-7H6v-2a6 6 0 0112 0v2h-2v7h3v1h-5v2h5a3 3 0 003-3v-9a8 8 0 00-8-8z'],
    ['Profile', '', '/home', 'M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.500-9 6v2h18v-2c0-3.500-4-6-9-6z']
  ];
</script>

<svelte:head><title>Home • BusConnect</title></svelte:head>

<div class="stage">
  <main class="page">
    <section class="hero">
      <div class="status"><span>9:41</span><span>▂▄▆ ᯤ ▭</span></div>
      <div class="bar">
        <div class="brand">
          <svg viewBox="0 0 120 90" width="62" aria-hidden="true">
            <path d="M14 62 C4 30 40 6 78 10 C104 14 112 40 100 58" fill="none" stroke="#14602b" stroke-width="5" stroke-linecap="round" />
            <path d="M6 54 C18 42 32 36 52 38 C36 42 26 50 22 66 C14 66 8 62 6 54z" fill="#f5a524" />
            <rect x="44" y="26" width="48" height="40" rx="9" fill="#14602b" /><rect x="50" y="32" width="36" height="14" rx="3" fill="#fff" />
            <circle cx="56" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" /><circle cx="82" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" />
          </svg>
          <div><b><span class="g">Bus</span><span class="o">Connect</span></b><small>Book • Ride • Travel Better</small></div>
        </div>
        <div class="right">
          <button class="bell" aria-label="Notifications">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#14231f" stroke-width="2"><path d="M6 17V11a6 6 0 1112 0v6l2 2H4zM10 21h4" /></svg>
            <em>3</em>
          </button>
          <div class="avatar">{#if photo}<img src={photo} alt="" />{:else}{name[0]}{/if}</div>
        </div>
      </div>
      <div class="hello">
        <h1>Hello, {name} <span>👋</span></h1>
        <p>Where do you want to travel today?</p>
      </div>
      <div class="herobus" aria-hidden="true"><GreenBus /></div>
    </section>

    <section class="search">
      <div class="route">
        <div class="pt"><svg viewBox="0 0 24 24" width="34" height="34" fill="#14804a"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z" /></svg>
          <div><small>From</small><b>{from.city}</b><span>({from.park})</span></div></div>
        <div class="pt"><svg viewBox="0 0 24 24" width="34" height="34" fill="#e53935"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z" /></svg>
          <div><small>To</small><b>{to.city}</b><span>({to.park})</span></div></div>
        <button class="swap" onclick={swap} aria-label="Swap">⇄</button>
      </div>
      <div class="opts">
        <label><svg viewBox="0 0 24 24" width="30" height="30" fill="#14602b"><path d="M5 4h2V2h2v2h6V2h2v2h2a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2zm0 6v10h14V10zm3 2h2v2H8zm4 0h2v2h-2zm4 0h2v2h-2z" /></svg>
          <span>{dateLabel}</span><i>⌄</i><input type="date" bind:value={date} aria-label="Travel date" /></label>
        <label><svg viewBox="0 0 24 24" width="32" height="32" fill="#14602b"><path d="M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM9 13c-3.500 0-7 1.700-7 4v3h14v-3c0-2.300-3.500-4-7-4zm8 0c-.5 0-1 0-1.500.1 1.500 1 2.500 2.300 2.500 3.900v3h4v-3c0-2-2.500-4-5-4z" /></svg>
          <span>{pax} Passenger{pax > 1 ? 's' : ''}</span><i>⌄</i>
          <select bind:value={pax} aria-label="Passengers">{#each [1, 2, 3, 4, 5, 6] as n}<option value={n}>{n}</option>{/each}</select></label>
      </div>
      <a class="go" href="/search"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#fff" stroke-width="2.500"><circle cx="10" cy="10" r="6.500" /><path d="M15 15l6 6" /></svg>Search Buses</a>
    </section>

    <section class="offer">
      <svg viewBox="0 0 64 64" width="74" aria-hidden="true"><rect x="8" y="26" width="48" height="32" rx="4" fill="#f5a524" /><rect x="5" y="18" width="54" height="12" rx="3" fill="#f98f1a" /><rect x="28" y="18" width="8" height="40" fill="#e53935" /><path d="M32 18c-8-12-18-4-8 0zM32 18c8-12 18-4 8 0z" fill="#e53935" /></svg>
      <div><b>Special Offer!</b><p>Get 10% off on Lagos → Enugu trips</p></div>
      <a href="/search">Book Now <span>›</span></a>
    </section>

    <section>
      <div class="head"><h2>Popular Destinations</h2><a href="/search">See all →</a></div>
      <div class="dests">
        {#each dests as [n, p, [a, b]]}
          <a class="d" href="/search">
            <div class="img" style="background: linear-gradient({a} 55%, {b})">
              <svg viewBox="0 0 80 50" width="80" aria-hidden="true"><path d="M8 50V30l10-12 10 12v20zM34 50V22l8-14 8 14v28zM56 50V32l8-10 8 10v18z" fill="rgba(255,255,255,.75)" /></svg>
            </div>
            <b>{n}</b><span>from {p}</span>
          </a>
        {/each}
      </div>
    </section>

    <section>
      <div class="head"><h2>Upcoming Departures</h2><a href="/search">See all →</a></div>
      <div class="dep">
        <div class="pic"><GreenBus /></div>
        <div class="info">
          <p class="op"><svg viewBox="0 0 24 24" width="22" height="22" fill="#14804a"><path d="M12 2l3 2 3.500-.5L19 7l2.500 2.500L20 13l1 3.500L18 18l-1 3.500L13.500 21 12 23l-1.500-2L7 21.500 6 18l-3-1.500L4 13 2.500 9.500 5 7l.5-3.500L9 4zm-1 14l6-6-1.500-1.500L11 13l-2-2-1.500 1.500z" /></svg> ABC Transport</p>
          <p class="r">Lagos <span>→</span> Enugu</p>
          <p class="m">◷ 5:30 PM • Sat, Apr 26</p>
          <p class="m">👥 42 seats left</p>
        </div>
        <div class="buy"><b>₦35,000</b><a href="/booking">Book Seat</a></div>
      </div>
    </section>

    <section class="quick">
      {#each quick as [l, sub, href, d]}
        <a {href}>
          <svg viewBox="0 0 24 24" width="38" height="38" fill="#14602b"><path d={d} /></svg>
          <span>{l}</span>{#if sub}<span>{sub}</span>{/if}
        </a>
      {/each}
    </section>

    <BottomNav active="home" />
  </main>
</div>

<style>
  .stage { min-height: 100vh; display: flex; justify-content: center; background: #e9f3ee; }
  .page { width: 100%; max-width: 430px; background: linear-gradient(#cfe7fa 0, #f4faf7 320px, #fff 100%); display: flex; flex-direction: column; gap: 18px; position: relative; overflow: hidden; }
  .hero { position: relative; min-height: 290px; }
  .status { display: flex; justify-content: space-between; padding: 12px 24px 0; font-weight: 700; font-size: 13px; }
  .bar { display: flex; justify-content: space-between; align-items: center; padding: 6px 16px 0; position: relative; z-index: 2; }
  .brand { display: flex; align-items: center; gap: 4px; } .brand b { font-size: 25px; font-weight: 800; letter-spacing: -.8px; display: block; } .g { color: #14602b; } .o { color: #f5a524; } .brand small { font-weight: 600; font-size: 11px; }
  .right { display: flex; gap: 14px; align-items: center; }
  .bell { position: relative; width: 56px; height: 56px; border-radius: 50%; background: #fff; display: grid; place-items: center; }
  .bell em { position: absolute; top: -2px; right: -2px; background: #e53935; color: #fff; font-style: normal; font-weight: 700; font-size: 12px; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; }
  .avatar { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #7a4a32, #3b2318); color: #fff; font-weight: 800; font-size: 22px; display: grid; place-items: center; overflow: hidden; border: 2px solid #fff; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .hello { position: relative; z-index: 2; padding: 26px 22px 0; } h1 { margin: 0; font-size: 34px; font-weight: 800; color: #0d2a1b; } .hello p { margin: 4px 0 0; font-size: 17px; }
  .herobus { position: absolute; right: -90px; top: 70px; width: 330px; }
  .search { margin: -18px 14px 0; background: #fff; border-radius: 30px; padding: 16px; box-shadow: 0 12px 30px rgba(20,60,40,.14); position: relative; z-index: 3; }
  .route { display: grid; grid-template-columns: 1fr 1fr; position: relative; border-bottom: 1px solid #e6eaf2; padding-bottom: 12px; }
  .pt { display: flex; gap: 10px; align-items: center; padding: 0 6px; } .pt:first-child { border-right: 1px solid #e6eaf2; }
  .pt div { display: flex; flex-direction: column; line-height: 1.25; } .pt small, .pt span { color: #6b7a77; font-size: 14px; } .pt b { font-size: 21px; }
  .swap { position: absolute; right: 0; top: -2px; width: 46px; height: 46px; border-radius: 50%; background: #e3f3ea; color: #14602b; font-size: 22px; font-weight: 700; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; padding: 12px 0; }
  .opts label { position: relative; display: flex; align-items: center; gap: 12px; padding: 0 8px; font-size: 19px; } .opts label:first-child { border-right: 1px solid #e6eaf2; }
  .opts i { margin-left: auto; font-style: normal; font-size: 22px; font-weight: 700; }
  .opts input, .opts select { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; cursor: pointer; }
  .go { display: flex; justify-content: center; align-items: center; gap: 14px; background: #f57c10; color: #fff; font-size: 24px; font-weight: 600; height: 56px; border-radius: 40px; }
  .offer { margin: 0 14px; background: linear-gradient(90deg, #e6f4ea, #f1faf3); border-radius: 22px; padding: 10px 14px; display: flex; align-items: center; gap: 12px; }
  .offer div { flex: 1; } .offer b { font-size: 22px; color: #14602b; } .offer p { margin: 2px 0 0; font-size: 16px; line-height: 1.2; }
  .offer a { background: #f57c10; color: #fff; font-weight: 700; padding: 12px 16px; border-radius: 30px; font-size: 16px; white-space: nowrap; }
  .head { display: flex; justify-content: space-between; align-items: center; padding: 0 16px; } h2 { margin: 0; font-size: 26px; font-weight: 800; color: #0d2a1b; } .head a { color: #14602b; font-weight: 700; font-size: 18px; }
  .dests { display: flex; gap: 10px; overflow-x: auto; padding: 12px 12px 6px; scrollbar-width: none; }
  .d { min-width: 150px; background: #fff; border-radius: 20px; box-shadow: 0 4px 14px rgba(20,60,40,.1); overflow: hidden; text-align: center; padding-bottom: 10px; display: flex; flex-direction: column; font-size: 17px; }
  .d .img { height: 110px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 8px; } .d span { color: #3d4a47; font-size: 16px; }
  .dep { margin: 12px 14px 0; background: #fff; border-radius: 22px; box-shadow: 0 4px 16px rgba(20,60,40,.1); padding: 12px; display: grid; grid-template-columns: 110px 1fr auto; gap: 12px; align-items: center; }
  .pic { background: linear-gradient(#bfe0fb, #e9f5ee); border-radius: 14px; padding: 8px 0; } .pic :global(svg) { width: 118%; margin-left: -9%; }
  .info p { margin: 0 0 6px; } .op { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 17px; } .r { font-size: 20px; font-weight: 700; } .r span { margin: 0 8px; } .m { font-size: 16px; }
  .buy { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; } .buy b { color: #14602b; font-size: 25px; } .buy a { background: #f57c10; color: #fff; font-weight: 700; padding: 12px 18px; border-radius: 30px; font-size: 18px; }
  .quick { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; padding: 0 10px; }
  .quick a { background: #eaf6ee; border: 1px solid #d5eadd; border-radius: 22px; padding: 14px 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; font-size: 15px; font-weight: 500; min-height: 120px; }
</style>
