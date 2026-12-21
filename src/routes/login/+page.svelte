<script>
  import { goto } from '$app/navigation';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import { loginWithEmail, loginWithGoogle, friendlyError, resetPassword } from '$lib/auth';

  let tab = $state('phone');
  let identifier = $state('');
  let password = $state('');
  let show = $state(false);
  let remember = $state(true);
  let busy = $state(false);
  let error = $state('');

  async function login(e) {
    e.preventDefault();
    error = '';
    if (tab === 'phone') {
      error = 'Phone login needs OTP set up. Use Login with Email for now.';
      return;
    }
    if (!identifier || !password) { error = 'Enter your email and password.'; return; }
    busy = true;
    try { goto(await loginWithEmail(identifier.trim(), password, remember)); }
    catch (err) { error = friendlyError(err); }
    busy = false;
  }
  async function google() {
    error = ''; busy = true;
    try { goto(await loginWithGoogle()); } catch (err) { error = friendlyError(err); }
    busy = false;
  }
  async function forgot(e) {
    e.preventDefault(); error = '';
    if (tab !== 'email' || !identifier.includes('@')) { error = 'Enter your email address under Login with Email, then tap Forgot Password.'; return; }
    try { await resetPassword(identifier.trim()); error = 'Password reset email sent. Check your inbox.'; } catch { error = 'Could not send the reset email. Check the address.'; }
  }
  const soon = (n) => (error = `${n} sign-in is coming soon.`);
</script>

<svelte:head><title>Login • BusConnect</title></svelte:head>

