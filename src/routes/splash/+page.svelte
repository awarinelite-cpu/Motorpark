<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import Bus from '$lib/components/Bus.svelte';
</script>

<PhoneFrame dark>
  <div class="splash">
    <div class="brand">
      <div class="logo">
        <svg viewBox="0 0 48 48" width="58" height="58" fill="none" stroke="#fff" stroke-width="3">
          <rect x="9" y="8" width="30" height="28" rx="6" /><path d="M9 24h30M15 36v4M33 36v4" />
          <circle cx="17" cy="30" r="1.5" fill="#fff" /><circle cx="31" cy="30" r="1.5" fill="#fff" />
        </svg>
      </div>
      <h1>BusGo</h1>
      <p>Travel Smart. Travel Together.</p>
    </div>
    <div class="road"><Bus width={300} color="#3f63d9" /></div>
    <div class="actions">
      <a class="start" href="/login">Get Started</a>
      <a class="signin" href="/login">Sign In</a>
    </div>
  </div>
</PhoneFrame>

<style>
  .splash { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    background: radial-gradient(circle at 50% 30%, #3b4aa8, #1b2550 70%); padding: 40px 24px 28px; text-align: center; color: #fff; }
  .logo { margin-top: 20px; }
  h1 { font-size: 40px; margin: 6px 0 4px; letter-spacing: .5px; }
  p { margin: 0; font-size: 13px; opacity: .85; }
  .road { width: 100%; padding: 22px 0; background: linear-gradient(transparent, rgba(0,0,0,.25)); display: flex; justify-content: center; }
  .actions { width: 100%; display: flex; flex-direction: column; gap: 16px; align-items: center; }
  .start { background: #fff; color: var(--navy); width: 100%; padding: 14px; border-radius: 30px; font-weight: 700; }
  .signin { font-size: 15px; opacity: .9; }
</style>
