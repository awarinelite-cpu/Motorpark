<script>
  let { active = 'home' } = $props();
  const items = [
    ['home', 'Home', '/home', '⌂'],
    ['bookings', 'Bookings', '/my-bookings', '▤'],
    ['wallet', 'Wallet', '/home', '▣'],
    ['profile', 'Profile', '/home', '☺']
  ];
</script>

<nav>
  {#each items as [id, label, href, icon]}
    <a {href} class:on={active === id}><span>{icon}</span>{label}</a>
  {/each}
</nav>

<style>
  nav { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); background: #fff; padding: 8px 0 12px; position: sticky; bottom: 0; }
  a { display: flex; flex-direction: column; align-items: center; font-size: 10px; color: var(--muted); gap: 2px; }
  a span { font-size: 18px; }
  .on { color: var(--primary); font-weight: 700; }
</style>
