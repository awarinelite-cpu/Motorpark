<script>
  import WebShell from '$lib/components/WebShell.svelte';
  import LineChart from '$lib/components/LineChart.svelte';
  const nav = [['Admin Panel', '/web/admin', '▦'], ['Users', '/web/admin', '☺'], ['Drivers', '/web/admin/drivers', '🚌'], ['Reports', '/web/admin', '▤'], ['Transactions', '/web/admin', '$'], ['Settings', '/web/admin', '⚙'], ['Support', '/web/admin', '?']];
  const stats = [['Total Users', '125K'], ['Operators', '2.5K'], ['Total Revenue', '$1.2M']];
  const activity = [['New operator', '2 min ago'], ['New booking', '3 min ago'], ['User registered', '5 min ago']];
</script>

<WebShell items={nav} active="Admin Panel" title="Admin Dashboard">
  <div class="stats">
    {#each stats as [l, v]}<div class="stat"><small>{l}</small><b>{v}</b></div>{/each}
  </div>
  <div class="cols">
    <div class="panel"><h3>Platform Growth</h3><LineChart data={[18, 22, 30, 28, 45, 60, 58, 85, 96]} /></div>
    <div class="panel"><h3>Recent Activity</h3>
      {#each activity as [a, t]}<div class="item"><i>●</i><div><b>{a}</b><small>{t}</small></div></div>{/each}
    </div>
  </div>
</WebShell>

<style>
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 14px; }
  .stat, .panel { background: #fff; border-radius: 12px; padding: 16px; box-shadow: var(--shadow); }
  .stat { display: flex; flex-direction: column; gap: 6px; } .stat b { font-size: 22px; } small { color: var(--muted); font-size: 11px; }
  .cols { display: grid; grid-template-columns: 1.6fr 1fr; gap: 12px; } h3 { margin: 0 0 12px; font-size: 14px; }
  .item { display: flex; gap: 10px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); font-size: 12px; }
  .item i { background: var(--primary-soft); color: var(--primary); width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; font-style: normal; font-size: 9px; } .item div { display: flex; flex-direction: column; }
  @media (max-width: 900px) { .cols, .stats { grid-template-columns: 1fr; } }
</style>
