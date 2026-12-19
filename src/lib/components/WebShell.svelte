<script>
  let { items = [], active = '', title = '', children, actions } = $props();
</script>

<div class="shell">
  <aside>
    <div class="logo"><span>🚌</span> BusGo</div>
    {#each items as [label, href, icon]}
      <a {href} class:on={active === label}><i>{icon}</i>{label}</a>
    {/each}
  </aside>
  <section>
    {#if title}
      <header><h1>{title}</h1>{@render actions?.()}</header>
    {/if}
    {@render children()}
  </section>
</div>

<style>
  .shell { display: grid; grid-template-columns: 190px 1fr; min-height: 100vh; background: var(--bg); }
  aside { background: var(--navy); color: #c7cdea; padding: 18px 12px; display: flex; flex-direction: column; gap: 4px; }
  .logo { color: #fff; font-weight: 800; font-size: 18px; margin: 0 8px 18px; }
  aside a { display: flex; gap: 10px; align-items: center; padding: 10px; border-radius: 8px; font-size: 13px; }
  aside a i { font-style: normal; width: 16px; }
  aside a.on { background: var(--primary); color: #fff; }
  section { padding: 22px 26px; min-width: 0; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
  h1 { margin: 0; font-size: 20px; }
  @media (max-width: 760px) { .shell { grid-template-columns: 1fr; } aside { flex-direction: row; overflow-x: auto; } .logo { margin: 0 10px 0 0; white-space: nowrap; } aside a { white-space: nowrap; } }
</style>
