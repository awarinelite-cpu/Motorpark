<script>
  import { localDate, shiftDay, fmtDate } from '$lib/adminData';
  let { date = $bindable() } = $props();
  let label = $derived(date === localDate() ? 'Today • ' + fmtDate(date) : date === shiftDay(localDate(), 1) ? 'Tomorrow • ' + fmtDate(date) : fmtDate(date));
</script>

<div class="d-date">
  <button onclick={() => (date = shiftDay(date, -1))} aria-label="Previous day">‹</button>
  <label>{label}<input type="date" bind:value={date} aria-label="Pick a date" /></label>
  <button onclick={() => (date = shiftDay(date, 1))} aria-label="Next day">›</button>
</div>
