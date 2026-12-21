<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { draft } from '$lib/draft';
  import { user } from '$lib/session';
  import { auth } from '$lib/firebase';

  let phone = $state('');
  let busy = $state(false);
  let error = $state('');
  let seatGone = $state(false);

  onMount(() => { if (!$draft) goto('/home'); });
  $effect(() => { if ($user === null && $draft) goto('/login'); });
  $effect(() => { if ($user && !phone) phone = ''; });

  let total = $derived($draft ? $draft.fare * $draft.seats.length : 0);

  async function pay() {
    error = ''; seatGone = false; busy = true;
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch('/api/pay/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ driverId: $draft.driverId, date: $draft.date, seats: $draft.seats, phone: phone.trim() })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { error = data.error ?? 'Could not start the payment.'; seatGone = res.status === 409; busy = false; return; }
      window.location.href = data.authorization_url; // Paystack checkout
    } catch {
      error = 'Network problem. Check your connection and try again.';
      busy = false;
    }
  }
</script>

<AppPage title="Pay to Reserve" back="/booking">
  {#if $draft}
    <div class="sum">
      <div class="row"><span>Route</span><b>Lagos → {destName($draft.destination)}</b></div>
      <div class="row"><span>Driver</span><b>{$draft.driverName}</b></div>
      <div class="row"><span>Date</span><b>{$draft.date}</b></div>
      <div class="row"><span>Seat{$draft.seats.length > 1 ? 's' : ''}</span><b>{$draft.seats.join(', ')}</b></div>
      <div class="row"><span>{naira($draft.fare)} × {$draft.seats.length}</span><b></b></div>
      <div class="row tot"><span>Total to pay</span><b>{naira(total)}</b></div>
    </div>

    <label class="ph">Your phone number (so the driver can reach you)
      <input bind:value={phone} type="tel" required placeholder="e.g. 0803 000 0000" autocomplete="tel" /></label>

    <div class="how">
      <b>🔒 Secure online payment</b>
      <p>Pay with card, bank transfer or USSD on the Paystack checkout. Your seats are reserved <b>only after payment succeeds</b>. They are held for 15 minutes while you pay.</p>
    </div>

    {#if error}<p class="err">{error}</p>{/if}
    {#if seatGone}<a class="again" href="/booking?driver={$draft.driverId}&date={$draft.date}&pax={$draft.seats.length}">Choose seats again</a>{/if}
    <button class="pay" disabled={busy || !$user || phone.trim().replace(/\D/g, '').length < 7} onclick={pay}>
      {busy ? 'Opening checkout…' : `Pay ${naira(total)}`}
    </button>
  {/if}
</AppPage>

<style>
  .sum { background: #fff; border-radius: 20px; padding: 6px 16px; box-shadow: 0 4px 14px rgba(20,60,40,.08); }
  .row { display: flex; justify-content: space-between; padding: 11px 0; border-bottom: 1px solid #edf1ef; } .row:last-child { border: 0; } .row span { color: #6b7a77; }
  .tot b { font-size: 22px; color: #14602b; }
  .ph { display: flex; flex-direction: column; gap: 6px; font-weight: 600; font-size: 13px; color: #6b7a77; } .ph input { border: 2px solid #e1e8e4; border-radius: 14px; padding: 13px; font-size: 16px; background: #fff; color: #14231f; }
  .how { background: #eaf6ee; border-radius: 18px; padding: 14px 16px; color: #14602b; } .how p { margin: 6px 0 0; color: #3d4a47; font-size: 14px; line-height: 1.4; }
  .err { color: #c0392b; font-weight: 600; margin: 0; } .again { background: #fff; border: 2px solid #14602b; color: #14602b; text-align: center; font-weight: 700; padding: 12px; border-radius: 30px; }
  .pay { margin-top: auto; background: #f57c10; color: #fff; font-size: 20px; font-weight: 700; height: 58px; border-radius: 40px; box-shadow: 0 8px 18px rgba(245,124,16,.3); } .pay:disabled { opacity: .55; }
</style>
