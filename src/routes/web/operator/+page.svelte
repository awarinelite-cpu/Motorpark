<script>
  import WebShell from '$lib/components/WebShell.svelte';
  import LineChart from '$lib/components/LineChart.svelte';
  const nav = [['Operator Panel', '/web/operator', '▦'], ['Trips', '/web/operator', '⇄'], ['Fleet', '/web/operator', '🚌'], ['Earnings', '/web/operator', '$'], ['Reviews', '/web/operator', '★'], ['Settings', '/web/operator', '⚙'], ['Support', '/web/operator', '?']];
  const stats = [['Total Trips', '124'], ['Total Bookings', '8,240'], ['Earnings', '$48,750']];
  const recent = [['New York → Boston', 'Apr 26, 10:00 AM'], ['Chicago → Detroit', 'Apr 26, 11:30 AM'], ['LA → San Francisco', 'Apr 26, 01:00 PM']];
</script>

<WebShell items={nav} active="Operator Panel" title="Operator Dashboard">
  <div class="stats">
    {#each stats as [l, v]}<div class="stat"><small>{l}</small><b>{v}</b></div>{/each}
  </div>
  <div class="cols">
    <div class="panel"><h3>Bookings Trend <small>Last 6 Months</small></h3><LineChart data={[20, 34, 30, 52, 48, 70, 66, 92]} /></div>
    <div class="panel"><h3>Recent Bookings</h3>
      {#each recent as [r, d]}<div class="item"><i>▤</i><div><b>{r}</b><small>{d}</small></div></div>{/each}
    </div>
  </div>
</WebShell>

<style>
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 14px; }
  .stat, .panel { background: #fff; border-radius: 12px; padding: 16px; box-shadow: var(--shadow); }
  .stat { display: flex; flex-direction: column; gap: 6px; } .stat b { font-size: 22px; } small { color: var(--muted); font-size: 11px; }
  .cols { display: grid; grid-template-columns: 1.6fr 1fr; gap: 12px; } h3 { margin: 0 0 12px; font-size: 14px; }
  .item { display: flex; gap: 10px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); font-size: 12px; }
  .item i { background: var(--primary-soft); color: var(--primary); width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; font-style: normal; } .item div { display: flex; flex-direction: column; }
  @media (max-width: 900px) { .cols, .stats { grid-template-columns: 1fr; } }
</style>
