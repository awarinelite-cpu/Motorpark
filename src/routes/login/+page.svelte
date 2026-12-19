<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  let tab = $state('email');
  let show = $state(false);
</script>

<PhoneFrame>
  <div class="login">
    <h1>Welcome Back!</h1>
    <p class="sub">Sign in to continue</p>

    <div class="tabs">
      <button class:active={tab === 'email'} onclick={() => (tab = 'email')}>Email</button>
      <button class:active={tab === 'phone'} onclick={() => (tab = 'phone')}>Phone</button>
    </div>

    <label class="field">
      <span class="ico">{tab === 'email' ? '✉' : '☎'}</span>
      <input placeholder={tab === 'email' ? 'Email Address' : 'Phone Number'} />
    </label>
    <label class="field">
      <span class="ico">▢</span>
      <input type={show ? 'text' : 'password'} placeholder="Password" />
      <button class="eye" onclick={() => (show = !show)} aria-label="toggle password">◉</button>
    </label>
    <a class="forgot" href="/login">Forgot Password?</a>

    <a class="btn-primary" href="/home">Sign In</a>

    <div class="or"><i></i><span>or continue with</span><i></i></div>
    <div class="social">
      <button aria-label="Google"><b style="color:#ea4335">G</b></button>
      <button aria-label="Apple"><b></b></button>
    </div>

    <p class="signup">Don't have an account? <a href="/login">Sign Up</a></p>
  </div>
</PhoneFrame>

<style>
  .login { padding: 70px 24px 24px; display: flex; flex-direction: column; gap: 14px; }
  h1 { text-align: center; margin: 0; font-size: 26px; color: var(--navy); }
  .sub { text-align: center; margin: 0 0 8px; color: var(--muted); font-size: 13px; }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; background: var(--primary-soft); border-radius: 10px; padding: 3px; }
  .tabs button { background: transparent; padding: 9px; border-radius: 8px; color: var(--muted); font-weight: 600; font-size: 13px; }
  .tabs .active { background: #fff; color: var(--primary); box-shadow: 0 2px 6px rgba(0,0,0,.08); }
  .field { display: flex; align-items: center; gap: 10px; border: 1px solid var(--line); border-radius: 10px; padding: 0 12px; background: #fafbff; }
  .field input { border: 0; background: transparent; outline: 0; padding: 14px 0; flex: 1; font-size: 13px; }
  .ico, .eye { color: var(--muted); background: transparent; }
  .forgot { align-self: flex-end; font-size: 12px; color: var(--primary); margin-top: -4px; }
  .or { display: flex; align-items: center; gap: 10px; color: var(--muted); font-size: 12px; margin-top: 6px; }
  .or i { flex: 1; height: 1px; background: var(--line); }
  .social { display: flex; justify-content: center; gap: 16px; }
  .social button { width: 54px; height: 54px; border-radius: 50%; background: #fff; box-shadow: var(--shadow); font-size: 22px; }
  .signup { text-align: center; font-size: 12px; margin-top: auto; padding-top: 24px; }
  .signup a { color: var(--primary); font-weight: 700; }
</style>
