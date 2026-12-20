<script>
  import BottomNav from '$lib/components/BottomNav.svelte';
  let { title = '', back = '/home', nav = '', children } = $props();
</script>

<div class="stage">
  <main class="page">
    <header>
      <a href={back} aria-label="Back"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#14602b" stroke-width="2.800"><path d="M15 5l-7 7 7 7" /></svg></a>
      <h1>{title}</h1><i></i>
    </header>
    <div class="body">{@render children()}</div>
    {#if nav}<BottomNav active={nav} />{/if}
  </main>
</div>

<style>
  .stage { min-height: 100dvh; display: flex; justify-content: center; background: #e9f3ee; }
  .page { width: 100%; max-width: var(--app-w); min-height: 100dvh; display: flex; flex-direction: column; background: linear-gradient(#cfe7fa 0, #f4faf7 180px, #fff 100%); }
  header { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; padding: 14px 12px 8px; }
  header a { width: 44px; height: 44px; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 2px 8px rgba(20,60,40,.12); }
  h1 { margin: 0; text-align: center; font-size: 22px; font-weight: 800; color: #0d2a1b; }
  .body { flex: 1; padding: 8px 14px 24px; display: flex; flex-direction: column; gap: 14px; }
</style>
