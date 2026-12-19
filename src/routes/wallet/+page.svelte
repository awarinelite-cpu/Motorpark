<script>
  import AppPage from '$lib/components/AppPage.svelte';
</script>

<AppPage title="Wallet" back="/home">
  <div class="bal"><small>Wallet Balance</small><b>₦0.00</b></div>
  <div class="note">Wallet top-up and wallet payments are not available yet. For now, reserve your seat and pay the driver at the park.</div>
  <a class="btn" href="/home">Book a Trip</a>
</AppPage>

<style>
  .bal { background: linear-gradient(135deg, #14602b, #1f9d3a); color: #fff; border-radius: 26px; padding: 26px; display: flex; flex-direction: column; gap: 6px; box-shadow: 0 10px 24px rgba(20,96,43,.3); } .bal small { opacity: .85; } .bal b { font-size: 38px; }
  .note { background: #fff; border-radius: 18px; padding: 16px; color: #3d4a47; line-height: 1.4; box-shadow: 0 4px 14px rgba(20,60,40,.08); }
  .btn { background: #f57c10; color: #fff; text-align: center; font-weight: 700; padding: 15px; border-radius: 40px; }
</style>
