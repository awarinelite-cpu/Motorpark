<script>
  /** data: [{ label, value, sub? }] */
  let { data = [], format = (v) => v, height = 150 } = $props();
  let max = $derived(Math.max(1, ...data.map((d) => d.value)));
</script>

<div class="chart" style="--h:{height}px" role="img" aria-label="Bar chart">
  {#each data as d}
    <div class="col">
      <span class="val">{d.value ? format(d.value) : ''}</span>
      <div class="bar" style="height:{(d.value / max) * 100}%" class:zero={!d.value}></div>
      <span class="lab">{d.label}</span>
    </div>
  {/each}
</div>

<style>
  .chart { display: flex; align-items: flex-end; gap: 8px; height: calc(var(--h) + 44px); padding-top: 4px; }
  .col { flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; }
  .bar { width: 100%; max-width: 44px; background: linear-gradient(#1f9d3a, #14602b); border-radius: 8px 8px 3px 3px; min-height: 3px; transition: height .3s; }
  .bar.zero { background: #e1e8e4; }
  .val { font-size: 11px; font-weight: 700; color: #14602b; height: 14px; white-space: nowrap; }
  .lab { font-size: 11px; color: #6b7a77; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  .col { height: calc(var(--h) + 36px); }
</style>
