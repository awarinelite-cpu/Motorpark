<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import TabBar from '$lib/components/TabBar.svelte';
  import Bus from '$lib/components/Bus.svelte';
  let tab = $state('Upcoming');
  const all = [
    { when: 'Upcoming', route: 'New York → Boston', date: 'Sat, Apr 26 • 10:00 AM', id: 'BG123456' },
    { when: 'Past', route: 'Boston → New York', date: 'Fri, Mar 14 • 08:30 AM', id: 'BG118204' }
  ];
  let shown = $derived(all.filter((b) => b.when === tab));
</script>

<PhoneFrame>
  <div class="page">
    <div class="top"><a href="/home">←</a><b>My Bookings</b></div>
    <div class="tabs">
      {#each ['Upcoming', 'Past'] as t}
        <button class:on={tab === t} onclick={() => (tab = t)}>{t}</button>
      {/each}
    </div>
    <div class="list">
      {#each shown as b}
        <div class="card">
          <div class="img"><Bus width={170} /></div>
          <div class="body">
            <b>{b.route}</b>
            <span>{b.date}</span>
            <small>Booking ID: #{b.id}</small>
            <div class="acts">
              <a href="/confirmation" class="view">View Ticket</a>
              {#if b.when === 'Upcoming'}<button class="cancel">Cancel</button>{/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
  <TabBar active="bookings" />
</PhoneFrame>

<style>
  .page { flex: 1; background: var(--bg); }
  .top { display: flex; gap: 22px; padding: 10px 16px; background: #fff; font-size: 14px; }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 12px 14px; }
  .tabs button { padding: 9px; border-radius: 8px; background: #fff; color: var(--muted); font-weight: 600; font-size: 13px; }
  .tabs .on { background: var(--primary-soft); color: var(--primary); }
  .list { padding: 0 14px; }
  .card { background: #fff; border-radius: 12px; overflow: hidden; box-shadow: var(--shadow); }
  .img { background: linear-gradient(#9db5f5, #dfe8ff); display: flex; justify-content: center; padding: 14px 0 0; }
  .body { padding: 12px; display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
  .body span { color: var(--muted); font-size: 12px; } small { color: var(--muted); }
  .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
  .view { background: var(--primary-soft); color: var(--primary); font-weight: 700; text-align: center; padding: 8px; border-radius: 8px; font-size: 12px; }
  .cancel { background: #fff; border: 1px solid var(--primary); color: var(--primary); border-radius: 8px; font-weight: 700; font-size: 12px; }
</style>
