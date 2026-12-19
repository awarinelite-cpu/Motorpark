<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import Bus from '$lib/components/Bus.svelte';
  let mode = $state('Seats');
  const PRICE = 15;
  const rows = Array.from({ length: 6 }, (_, r) => r);
  const taken = new Set(['0-0', '1-3', '2-1', '3-0', '4-3', '5-2']);
  let selected = $state(new Set(['2-3']));
  function toggle(id) {
    if (taken.has(id)) return;
    const n = new Set(selected);
    n.has(id) ? n.delete(id) : n.add(id);
    selected = n;
  }
  let total = $derived(mode === 'Whole Bus' ? 240 : selected.size * PRICE);
</script>

<PhoneFrame>
  <div class="page">
    <div class="hero"><a href="/search">←</a><Bus width={230} /></div>
    <div class="sheet">
      <h2>MetroBus</h2>
      <p class="meta"><span class="star">★ 4.6</span> (12k reviews)</p>
      <p class="chips"><span>◷ 1h 45m</span><span>⊘ Non-stop</span></p>
      <div class="tabs">
        {#each ['Seats', 'Whole Bus'] as t}
          <button class:on={mode === t} onclick={() => (mode = t)}>{t}</button>
        {/each}
      </div>

      {#if mode === 'Seats'}
        <div class="map">
          {#each rows as r}
            <div class="seatrow">
              {#each [0, 1] as c}
                <button class="seat" class:taken={taken.has(`${r}-${c}`)} class:sel={selected.has(`${r}-${c}`)} onclick={() => toggle(`${r}-${c}`)} aria-label="seat"></button>
              {/each}
              <i></i>
              {#each [2, 3] as c}
                <button class="seat" class:taken={taken.has(`${r}-${c}`)} class:sel={selected.has(`${r}-${c}`)} onclick={() => toggle(`${r}-${c}`)} aria-label="seat"></button>
              {/each}
            </div>
          {/each}
        </div>
        <div class="legend"><span><i class="a"></i> Available</span><span><i class="s"></i> Selected</span></div>
      {:else}
        <div class="whole"><b>Entire bus charter</b><p>Private 45-seat coach for your group.</p></div>
      {/if}
    </div>
    <div class="bar"><span>Total: <b>${total}</b></span><a href="/payment" class="cont">Continue</a></div>
  </div>
</PhoneFrame>

<style>
  .page { flex: 1; display: flex; flex-direction: column; background: #fff; }
  .hero { background: linear-gradient(#9db5f5, #dfe8ff); padding: 14px 0 0; display: flex; justify-content: center; position: relative; }
  .hero a { position: absolute; left: 14px; top: 10px; background: #fff; border-radius: 50%; width: 30px; height: 30px; display: grid; place-items: center; }
  .sheet { padding: 12px 18px; flex: 1; overflow-y: auto; }
  h2 { margin: 0; } .meta { margin: 4px 0; font-size: 12px; color: var(--muted); } .star { color: var(--amber); font-weight: 700; }
  .chips { display: flex; gap: 14px; font-size: 12px; color: var(--muted); margin: 6px 0 12px; }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--line); }
  .tabs button { background: transparent; padding: 10px; font-weight: 600; color: var(--muted); border-bottom: 2px solid transparent; }
  .tabs .on { color: var(--primary); border-color: var(--primary); }
  .map { margin: 14px auto 8px; width: 190px; background: #f5f6fc; border-radius: 22px 22px 10px 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
  .seatrow { display: flex; gap: 8px; justify-content: center; align-items: center; } .seatrow i { width: 18px; }
  .seat { width: 28px; height: 28px; border-radius: 6px; background: #e3e6f4; border: 1px solid #cdd2ea; }
  .seat.taken { background: #b9bdd1; cursor: not-allowed; } .seat.sel { background: var(--primary); border-color: var(--primary); }
  .legend { display: flex; justify-content: center; gap: 22px; font-size: 11px; color: var(--muted); }
  .legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -2px; margin-right: 4px; }
  .a { background: #e3e6f4; } .s { background: var(--primary); }
  .whole { background: var(--primary-soft); padding: 18px; border-radius: 12px; margin-top: 16px; font-size: 13px; }
  .bar { display: flex; justify-content: space-between; align-items: center; padding: 12px 18px; border-top: 1px solid var(--line); }
  .bar b { font-size: 18px; } .cont { background: var(--primary); color: #fff; font-weight: 700; padding: 11px 28px; border-radius: 10px; }
</style>
