<script>
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import AppPage from '$lib/components/AppPage.svelte';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import { DESTINATIONS, destName } from '$lib/routes';
  import { listenDrivers, naira } from '$lib/data';

  const q = $page.url.searchParams;
  let to = $state(q.get('to') ?? 'all');
  const date = q.get('date') ?? new Date().toISOString().slice(0, 10);
  const pax = q.get('pax') ?? '1';
  let sort = $state('name');
  let drivers = $state([]);
  onMount(() => listenDrivers((l) => (drivers = l)));

  let shown = $derived(
    drivers
      .filter((d) => to === 'all' || d.destination === to)
      .sort((a, b) => (sort === 'fare' ? (a.fare ?? 9e9) - (b.fare ?? 9e9) : a.name.localeCompare(b.name)))
  );
  let dateLabel = $derived(new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
</script>

<AppPage title="Search Buses" nav="search">
  <div class="sum"><b>Lagos → {to === 'all' ? 'Uzebba / Sabo Gida Ora' : destName(to)}</b><span>{dateLabel} • {pax} Passenger{pax > 1 ? 's' : ''}</span></div>
  <div class="chips">
    {#each [['all', 'All'], ...DESTINATIONS.map((d) => [d.id, d.name])] as [id, label]}
      <button class:on={to === id} onclick={() => (to = id)}>{label}</button>
    {/each}
    <select bind:value={sort} aria-label="Sort"><option value="name">Sort: Driver</option><option value="fare">Sort: Cheapest</option></select>
  </div>

  {#each shown as d (d.id)}
    <div class="card">
      <div class="pic"><GreenBus /></div>
      <div class="info">
        <b>Driver: {d.name}</b>
        <span class="r">Lagos → {destName(d.destination)}</span>
        {#if d.plate}<span>🚌 {d.plate}</span>{/if}
        <span>{d.seats ?? 18} seats</span>
      </div>
      <div class="buy">
        <strong>{d.fare ? naira(d.fare) : 'Fare TBA'}</strong>
        <a href="/booking?driver={d.id}&date={date}&pax={pax}">Select</a>
      </div>
    </div>
  {:else}
    <p class="empty">No buses found for this route.</p>
  {/each}
</AppPage>

<style>
  .sum { background: #fff; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 2px; box-shadow: 0 4px 14px rgba(20,60,40,.08); } .sum b { font-size: 19px; color: #14602b; } .sum span { color: #6b7a77; }
  .chips { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .chips select { max-width: 100%; }
  .chips button, .chips select { background: #fff; border: 2px solid #e1e8e4; border-radius: 30px; padding: 9px 16px; font-size: 15px; font-weight: 600; color: #3d4a47; }
  .chips .on { background: #14602b; border-color: #14602b; color: #fff; }
  .card { background: #fff; border-radius: 22px; padding: 12px; box-shadow: 0 4px 16px rgba(20,60,40,.1); display: grid; grid-template-columns: minmax(70px, 96px) minmax(0, 1fr) auto; gap: 12px; align-items: center; }
  .pic { background: linear-gradient(#bfe0fb, #e9f5ee); border-radius: 14px; padding: 8px 0; overflow: hidden; } .pic :global(svg) { width: 125%; margin-left: -12%; }
  .info { display: flex; flex-direction: column; gap: 3px; font-size: 14px; color: #3d4a47; } .info b { font-size: 17px; color: #0d2a1b; } .r { font-weight: 700; color: #14602b; }
  .buy { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; } .buy strong { color: #14602b; font-size: 19px; }
  .buy a { background: #f57c10; color: #fff; font-weight: 700; padding: 10px 18px; border-radius: 30px; }
  .empty { text-align: center; color: #6b7a77; margin-top: 30px; }
</style>
