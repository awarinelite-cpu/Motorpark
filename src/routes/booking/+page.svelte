<script>
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import { destName } from '$lib/routes';
  import { getDriver, listenTakenSeats, naira, DEFAULT_SEATS } from '$lib/data';
  import { draft } from '$lib/draft';
  import { user } from '$lib/session';

  const q = $page.url.searchParams;
  const driverId = q.get('driver');
  const date = q.get('date') ?? new Date().toISOString().slice(0, 10);
  const pax = Math.max(1, Number(q.get('pax') ?? 1));

  let driver = $state(null);
  let loaded = $state(false);
  let taken = $state(new Set());
  let picked = $state([]);

  onMount(() => { getDriver(driverId).then((d) => { driver = d; loaded = true; }); });
  $effect(() => {
    const uid = $user?.uid;
    if (!driver) return;
    return listenTakenSeats(driver.id, date, (s) => { taken = s; picked = picked.filter((x) => !s.has(x)); }, uid);
  });

  let count = $derived(driver?.seats ?? DEFAULT_SEATS);
  let seats = $derived(Array.from({ length: count }, (_, i) => i + 1));
  let rows = $derived(Array.from({ length: Math.ceil(count / 4) }, (_, r) => seats.slice(r * 4, r * 4 + 4)));
  let total = $derived((driver?.fare ?? 0) * picked.length);
  let dateLabel = $derived(new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));

  function toggle(n) {
    if (taken.has(n)) return;
    if (picked.includes(n)) picked = picked.filter((x) => x !== n);
    else if (picked.length < pax) picked = [...picked, n].sort((a, b) => a - b);
  }
  function next() {
    draft.set({ driverId: driver.id, driverName: driver.name, destination: driver.destination, date, pax, fare: driver.fare, seats: picked });
    goto('/payment');
  }
</script>

<AppPage title="Choose Your Seat" back="/search">
  {#if !loaded}
    <p class="note">Loading…</p>
  {:else if !driver}
    <p class="note">This bus could not be found.</p>
  {:else}
    <div class="sum">
      <b>Driver: {driver.name}</b>
      <span>Lagos → {destName(driver.destination)} • {dateLabel}</span>
      <span>{driver.fare ? naira(driver.fare) + ' per seat' : 'Fare not set yet'}{driver.plate ? ' • ' + driver.plate : ''}</span>
    </div>

    {#if !driver.fare}
      <p class="note warn">The fare for this driver hasn't been set by admin yet, so booking isn't open.</p>
    {:else}
      <p class="hint">Select {pax} seat{pax > 1 ? 's' : ''} ({picked.length}/{pax} chosen)</p>
      <div class="bus">
        <div class="front"><span>Driver</span><span class="wheel">◎</span></div>
        {#each rows as row}
          <div class="row">
            {#each row as n, i}
              {#if i === 2}<i></i>{/if}
              <button class="seat" class:taken={taken.has(n)} class:sel={picked.includes(n)} disabled={taken.has(n)} onclick={() => toggle(n)}>{n}</button>
            {/each}
          </div>
        {/each}
      </div>
      <div class="legend"><span><i class="a"></i>Available</span><span><i class="s"></i>Selected</span><span><i class="t"></i>Taken</span></div>
    {/if}
  {/if}

  {#if driver?.fare}
    <div class="bar"><div><small>Total</small><b>{naira(total)}</b></div>
      <button disabled={picked.length !== pax} onclick={next}>Continue</button></div>
  {/if}
</AppPage>

<style>
  .sum { background: #fff; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 3px; box-shadow: 0 4px 14px rgba(20,60,40,.08); } .sum b { font-size: 19px; color: #14602b; } .sum span { color: #3d4a47; font-size: 14px; }
  .note { text-align: center; color: #6b7a77; margin-top: 30px; } .warn { background: #fff4e5; color: #9a5b00; border-radius: 14px; padding: 14px; margin: 0; }
  .hint { margin: 0; text-align: center; font-weight: 600; color: #14602b; }
  .bus { margin: 0 auto; background: #fff; border: 3px solid #cfd9d3; border-radius: 40px 40px 18px 18px; padding: 18px 22px 20px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 6px 18px rgba(20,60,40,.1); }
  .front { display: flex; justify-content: space-between; color: #6b7a77; font-size: 13px; border-bottom: 2px dashed #e1e8e4; padding-bottom: 10px; }
  .wheel { font-size: 24px; color: #14602b; } .row { display: flex; gap: 10px; justify-content: center; } .row i { width: 26px; }
  .seat { width: 46px; height: 46px; border-radius: 12px 12px 8px 8px; background: #eaf6ee; border: 2px solid #b9d6c2; font-weight: 700; color: #14602b; }
  .seat.sel { background: #14602b; border-color: #14602b; color: #fff; } .seat.taken { background: #d6dad8; border-color: #c3c9c6; color: #8a928f; cursor: not-allowed; }
  .legend { display: flex; justify-content: center; gap: 18px; font-size: 13px; color: #3d4a47; } .legend i { display: inline-block; width: 14px; height: 14px; border-radius: 4px; margin-right: 6px; vertical-align: -2px; }
  .a { background: #eaf6ee; border: 1px solid #b9d6c2; } .s { background: #14602b; } .t { background: #d6dad8; }
  .bar { position: sticky; bottom: 10px; margin-top: auto; background: #fff; border-radius: 26px; padding: 12px 14px 12px 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 8px 24px rgba(20,60,40,.18); }
  .bar small { color: #6b7a77; display: block; } .bar b { font-size: 24px; color: #14602b; }
  .bar button { background: #f57c10; color: #fff; font-size: 18px; font-weight: 700; padding: 14px 34px; border-radius: 30px; } .bar button:disabled { background: #cfd5d2; }
</style>
