<script>
  let { data = [], height = 160 } = $props();
  const W = 400;
  let max = $derived(Math.max(...data) * 1.1);
  let pts = $derived(data.map((v, i) => [(i / (data.length - 1)) * W, height - (v / max) * (height - 10)]));
  let line = $derived(pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '));
</script>

<svg viewBox="0 0 {W} {height}" preserveAspectRatio="none" width="100%" {height}>
  {#each [0.25, 0.5, 0.75] as g}<line x1="0" x2={W} y1={height * g} y2={height * g} stroke="#e6e8f2" />{/each}
  <path d="{line} L{W},{height} L0,{height} Z" fill="rgba(79,70,229,.12)" />
  <path d={line} fill="none" stroke="#4f46e5" stroke-width="2.5" />
</svg>
