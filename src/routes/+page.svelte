<script>
  import GreenBus from '$lib/components/GreenBus.svelte';
  const features = [
    ['Choose Your Seat', 'M7 4h5a3 3 0 013 3v5h4v3H8a3 3 0 01-3-3V6a2 2 0 012-2zm1 13h9v2H8z'],
    ['Secure Payments', 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zm-1 13l6-6-1.5-1.5L11 12l-2.5-2.5L7 11z'],
    ['Real-Time Updates', 'M12 3a9 9 0 100 18 9 9 0 000-18zm1 4h-2v6l5 3 1-1.6-4-2.4z'],
    ['24/7 Support', 'M12 2a8 8 0 00-8 8v6a3 3 0 003 3h1v-7H6v-2a6 6 0 0112 0v2h-2v7h3v1h-5v2h5a3 3 0 003-3v-9a8 8 0 00-8-8z']
  ];
</script>

<svelte:head><title>BusConnect</title></svelte:head>

<div class="stage">
  <main class="cover">
    <div class="status"><span>9:41</span><span>▂▄▆ ᯤ ▭</span></div>

    <header class="brand">
      <svg viewBox="0 0 120 90" width="132" aria-hidden="true">
        <path d="M14 62 C4 30 40 6 78 10 C104 14 112 40 100 58" fill="none" stroke="#14602b" stroke-width="5" stroke-linecap="round" />
        <path d="M6 54 C18 42 32 36 52 38 C36 42 26 50 22 66 C14 66 8 62 6 54z" fill="#f5a524" />
        <path d="M18 78 C50 84 90 82 112 74" fill="none" stroke="#f5a524" stroke-width="4" stroke-linecap="round" />
        <rect x="44" y="26" width="48" height="40" rx="9" fill="#14602b" />
        <rect x="50" y="32" width="36" height="14" rx="3" fill="#fff" />
        <rect x="50" y="50" width="36" height="5" rx="2" fill="#fff" opacity=".85" />
        <circle cx="56" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" /><circle cx="82" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" />
      </svg>
      <h1><span class="g">Bus</span><span class="o">Connect</span></h1>
      <p class="tag"><i></i>Book • Ride • Travel Better<i></i></p>
    </header>

    <section class="hero">
      <h2>Your Journey Home,<br /><span>Booked</span> with Ease.</h2>
      <svg viewBox="0 0 250 14" width="190" aria-hidden="true"><path d="M4 9 Q70 0 140 6 T246 5" fill="none" stroke="#f5a524" stroke-width="4" stroke-linecap="round" /></svg>
      <p>Find, book and pay for your bus tickets<br />from Lagos to any destination across Nigeria.</p>
    </section>

    <section class="scene" aria-hidden="true">
      <svg class="sky" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice">
        <g fill="#2f6aa8" opacity=".85">
          <rect x="24" y="70" width="26" height="110" /><rect x="76" y="40" width="26" height="140" fill="#2a5f9b" />
          <rect x="118" y="96" width="22" height="84" /><rect x="150" y="84" width="20" height="96" fill="#3a74b4" />
          <rect x="176" y="110" width="24" height="70" />
        </g>
        <g fill="#c9bfa8"><path d="M318 190 L340 40 L348 40 L360 190z" /><path d="M360 190 L372 40 L382 40 L392 190z" /></g>
        <g stroke="#e9e2cf" stroke-width="1.5" opacity=".9"><path d="M344 44 L250 150M344 44 L290 150M344 44 L310 150M376 44 L400 130" /></g>
        <path d="M0 190 Q60 168 130 182 T400 186 L400 220 L0 220z" fill="#2c8a3e" />
      </svg>
      <div class="road"></div>
      <div class="bus"><GreenBus /></div>
    </section>

    <section class="panel">
      <div class="features">
        {#each features as [label, path]}
          <div class="f">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="#14602b"><path d={path} /></svg>
            <span>{label}</span>
          </div>
        {/each}
      </div>
      <a class="start" href="/login">Get Started <b>›</b></a>
      <a class="signin" href="/login">Sign In</a>
    </section>

    <footer>
      <svg class="wave" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 28 Q90 56 200 34 T400 6 L400 60 L0 60z" fill="#14602b" />
        <path d="M0 22 Q90 48 200 26 T400 0" fill="none" stroke="#f5a524" stroke-width="5" />
      </svg>
      <p>Travel Smart. <br />Go Further!</p>
    </footer>
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  .cover { width: 100%; max-width: var(--app-w); height: 100dvh; min-height: 560px; display: flex; flex-direction: column; position: relative; overflow: hidden;
    background: linear-gradient(#bfe0fb 0%, #e3f2fd 40%, #f3fbf6 70%, #fff 100%); }
  .status { display: flex; justify-content: space-between; padding: 12px 24px 0; font-weight: 700; font-size: 13px; }
  .brand { text-align: center; margin-top: 4px; } .brand svg { width: clamp(80px, 13dvh, 132px); height: auto; }
  h1 { margin: -8px 0 0; font-size: clamp(34px, 5.6dvh, 46px); font-weight: 800; letter-spacing: -1.5px; line-height: 1; }
  .g { color: #14602b; } .o { color: #f5a524; }
  .tag { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 8px 20px 0; font-weight: 600; font-size: 15px; color: #141a2e; }
  .tag i { flex: 1; height: 2px; background: #f5a524; }
  .hero { text-align: center; padding: 18px 20px 0; }
  .hero h2 { margin: 0; font-size: clamp(22px, 3.4dvh, 28px); line-height: 1.15; color: #14602b; font-weight: 800; }
  .hero h2 span { color: #f5a524; }
  .hero p { margin: 8px 0 0; font-size: 13.5px; line-height: 1.4; color: #141a2e; }
  .scene { position: relative; flex: 1 1 0; min-height: 120px; margin-top: 4px; overflow: hidden; }
  .sky { position: absolute; inset: 0; width: 100%; height: 100%; }
  .road { position: absolute; left: 0; right: 0; bottom: 0; height: 52px; background: linear-gradient(#5b6272, #3f4452); }
  .road::before { content: ''; position: absolute; left: 0; right: 0; top: 24px; border-top: 3px dashed rgba(255,255,255,.7); }
  .bus { position: absolute; left: 0; right: 0; bottom: 6px; top: 8px; display: flex; align-items: flex-end; justify-content: center; }
  .bus :global(svg) { width: auto; height: auto; max-width: 96%; max-height: 100%; }
  .panel { margin-top: -22px; background: linear-gradient(#fff, #f4fbf7); border-radius: 36px 36px 0 0; padding: clamp(10px, 2dvh, 18px) 18px 12px; position: relative; z-index: 2; }
  .features { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .f { background: #eaf6ee; border-radius: 16px; padding: clamp(8px, 1.4dvh, 12px) 4px; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; font-size: 11.5px; font-weight: 700; color: #141a2e; }
  .start { margin-top: clamp(10px, 2dvh, 18px); display: flex; justify-content: center; align-items: center; gap: 70px; background: #f57c10; color: #fff; font-size: 20px; font-weight: 700; padding: clamp(11px, 1.8dvh, 15px); border-radius: 40px; box-shadow: 0 8px 18px rgba(245,124,16,.35); }
  .start b { font-size: 26px; position: absolute; right: 44px; }
  .signin { margin-top: clamp(8px, 1.4dvh, 12px); display: block; text-align: center; border: 2px solid #14602b; color: #14602b; font-weight: 700; font-size: 18px; padding: clamp(10px, 1.6dvh, 13px); border-radius: 40px; background: #fff; }
  footer { position: relative; background: #14602b; color: #fff; text-align: center; margin-top: auto; padding: 4px 0 12px; flex: none; }
  .wave { position: absolute; left: 0; right: 0; top: -40px; width: 100%; height: 44px; }
  footer p { position: relative; margin: 10px 0 0; font-style: italic; font-weight: 700; font-size: 18px; line-height: 1.15; }
  @media (max-height: 760px) { .hero p { display: none; } .tag { margin-top: 4px; font-size: 13px; } footer p br { display: none; } footer p { font-size: 16px; margin-top: 6px; } .scene { min-height: 90px; } }
  @media (max-width: 340px) { .f { font-size: 10px; } }
</style>
