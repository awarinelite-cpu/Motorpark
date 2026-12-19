<script>
  let { color = '#2c5fd6', width = 260 } = $props();
</script>

<svg viewBox="0 0 320 140" {width} xmlns="http://www.w3.org/2000/svg" aria-label="bus">
  <ellipse cx="160" cy="128" rx="140" ry="8" fill="rgba(0,0,0,.18)" />
  <rect x="14" y="22" width="292" height="88" rx="14" fill="#f4f6fb" />
  <rect x="14" y="70" width="292" height="26" fill={color} />
  <rect x="14" y="22" width="292" height="10" rx="5" fill={color} />
  {#each [30, 70, 110, 150, 190, 230] as x}
    <rect x={x} y="38" width="30" height="26" rx="4" fill="#bcd3f2" stroke="#8fa9cf" />
  {/each}
  <path d="M268 38h30l8 14v12h-38z" fill="#9ec1ec" stroke="#7f9fca" />
  <rect x="282" y="82" width="22" height="8" rx="3" fill="#ffd66b" />
  <circle cx="64" cy="112" r="16" fill="#1b2033" /><circle cx="64" cy="112" r="7" fill="#c8cfe0" />
  <circle cx="250" cy="112" r="16" fill="#1b2033" /><circle cx="250" cy="112" r="7" fill="#c8cfe0" />
</svg>
