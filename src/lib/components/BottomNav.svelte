<script>
  let { active = 'home' } = $props();
  const items = [
    ['home', 'Home', '/home', 'M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3z'],
    ['search', 'Search', '/search', 'M10 3a7 7 0 105.2 11.700l4.400 4.400 1.400-1.400-4.400-4.400A7 7 0 0010 3zm0 2a5 5 0 110 10 5 5 0 010-10z'],
    ['bookings', 'Bookings', '/my-bookings', 'M3 7a2 2 0 012-2h14a2 2 0 012 2v3a2 2 0 100 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 100-4zm5 1v2h8V8zm0 5v2h8v-2z'],
    ['trips', 'Trips', '/trips', 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 119.500 9 2.500 2.500 0 0112 11.500z'],
    ['more', 'More', '/more', 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z']
  ];
</script>

<nav>
  {#each items as [id, label, href, d]}
    <a {href} class:on={active === id}>
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d={d} /></svg>
      <span>{label}</span>
    </a>
  {/each}
</nav>

<style>
  nav { position: sticky; bottom: 0; z-index: 10; display: grid; grid-template-columns: repeat(5, 1fr); background: #fff; border-radius: 26px 26px 0 0; padding: 12px 6px 16px; box-shadow: 0 -6px 20px rgba(20,60,40,.08); }
  a { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: clamp(11px, 3.4vw, 14px); font-weight: 500; color: #14231f; position: relative; }
  a.on { color: #14602b; font-weight: 700; }
  a.on::after { content: ''; position: absolute; bottom: -10px; width: 52px; height: 3px; border-radius: 3px; background: #14602b; }
</style>
