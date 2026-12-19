<script>
  import WebShell from '$lib/components/WebShell.svelte';
  import Bus from '$lib/components/Bus.svelte';
  const nav = [['Dashboard', '/web/user', '▦'], ['Search Buses', '/search', '⌕'], ['My Bookings', '/my-bookings', '▤'], ['Wallet', '/web/user', '▣'], ['Profile', '/web/user', '☺'], ['Support', '/web/user', '?']];
  const places = [['New York', '#5b6fb5'], ['Boston', '#c49a5a'], ['Washington', '#3f8d9d']];
</script>

<WebShell items={nav} active="Dashboard">
  <div class="hero">
    <div class="txt">
      <h1>Travel Smart<br />Across the Country</h1>
      <p>Book seats or entire buses with ease.</p>
    </div>
    <div class="bus"><Bus width={300} /></div>
    <form class="bar" onsubmit={(e) => e.preventDefault()}>
      <input placeholder="From" /><input placeholder="To" /><input placeholder="Date" type="text" />
      <a href="/search">Search</a>
    </form>
  </div>
  <div class="row"><h3>Popular Routes</h3><a href="/search">See all ›</a></div>
  <div class="routes">
    {#each places as [n, c]}
      <div class="r" style="background: linear-gradient(160deg, {c}, #1e2a4a)"><span>{n}</span></div>
    {/each}
  </div>
</WebShell>

<style>
  .hero { position: relative; background: linear-gradient(120deg, #1e2a4a, #3c4a96); border-radius: 14px; padding: 36px 30px 80px; color: #fff; overflow: hidden; }
  .hero h1 { margin: 0 0 8px; font-size: 30px; } .hero p { margin: 0; opacity: .85; }
  .bus { position: absolute; right: 20px; top: 20px; opacity: .95; }
  .bar { position: absolute; left: 24px; right: 24px; bottom: 16px; display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 8px; background: #fff; padding: 8px; border-radius: 10px; }
  .bar input { border: 1px solid var(--line); border-radius: 8px; padding: 10px; } .bar a { background: var(--primary); color: #fff; padding: 10px 22px; border-radius: 8px; font-weight: 700; }
  .row { display: flex; justify-content: space-between; margin: 22px 0 10px; } .row h3 { margin: 0; } .row a { color: var(--primary); font-size: 13px; }
  .routes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .r { height: 120px; border-radius: 12px; color: #fff; display: flex; align-items: flex-end; padding: 12px; font-weight: 700; }
</style>