<div class="stage">
  <main class="page">

    <section class="top">
      <div class="left">
        <svg viewBox="0 0 120 90" width="96" aria-hidden="true">
          <path d="M14 62 C4 30 40 6 78 10 C104 14 112 40 100 58" fill="none" stroke="#14602b" stroke-width="5" stroke-linecap="round" />
          <path d="M6 54 C18 42 32 36 52 38 C36 42 26 50 22 66 C14 66 8 62 6 54z" fill="#f5a524" />
          <rect x="44" y="26" width="48" height="40" rx="9" fill="#14602b" /><rect x="50" y="32" width="36" height="14" rx="3" fill="#fff" />
          <circle cx="56" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" /><circle cx="82" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" />
        </svg>
        <div class="word"><span class="g">Bus</span><span class="o">Connect</span></div>
        <small>Book • Ride • Travel Better</small>
        <h1>Welcome<br />Back!</h1>
        <p>Login to continue your<br />journey with us.</p>
        <svg viewBox="0 0 150 10" width="120" aria-hidden="true"><path d="M3 7 Q50 0 100 4 T147 3" fill="none" stroke="#f5a524" stroke-width="3.5" stroke-linecap="round" /></svg>
      </div>
      <div class="art" aria-hidden="true">
        <div class="bus"><GreenBus /></div>
        <svg class="woman" viewBox="0 0 160 220">
          <path d="M20 220 Q22 150 80 140 Q140 150 146 220z" fill="#14804a" />
          <ellipse cx="82" cy="78" rx="34" ry="42" fill="#7a4a32" />
          <path d="M46 70 Q48 24 90 26 Q126 30 120 76 Q110 44 82 46 Q58 48 46 70z" fill="#1a1210" />
          <path d="M66 96 Q82 108 98 96" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" />
          <rect x="92" y="128" width="26" height="46" rx="5" fill="#14171f" transform="rotate(18 105 150)" />
        </svg>
      </div>
    </section>

    <form class="card" onsubmit={login}>
      <div class="tabs">
        <button type="button" class:on={tab === 'phone'} onclick={() => { tab = 'phone'; error = ''; }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11 11 0 00.56 3.5 1 1 0 01-.25 1z" /></svg>
          Login with Phone
        </button>
        <button type="button" class:on={tab === 'email'} onclick={() => { tab = 'email'; error = ''; }}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></svg>
          Login with Email
        </button>
      </div>

      <label class="field">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11 11 0 00.56 3.5 1 1 0 01-.25 1z" /></svg>
        <input bind:value={identifier} type={tab === 'phone' ? 'tel' : 'email'} placeholder={tab === 'phone' ? 'Phone Number' : 'Email Address'} autocomplete={tab === 'phone' ? 'tel' : 'email'} />
      </label>
      <label class="field">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M17 9V7a5 5 0 00-10 0v2H5v12h14V9zm-8-2a3 3 0 016 0v2H9z" /></svg>
        <input bind:value={password} type={show ? 'text' : 'password'} placeholder="Password" autocomplete="current-password" />
        <button type="button" class="eye" onclick={() => (show = !show)} aria-label="Show or hide password">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#14231f" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{#if !show}<path d="M3 3l18 18" />{/if}</svg>
        </button>
      </label>

      <div class="opts">
        <label class="rem"><input type="checkbox" bind:checked={remember} /><span class="box">✓</span> Remember Me</label>
        <a href="/login" class="forgot" onclick={forgot}>Forgot Password?</a>
      </div>

      {#if error}<p class="err" role="alert">{error}</p>{/if}

      <button class="login" disabled={busy}>{busy ? 'Please wait…' : 'Login'} <b>→</b></button>

      <div class="or"><i></i><span>or login with</span><i></i></div>
      <div class="social">
        <button type="button" onclick={google}><svg viewBox="0 0 24 24" width="26" height="26"><path fill="#4285f4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 01-2 3v2.5h3.3c1.9-1.8 2.9-4.400 2.9-7.300z" /><path fill="#34a853" d="M12 22c2.700 0 5-.9 6.700-2.400l-3.300-2.500c-.9.600-2 1-3.400 1-2.600 0-4.800-1.800-5.600-4.100H3v2.600A10 10 0 0012 22z" /><path fill="#fbbc05" d="M6.400 14c-.2-.6-.3-1.300-.3-2s.1-1.400.3-2V7.400H3a10 10 0 000 9z" /><path fill="#ea4335" d="M12 5.900c1.500 0 2.800.5 3.800 1.500l2.900-2.900A10 10 0 003 7.400L6.400 10c.8-2.300 3-4.100 5.600-4.100z" /></svg>Google</button>
        <button type="button" onclick={() => soon('Apple')}><svg viewBox="0 0 24 24" width="26" height="26"><path d="M16.400 12.600c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8C6.900 7.500 5.500 8.400 4.700 9.800c-1.700 2.900-.4 7.200 1.200 9.600.8 1.200 1.700 2.500 2.900 2.400 1.200 0 1.600-.8 3-.8s1.800.8 3 .7c1.300 0 2.100-1.200 2.800-2.300.9-1.300 1.300-2.600 1.300-2.700-.1 0-2.500-1-2.500-4.100zM14.200 5.700c.6-.8 1.100-1.900 1-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.100-.5 2.700-1.300z" /></svg>Apple</button>
        <button type="button" onclick={() => soon('WhatsApp')}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#25d366" stroke-width="2"><path d="M3 21l1.600-4.600A9 9 0 1112 21a9 9 0 01-4.400-1.200z" /><path d="M9 8c0 4 3 7 7 7l1-2-2-1-1 1c-1-.4-2-1.400-2.400-2.400l1-1-1-2z" fill="#25d366" stroke="none" /></svg>WhatsApp</button>
      </div>

      <p class="signup">Don't have an account? <a href="/signup">Sign Up</a></p>
    </form>

    <section class="safe">
      <div><svg viewBox="0 0 24 24" width="46" height="46" fill="#14602b"><path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5zm-1 13l6-6-1.500-1.500L11 12l-2.500-2.500L7 11z" /></svg>
        <p><b>Your journey is safe with us.</b><small>Secure, reliable and trusted.</small></p></div>
      <i></i>
      <div><svg viewBox="0 0 24 24" width="40" height="40" fill="#14602b"><path d="M12 2a8 8 0 00-8 8v6a3 3 0 003 3h1v-7H6v-2a6 6 0 0112 0v2h-2v7h3v1h-5v2h5a3 3 0 003-3v-9a8 8 0 00-8-8z" /></svg>
        <p><small>Need Help?</small><b class="gr">Contact Support</b></p></div>
    </section>

    <footer>
      <svg class="wave" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 Q90 58 200 36 T400 8 L400 60 L0 60z" fill="#14602b" /><path d="M0 24 Q90 50 200 28 T400 2" fill="none" stroke="#f5a524" stroke-width="5" /></svg>
      <p>Travel Smart. <br />Go Further!</p>
    </footer>
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  .page { width: 100%; max-width: var(--app-w); min-height: 100dvh; display: flex; flex-direction: column; background: linear-gradient(#bfe0fb 0, #eaf6ff 260px, #f3fbf6 100%); position: relative; overflow: hidden; }
  .top { position: relative; display: flex; padding: max(14px, env(safe-area-inset-top)) 18px 38px; min-height: clamp(190px, 29dvh, 340px); }
  .left { position: relative; z-index: 2; width: 58%; display: flex; flex-direction: column; align-items: flex-start; }
  .word { font-size: 31px; font-weight: 800; letter-spacing: -1px; margin-top: -8px; } .g { color: #14602b; } .o { color: #f5a524; }
  .left small { font-weight: 700; font-size: 12px; color: #141a2e; }
  h1 { margin: clamp(8px, 2.6dvh, 26px) 0 6px; font-size: clamp(32px, 5.2dvh, 44px); line-height: .95; color: #14602b; font-weight: 800; letter-spacing: -1px; }
  .left p { margin: 0 0 4px; font-size: 15px; line-height: 1.25; font-weight: 500; color: #141a2e; }
  .art { position: absolute; right: 0; top: 44px; width: 46%; height: calc(100% - 30px); overflow: hidden; }
  .bus { position: absolute; left: -10%; top: 6%; width: 120%; }
  .woman { position: absolute; right: -4px; bottom: 0; height: 78%; width: auto; }
  .card { position: relative; z-index: 4; margin: -34px 12px 0; background: #fff; border-radius: 34px; padding: clamp(12px, 2dvh, 18px); box-shadow: 0 10px 30px rgba(20,96,43,.14); display: flex; flex-direction: column; gap: clamp(8px, 1.6dvh, 14px); }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #f1f4f8; border-radius: 30px; }
  .tabs button { display: flex; align-items: center; justify-content: center; gap: 8px; padding: clamp(10px, 1.6dvh, 14px) 6px; border-radius: 30px; background: transparent; font-weight: 700; font-size: 14px; color: #141a2e; }
  .tabs .on { background: #14602b; color: #fff; }
  .field { display: flex; align-items: center; gap: 18px; background: #f4f6fa; border: 2px solid #e6eaf2; border-radius: 22px; padding: 0 18px; height: clamp(46px, 6.4dvh, 56px); }
  .field input { flex: 1; min-width: 0; border: 0; background: transparent; outline: 0; font-size: 17px; }
  .eye { background: transparent; display: flex; }
  .opts { display: flex; justify-content: space-between; align-items: center; }
  .rem { display: flex; align-items: center; gap: 10px; font-weight: 500; font-size: 17px; cursor: pointer; }
  .rem input { display: none; } .rem .box { width: 26px; height: 26px; border-radius: 6px; background: #fff; border: 2px solid #c9d1de; color: transparent; display: grid; place-items: center; font-size: 17px; font-weight: 800; }
  .rem input:checked + .box { background: #14602b; border-color: #14602b; color: #fff; }
  .forgot { color: #14804a; font-weight: 700; font-size: 17px; }
  .err { margin: 0; color: #c0392b; font-size: 13px; font-weight: 600; }
  .login { background: #f57c10; color: #fff; font-size: 22px; font-weight: 700; height: clamp(46px, 6.4dvh, 58px); border-radius: 40px; display: flex; justify-content: center; align-items: center; gap: 14px; box-shadow: 0 8px 18px rgba(245,124,16,.3); }
  .login:disabled { opacity: .7; } .login b { font-weight: 500; }
  .or { display: flex; align-items: center; gap: 14px; font-size: 17px; } .or i { flex: 1; height: 1px; background: #d6dce8; }
  .social { display: grid; grid-template-columns: 1.1fr 1fr 1.2fr; gap: 10px; }
  .social button { display: flex; align-items: center; justify-content: center; gap: 8px; background: #f4f6fa; border: 2px solid #e6eaf2; border-radius: 30px; height: clamp(44px, 6dvh, 54px); font-size: 15px; font-weight: 600; color: #141a2e; }
  .signup { margin: 2px 0 0; text-align: center; font-size: 17px; } .signup a { color: #14602b; font-weight: 700; border-bottom: 2px solid #14602b; }
  .safe { margin: 14px 14px 0; background: #e6f4ea; border-radius: 22px; padding: 14px; display: grid; grid-template-columns: 1.25fr auto 1fr; gap: 10px; align-items: center; }
  .safe > div { display: flex; align-items: center; gap: 10px; } .safe i { width: 1px; height: 46px; background: #b9d6c2; }
  .safe p { margin: 0; display: flex; flex-direction: column; font-size: 13px; line-height: 1.25; } .safe small { font-size: 12px; } .gr { color: #14602b; }
  footer { position: relative; background: #14602b; color: #fff; text-align: center; margin-top: auto; padding: 4px 0 20px; }
  .wave { position: absolute; left: 0; right: 0; top: -40px; width: 100%; height: 44px; }
  footer p { position: relative; margin: 14px 0 0; font-style: italic; font-weight: 700; font-size: 20px; line-height: 1.15; transform: rotate(-4deg); }
  footer { margin-top: 24px; }
  @media (max-height: 899px) { .safe { display: none; } footer { margin-top: 18px; } footer p { font-size: 17px; margin-top: 8px; } footer p br { display: none; } }
  @media (max-height: 720px) { footer { display: none; } .left p, .left > svg:last-child { display: none; } .top { min-height: 150px; padding-bottom: 30px; } .word { font-size: 26px; } h1 { font-size: 30px; margin-top: 4px; } .card { margin-top: -26px; } .social button { height: 42px; } .signup { font-size: 14px; } }
  @media (max-width: 380px) { .social button { font-size: 13px; gap: 4px; } .tabs button { font-size: 12px; } }
</style>
