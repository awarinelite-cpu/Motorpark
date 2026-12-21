<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { auth } from '$lib/firebase';
  import { user } from '$lib/session';
  import { draft, lastBooking } from '$lib/draft';

  const reference = $page.url.searchParams.get('reference') ?? $page.url.searchParams.get('trxref') ?? '';
  let state = $state('checking'); // checking | failed | refund | error
  let message = $state('');
  let started = false;

  async function check(attempt = 0) {
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch('/api/pay/verify', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ reference }) });
      const data = await res.json().catch(() => ({}));
      if (data.status === 'paid') { lastBooking.set(data.booking); draft.set(null); goto('/confirmation', { replaceState: true }); return; }
      if (data.status === 'refund_due') { state = 'refund'; return; }
      if (data.status === 'pending' && attempt < 6) { setTimeout(() => check(attempt + 1), 3000); return; }
      if (data.status === 'failed' || data.status === 'pending') { state = 'failed'; return; }
      state = 'error'; message = data.message ?? '';
    } catch { state = 'error'; }
  }
  $effect(() => {
    if ($user === null) goto('/login');
    if ($user && !started && reference) { started = true; check(); }
  });
  $effect(() => { if (!reference) state = 'failed'; });
</script>

<AppPage title="Payment" back="/home">
  <div class="box">
    {#if state === 'checking'}
      <div class="spin" aria-hidden="true"></div>
      <h2>Confirming your payment…</h2>
      <p>Please wait, don't close this page.</p>
    {:else if state === 'refund'}
      <div class="ico warn">!</div>
      <h2>Payment received, but your seats were taken</h2>
      <p>Your payment took longer than the 15-minute hold and another passenger booked those seats. Your money will be refunded. Please contact support with reference <b>#{reference}</b>.</p>
      <a class="btn" href="/support">Contact Support</a>
    {:else if state === 'failed'}
      <div class="ico bad">✕</div>
      <h2>Payment not completed</h2>
      <p>You have not been charged and no seat was reserved. Your seats are released after 15 minutes.</p>
      {#if $draft}<a class="btn" href="/payment">Try Again</a>{/if}
      <a class="link" href="/home">Back to Home</a>
    {:else}
      <div class="ico warn">!</div>
      <h2>We couldn't confirm your payment</h2>
      <p>If money left your account, don't pay again. Open My Bookings in a minute to see your ticket, or contact support with reference <b>#{reference}</b>.</p>
      {#if message}<p class="small">{message}</p>{/if}
      <button class="btn" onclick={() => { state = 'checking'; check(); }}>Check again</button>
      <a class="link" href="/my-bookings">My Bookings</a>
    {/if}
  </div>
</AppPage>

<style>
  .box { margin: auto 0; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding: 10px 6px; }
  h2 { margin: 6px 0 0; font-size: 22px; color: #0d2a1b; } p { margin: 0; color: #3d4a47; max-width: 320px; line-height: 1.4; } .small { font-size: 12px; color: #8a928f; }
  .spin { width: 64px; height: 64px; border-radius: 50%; border: 6px solid #cfe9d6; border-top-color: #14602b; animation: r 1s linear infinite; } @keyframes r { to { transform: rotate(360deg); } }
  .ico { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; font-size: 40px; font-weight: 800; color: #fff; } .ico.warn { background: #f5a524; } .ico.bad { background: #c0392b; }
  .btn { background: #f57c10; color: #fff; font-weight: 700; font-size: 18px; padding: 14px 34px; border-radius: 40px; margin-top: 8px; } .link { color: #14602b; font-weight: 700; }
</style>
