<script>
  import { goto } from '$app/navigation';
  import { signUpWithEmail, loginWithGoogle, signupError, friendlyError } from '$lib/auth';

  let name = $state('');
  let phone = $state('');
  let email = $state('');
  let password = $state('');
  let confirm = $state('');
  let show = $state(false);
  let busy = $state(false);
  let error = $state('');

  async function submit(e) {
    e.preventDefault(); error = '';
    if (password !== confirm) { error = 'Passwords do not match.'; return; }
    busy = true;
    try { goto(await signUpWithEmail({ name: name.trim(), phone: phone.trim(), email: email.trim(), password })); }
    catch (err) { error = signupError(err); }
    busy = false;
  }
  async function google() {
    error = ''; busy = true;
    try { goto(await loginWithGoogle()); } catch (err) { error = friendlyError(err); }
    busy = false;
  }
</script>

<svelte:head><title>Create Account • BusConnect</title></svelte:head>

<div class="stage">
  <main class="page">
    <section class="top">
      <a class="back" href="/login" aria-label="Back to login"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#14602b" stroke-width="2.800"><path d="M15 5l-7 7 7 7" /></svg></a>
      <svg viewBox="0 0 120 90" width="78" aria-hidden="true">
        <path d="M14 62 C4 30 40 6 78 10 C104 14 112 40 100 58" fill="none" stroke="#14602b" stroke-width="5" stroke-linecap="round" />
        <path d="M6 54 C18 42 32 36 52 38 C36 42 26 50 22 66 C14 66 8 62 6 54z" fill="#f5a524" />
        <rect x="44" y="26" width="48" height="40" rx="9" fill="#14602b" /><rect x="50" y="32" width="36" height="14" rx="3" fill="#fff" />
        <circle cx="56" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" /><circle cx="82" cy="70" r="7" fill="#14602b" stroke="#fff" stroke-width="2" />
      </svg>
      <div class="word"><span class="g">Bus</span><span class="o">Connect</span></div>
      <h1>Create Account</h1>
      <p>Join us and book your trip from Lagos to Uzebba or Sabo Gida Ora.</p>
    </section>

    <form class="card" onsubmit={submit}>
      <label class="field"><svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.500-9 6v2h18v-2c0-3.500-4-6-9-6z" /></svg>
        <input bind:value={name} required minlength="2" placeholder="Full Name" autocomplete="name" /></label>
      <label class="field"><svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M6.600 10.800a15 15 0 006.600 6.600l2.200-2.200a1 1 0 011-.25 11 11 0 003.500.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.500a1 1 0 011 1 11 11 0 00.56 3.500 1 1 0 01-.25 1z" /></svg>
        <input bind:value={phone} required type="tel" minlength="7" placeholder="Phone Number" autocomplete="tel" /></label>
      <label class="field"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#14602b" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></svg>
        <input bind:value={email} required type="email" placeholder="Email Address" autocomplete="email" /></label>
      <label class="field"><svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M17 9V7a5 5 0 00-10 0v2H5v12h14V9zm-8-2a3 3 0 016 0v2H9z" /></svg>
        <input bind:value={password} required minlength="6" type={show ? 'text' : 'password'} placeholder="Password (min. 6 characters)" autocomplete="new-password" />
        <button type="button" class="eye" onclick={() => (show = !show)} aria-label="Show or hide password">{show ? '🙈' : '👁'}</button></label>
      <label class="field"><svg viewBox="0 0 24 24" width="22" height="22" fill="#14602b"><path d="M17 9V7a5 5 0 00-10 0v2H5v12h14V9zm-8-2a3 3 0 016 0v2H9z" /></svg>
        <input bind:value={confirm} required type={show ? 'text' : 'password'} placeholder="Confirm Password" autocomplete="new-password" /></label>

      {#if error}<p class="err" role="alert">{error}</p>{/if}
      <button class="go" disabled={busy}>{busy ? 'Please wait…' : 'Create Account'} <b>→</b></button>

      <div class="or"><i></i><span>or sign up with</span><i></i></div>
      <button type="button" class="google" onclick={google} disabled={busy}>
        <svg viewBox="0 0 24 24" width="24" height="24"><path fill="#4285f4" d="M21.600 12.200c0-.7-.1-1.400-.2-2H12v3.800h5.400a4.600 4.600 0 01-2 3v2.500h3.300c1.900-1.800 2.900-4.400 2.900-7.300z" /><path fill="#34a853" d="M12 22c2.700 0 5-.9 6.700-2.400l-3.300-2.500c-.9.600-2 1-3.400 1-2.600 0-4.800-1.800-5.600-4.100H3v2.600A10 10 0 0012 22z" /><path fill="#fbbc05" d="M6.400 14c-.2-.6-.3-1.300-.3-2s.1-1.400.3-2V7.400H3a10 10 0 000 9z" /><path fill="#ea4335" d="M12 5.900c1.500 0 2.800.5 3.800 1.500l2.900-2.900A10 10 0 003 7.400L6.400 10c.8-2.300 3-4.100 5.600-4.100z" /></svg>
        Google</button>
      <p class="signin">Already have an account? <a href="/login">Login</a></p>
    </form>
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  .page { width: 100%; max-width: var(--app-w); min-height: 100dvh; background: linear-gradient(#bfe0fb 0, #eaf6ff 240px, #f3fbf6 100%); display: flex; flex-direction: column; }
  .top { position: relative; text-align: center; padding: max(16px, env(safe-area-inset-top)) 22px 40px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .back { position: absolute; left: 14px; top: max(14px, env(safe-area-inset-top)); width: 42px; height: 42px; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 2px 8px rgba(20,60,40,.12); }
  .word { font-size: 28px; font-weight: 800; letter-spacing: -1px; } .g { color: #14602b; } .o { color: #f5a524; }
  h1 { margin: 10px 0 0; font-size: 30px; color: #14602b; font-weight: 800; }
  .top p { margin: 4px 0 0; font-size: 14px; color: #3d4a47; max-width: 300px; }
  .card { margin: -22px 12px 24px; background: #fff; border-radius: 30px; padding: 18px; box-shadow: 0 10px 30px rgba(20,96,43,.14); display: flex; flex-direction: column; gap: 12px; }
  .field { display: flex; align-items: center; gap: 14px; background: #f4f6fa; border: 2px solid #e6eaf2; border-radius: 20px; padding: 0 16px; height: 54px; }
  .field:focus-within { border-color: #14602b; background: #fff; }
  .field input { flex: 1; min-width: 0; border: 0; background: transparent; outline: 0; font-size: 16px; color: #14231f; }
  .eye { background: transparent; font-size: 18px; }
  .err { margin: 0; color: #c0392b; font-size: 13px; font-weight: 600; }
  .go { background: #f57c10; color: #fff; font-size: 21px; font-weight: 700; height: 56px; border-radius: 40px; display: flex; justify-content: center; align-items: center; gap: 12px; box-shadow: 0 8px 18px rgba(245,124,16,.3); }
  .go:disabled, .google:disabled { opacity: .65; } .go b { font-weight: 500; }
  .or { display: flex; align-items: center; gap: 12px; font-size: 14px; color: #3d4a47; } .or i { flex: 1; height: 1px; background: #d6dce8; }
  .google { display: flex; justify-content: center; align-items: center; gap: 10px; background: #f4f6fa; border: 2px solid #e6eaf2; border-radius: 30px; height: 50px; font-size: 16px; font-weight: 600; color: #141a2e; }
  .signin { margin: 2px 0 0; text-align: center; font-size: 15px; } .signin a { color: #14602b; font-weight: 700; border-bottom: 2px solid #14602b; }
</style>
