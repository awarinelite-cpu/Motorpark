<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
</script>

<PhoneFrame>
  <div class="page">
    <a class="back" href="/payment">←</a>
    <div class="confetti" aria-hidden="true">
      {#each Array(14) as _, i}<i style="left:{(i * 37) % 100}%; top:{(i * 23) % 60}px; background:{['#f5a524','#4f46e5','#22a06b','#ef5b8b'][i % 4]}"></i>{/each}
    </div>
    <div class="check"><svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#fff" stroke-width="3"><path d="M5 12l5 5 9-10" /></svg></div>
    <h1>Booking Confirmed!</h1>
    <p>Your ticket has been<br />booked successfully.</p>
    <div class="id"><small>Booking ID</small><b>#BG123456</b></div>
    <a href="/my-bookings" class="btn-primary">View Ticket</a>
    <a href="/home" class="home">Back to Home</a>
  </div>
</PhoneFrame>

<style>
  .page { flex: 1; padding: 40px 22px; display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; gap: 12px; }
  .back { position: absolute; left: 16px; top: 8px; }
  .confetti i { position: absolute; width: 6px; height: 6px; border-radius: 2px; transform: rotate(30deg); }
  .check { width: 96px; height: 96px; border-radius: 50%; background: var(--green); display: grid; place-items: center; margin-top: 30px; box-shadow: 0 0 0 10px #e1f5ec; }
  h1 { margin: 18px 0 0; font-size: 22px; } p { margin: 0; color: var(--muted); font-size: 13px; }
  .id { width: 100%; background: var(--bg); border-radius: 10px; padding: 12px; margin: 12px 0; display: flex; flex-direction: column; gap: 4px; }
  .id small { color: var(--muted); } .id b { font-size: 16px; }
  .home { color: var(--primary); font-weight: 600; font-size: 14px; margin-top: 6px; }
</style>
