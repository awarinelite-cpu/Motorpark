<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import Bus from '$lib/components/Bus.svelte';
  let filter = $state('All');
  const buses = [
    { name: 'MetroBus', rating: 4.6, price: 15, dur: '1h 45m', type: 'Individual', color: '#2c5fd6' },
    { name: 'Express Time', rating: 4.5, price: 17, dur: '1h 50m', type: 'Individual', color: '#e08a2c' },
    { name: 'CityRide', rating: 4.4, price: 18, dur: '2h 00m', type: 'Whole Bus', color: '#d6742c' }
  ];
  let shown = $derived(buses.filter((b) => filter === 'All' || b.type === filter));
</script>

<PhoneFrame>
  <div class="page">
    <div class="top"><a href="/home">←</a><b>Search Buses</b></div>
    <div class="route">
      <p><span>◎</span> New York → Boston</p>
      <p><span>▣</span> Sat, Apr 26 • 1 Passenger</p>
    </div>
    <div class="chips">
      {#each ['All', 'Individual', 'Whole Bus'] as c}
        <button class:on={filter === c} onclick={() => (filter = c)}>{c}</button>
      {/each}
    </div>
    <div class="list">
      {#each shown as b}
        <div class="card">
          <Bus width={86} color={b.color} />
          <div class="mid">
            <b>{b.name}</b>
            <span class="star">★ {b.rating}</span>
            <small>{b.dur}</small>
          </div>
          <div class="right">
            <strong>${b.price}</strong>
            <a href="/booking" class="sel">Select</a>
          </div>
        </div>
      {/each}
    </div>
  </div>
</PhoneFrame>

<style>
  .page { flex: 1; background: var(--bg); }
  .top { display: flex; gap: 22px; align-items: center; padding: 10px 16px; background: #fff; font-size: 14px; }
  .route { background: #fff; padding: 4px 16px 14px; border-bottom: 1px solid var(--line); }
  .route p { margin: 8px 0 0; font-size: 12px; background: #fafbff; border: 1px solid var(--line); padding: 9px 10px; border-radius: 8px; }
  .route span { color: var(--muted); margin-right: 6px; }
  .chips { display: flex; gap: 8px; padding: 12px 16px; }
  .chips button { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 6px 14px; font-size: 12px; color: var(--muted); }
  .chips .on { background: var(--primary); color: #fff; border-color: var(--primary); }
  .list { padding: 0 14px 20px; display: flex; flex-direction: column; gap: 12px; }
  .card { background: #fff; border-radius: 12px; box-shadow: var(--shadow); padding: 10px 12px; display: flex; align-items: center; gap: 10px; }
  .mid { display: flex; flex-direction: column; gap: 3px; flex: 1; font-size: 13px; }
  .star { color: var(--amber); font-size: 11px; } small { color: var(--muted); }
  .right { text-align: right; display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
  .right strong { font-size: 18px; }
  .sel { background: var(--primary-soft); color: var(--primary); font-size: 11px; font-weight: 700; padding: 6px 14px; border-radius: 6px; }
</style>
