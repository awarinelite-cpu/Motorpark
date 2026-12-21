<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { draft, lastBooking } from '$lib/draft';
  import { user } from '$lib/session';
  import { createBooking } from '$lib/bookings';

  let method = $state('park');
  let phone = $state('');
  let busy = $state(false);
  let error = $state('');
  const methods = [
    ['park', 'Pay at Park', 'Reserve now, pay the driver before departure', true],
    ['card', 'Card (Paystack)', 'Online card payment', false],
    ['transfer', 'Bank Transfer', 'Pay by transfer', false]
  ];

  onMount(() => { if (!$draft) goto('/home'); });
  $effect(() => { if ($user === null && $draft) goto('/login'); });

  let total = $derived($draft ? $draft.fare * $draft.seats.length : 0);

  async function confirm() {
    error = ''; busy = true;
    try {
      const b = await createBooking($draft, $user, method, phone.trim());
      lastBooking.set(b);
      draft.set(null);
      goto('/confirmation');
    } catch {
      error = 'One of your seats was just taken, or the booking could not be saved. Please pick your seats again.';
    }
    busy = false;
  }
</script>

<AppPage title="Payment" back="/booking">
  {#if $draft}
    <div class="sum">
      <div class="row"><span>Route</span><b>Lagos → {destName($draft.destination)}</b></div>
      <div class="row"><span>Driver</span><b>{$draft.driverName}</b></div>
      <div class="row"><span>Date</span><b>{$draft.date}</b></div>
      <div class="row"><span>Seats</span><b>{$draft.seats.join(', ')}</b></div>
      <div class="row tot"><span>Total</span><b>{naira(total)}</b></div>
    </div>

    <label class="ph">Your phone number (so the driver can reach you)<input bind:value={phone} type="tel" required placeholder="e.g. 0803 000 0000" autocomplete="tel" /></label>

    <h2>Payment Method</h2>
    {#each methods as [id, label, sub, ok]}
      <button class="opt" class:on={method === id} class:off={!ok} disabled={!ok} onclick={() => (method = id)}>
        <span class="radio" class:checked={method === id}></span>
        <span class="t"><b>{label}</b><small>{ok ? sub : 'Coming soon'}</small></span>
      </button>
    {/each}

    <p class="secure">🔒 Secure &amp; Encrypted</p>
    {#if error}<p class="err">{error}</p>{/if}
    <button class="pay" disabled={busy || !$user || phone.trim().length < 7} onclick={confirm}>{busy ? 'Booking…' : `Confirm Booking • ${naira(total)}`}</button>
  {/if}
</AppPage>

<style>
  .sum { background: #fff; border-radius: 20px; padding: 6px 16px; box-shadow: 0 4px 14px rgba(20,60,40,.08); }
  .row { display: flex; justify-content: space-between; padding: 11px 0; border-bottom: 1px solid #edf1ef; } .row:last-child { border: 0; } .row span { color: #6b7a77; }
  .tot b { font-size: 22px; color: #14602b; }
  .ph { display: flex; flex-direction: column; gap: 6px; font-weight: 600; font-size: 13px; color: #6b7a77; } .ph input { border: 2px solid #e1e8e4; border-radius: 14px; padding: 13px; font-size: 16px; background: #fff; color: #14231f; }
  h2 { margin: 6px 2px 0; font-size: 20px; color: #0d2a1b; }
  .opt { display: flex; align-items: center; gap: 14px; background: #fff; border: 2px solid #e1e8e4; border-radius: 18px; padding: 16px; text-align: left; }
  .opt.on { border-color: #14602b; background: #eaf6ee; } .opt.off { opacity: .55; }
  .radio { width: 22px; height: 22px; border-radius: 50%; border: 2px solid #b4beb9; } .radio.checked { border-color: #14602b; background: radial-gradient(#14602b 45%, #fff 50%); }
  .t { display: flex; flex-direction: column; } .t b { font-size: 17px; } .t small { color: #6b7a77; }
  .secure { text-align: center; color: #6b7a77; margin: 4px 0; } .err { color: #c0392b; font-weight: 600; margin: 0; }
  .pay { margin-top: auto; background: #f57c10; color: #fff; font-size: 19px; font-weight: 700; height: 58px; border-radius: 40px; box-shadow: 0 8px 18px rgba(245,124,16,.3); } .pay:disabled { opacity: .6; }
</style>
