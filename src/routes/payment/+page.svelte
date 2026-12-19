<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  let method = $state('upi');
  const methods = [
    ['card', 'Credit / Debit Card'],
    ['upi', 'UPI / Digital Wallet'],
    ['paypal', 'PayPal'],
    ['apple', 'Apple Pay'],
    ['google', 'Google Pay']
  ];
</script>

<PhoneFrame>
  <div class="page">
    <div class="top"><a href="/booking">←</a><b>Payment Method</b></div>
    <div class="list">
      {#each methods as [id, label]}
        <button class="opt" class:on={method === id} onclick={() => (method = id)}>
          <span class="radio" class:checked={method === id}></span>
          <span class="name">{label}</span>
        </button>
      {/each}
    </div>
    <p class="secure">🔒 Secure &amp; Encrypted</p>
    <div class="foot"><a href="/confirmation" class="btn-primary">Pay $15</a></div>
  </div>
</PhoneFrame>

<style>
  .page { flex: 1; display: flex; flex-direction: column; background: var(--bg); }
  .top { display: flex; gap: 22px; padding: 10px 16px; background: #fff; font-size: 14px; }
  .list { padding: 14px; display: flex; flex-direction: column; gap: 10px; }
  .opt { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid var(--line); padding: 14px; border-radius: 10px; text-align: left; font-size: 13px; }
  .opt.on { border-color: var(--primary); background: var(--primary-soft); }
  .radio { width: 16px; height: 16px; border-radius: 50%; border: 2px solid #c3c8de; }
  .radio.checked { border-color: var(--primary); background: radial-gradient(var(--primary) 45%, #fff 50%); }
  .secure { text-align: center; font-size: 12px; color: var(--muted); margin: 8px 0; }
  .foot { margin-top: auto; padding: 14px; background: #fff; }
</style>
