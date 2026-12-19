<script>
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import TabBar from '$lib/components/TabBar.svelte';
  import Bus from '$lib/components/Bus.svelte';
  const cats = [['Seats', '/search'], ['Whole Bus', '/search'], ['Companies', '/search'], ['More', '/search']];
</script>

<PhoneFrame>
  <div class="home">
    <header>
      <h2>Hello, Traveler 👋</h2>
      <p>Where do you want to go?</p>
      <a class="searchbar" href="/search"><span>⌕</span> Search destination…</a>
    </header>

    <section class="promo">
      <div>
        <h3>Up to 20% Off<br /><small>on Bus Bookings</small></h3>
        <a href="/search" class="book">Book Now</a>
      </div>
      <Bus width={140} color="#6a7cf0" />
    </section>

    <section class="cats">
      {#each cats as [c, href], i}
        <a {href}><i>{['◔', '▥', '▦', '•••'][i]}</i>{c}</a>
      {/each}
    </section>

    <section>
      <div class="row"><h3>Popular Routes</h3><a href="/search">See all ›</a></div>
      <a class="route" href="/search">
        <div class="img"><Bus width={110} /></div>
        <div class="info"><b>New York → Boston</b><span>$15 from</span></div>
      </a>
    </section>
  </div>
  <TabBar active="home" />
</PhoneFrame>

<style>
  .home { flex: 1; overflow-y: auto; }
  header { background: var(--navy); color: #fff; padding: 14px 18px 40px; }
  h2 { margin: 0; font-size: 17px; } header p { margin: 2px 0 12px; font-size: 12px; opacity: .8; }
  .searchbar { display: flex; gap: 8px; background: #fff; color: var(--muted); border-radius: 10px; padding: 12px; font-size: 13px; }
  .promo { margin: -26px 14px 0; background: linear-gradient(120deg, #4f46e5, #7a6cf5); color: #fff; border-radius: 14px; padding: 14px; display: flex; align-items: center; justify-content: space-between; }
  .promo h3 { margin: 0 0 10px; font-size: 18px; } .promo small { font-size: 12px; font-weight: 500; }
  .book { background: #fff; color: var(--primary); font-size: 11px; font-weight: 700; padding: 7px 12px; border-radius: 8px; }
  .cats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding: 18px 14px 6px; }
  .cats a { display: flex; flex-direction: column; align-items: center; font-size: 10px; gap: 6px; color: var(--navy); }
  .cats i { width: 46px; height: 46px; border-radius: 50%; background: var(--primary-soft); color: var(--primary); display: grid; place-items: center; font-style: normal; font-size: 18px; }
  section { padding: 0; } section:last-child { padding: 10px 14px; }
  .row { display: flex; justify-content: space-between; align-items: center; } .row h3 { margin: 8px 0; font-size: 15px; } .row a { color: var(--primary); font-size: 11px; }
  .route { display: block; border-radius: 12px; overflow: hidden; box-shadow: var(--shadow); }
  .img { background: linear-gradient(135deg, #c9d6ff, #8aa2f0); display: flex; justify-content: center; padding: 18px 0 6px; }
  .info { background: #fff; padding: 10px 12px; display: flex; justify-content: space-between; font-size: 13px; } .info span { color: var(--primary); font-weight: 700; }
</style>
