<script>
  let { dark = false, children } = $props();
</script>

<div class="phone-wrap">
  <div class="phone" class:dark>
    <div class="status">
      <span>9:41</span>
      <span class="icons">▂▄▆ ᯤ ▭</span>
    </div>
    <div class="screen">
      {@render children()}
    </div>
  </div>
</div>

<style>
  .phone-wrap {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 24px; background: linear-gradient(160deg, #eef0ff, #f8f9ff);
  }
  .phone {
    width: 375px; height: 780px; border-radius: 42px; background: #fff;
    border: 9px solid #12162b; box-shadow: 0 30px 60px rgba(30,42,74,.25);
    overflow: hidden; position: relative; display: flex; flex-direction: column;
  }
  .phone.dark { background: #1b2550; color: #fff; }
  .status { display: flex; justify-content: space-between; padding: 12px 22px 4px; font-size: 12px; font-weight: 700; z-index: 5; }
  .icons { letter-spacing: 2px; font-size: 10px; }
  .screen { flex: 1; position: relative; overflow-y: auto; display: flex; flex-direction: column; }
  .dark .status { color: #fff; }
  @media (max-width: 420px) {
    .phone { width: 100%; height: 100vh; border: 0; border-radius: 0; }
    .phone-wrap { padding: 0; }
  }
</style>
