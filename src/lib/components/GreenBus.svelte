<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" aria-label="BusConnect coach">
  <ellipse cx="215" cy="158" rx="190" ry="9" fill="rgba(0,0,0,.28)" />
  <!-- body -->
  <path d="M18 50 Q20 30 52 28 L330 24 Q378 24 388 62 L394 128 Q394 140 380 140 L30 142 Q18 142 18 130 Z" fill="#fff" />
  <path d="M18 92 L190 92 L120 142 L30 142 Q18 142 18 130 Z" fill="#f5a524" />
  <path d="M60 92 L394 80 L394 132 Q394 140 380 140 L120 142 Z" fill="#1f9d3a" />
  <path d="M60 92 L394 80" stroke="#fff" stroke-width="4" />
  <!-- windows -->
  {#each [40, 90, 140, 190, 240, 290] as x}
    <rect x={x} y="40" width="42" height="38" rx="5" fill="#27334a" stroke="#dfe6ee" stroke-width="2" />
  {/each}
  <!-- windscreen / door -->
  <path d="M336 34 L370 34 Q386 44 388 76 L340 76 Z" fill="#1d2738" stroke="#dfe6ee" stroke-width="2" />
  <rect x="336" y="34" width="4" height="100" fill="#dfe6ee" />
  <!-- lights, plate -->
  <rect x="372" y="104" width="18" height="8" rx="3" fill="#ffe9a8" />
  <rect x="360" y="124" width="26" height="8" rx="2" fill="#f5a524" />
  <text x="78" y="118" font-family="Inter, sans-serif" font-size="19" font-weight="800" fill="#fff" transform="rotate(-2 78 118)">BusConnect</text>
  <!-- wheels -->
  <circle cx="100" cy="142" r="22" fill="#14171f" /><circle cx="100" cy="142" r="10" fill="#c5ccd8" />
  <circle cx="310" cy="142" r="22" fill="#14171f" /><circle cx="310" cy="142" r="10" fill="#c5ccd8" />
</svg>
