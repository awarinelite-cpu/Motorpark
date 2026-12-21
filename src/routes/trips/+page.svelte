<script>
  import { goto } from '$app/navigation';
  import AppPage from '$lib/components/AppPage.svelte';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import { destName } from '$lib/routes';
  import { listenMyBookings } from '$lib/data';
  import { db } from '$lib/firebase';
  import { doc, onSnapshot } from 'firebase/firestore';
  import { user } from '$lib/session';

  let all = $state([]);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const steps = [['scheduled', 'Scheduled'], ['boarding', 'Boarding'], ['departed', 'Departed'], ['arrived', 'Arrived']];
  const hints = { scheduled: 'Your driver has not started boarding yet.', boarding: 'Boarding has started. Please be at the park now.', departed: 'The bus has left Lagos and is on its way.', arrived: 'The bus has arrived at the destination.' };
  let live = $state({}); // `${driverId}_${date}` -> status

  $effect(() => {
    if ($user === null) goto('/login');
    if ($user) return listenMyBookings($user.uid, (l) => (all = l));
  });
  $effect(() => {
    const offs = trips.map((t) => { const id = `${t.driverId}_${t.date}`; return onSnapshot(doc(db, 'trips', id), (d) => (live = { ...live, [id]: d.data()?.status ?? 'scheduled' }), () => {}); });
    return () => offs.forEach((f) => f());
  });
  const stepOf = (t) => Math.max(0, steps.findIndex(([id]) => id === (live[`${t.driverId}_${t.date}`] ?? 'scheduled')));
  let trips = $derived(all.filter((b) => b.status !== 'cancelled' && b.date >= today).sort((a, b) => (a.date > b.date ? 1 : -1)));
</script>

<AppPage title="Track Trip" nav="trips">
  {#each trips as t (t.id)}
    <div class="card">
      <div class="pic"><GreenBus /></div>
      <b>Lagos → {destName(t.destination)}</b>
      <span>{t.date} • Driver: {t.driverName} • Seat{t.seats.length > 1 ? 's' : ''} {t.seats.join(', ')}</span>
      <ol>{#each steps as [id, s], i}<li class:done={i <= stepOf(t)} class:now={i === stepOf(t)}><i></i>{s}</li>{/each}</ol>
      <small>{hints[steps[stepOf(t)][0]]}</small>
    </div>
  {:else}
    <p class="empty">No upcoming trips to track.</p>
    <a class="btn" href="/home">Book a Trip</a>
  {/each}
</AppPage>

<style>
  .card { background: #fff; border-radius: 22px; padding: 14px; box-shadow: 0 4px 16px rgba(20,60,40,.1); display: flex; flex-direction: column; gap: 6px; }
  .pic { background: linear-gradient(#bfe0fb, #e9f5ee); border-radius: 14px; padding: 10px 0 0; display: flex; justify-content: center; } .pic :global(svg) { width: 70%; }
  b { font-size: 20px; color: #14602b; } span { color: #3d4a47; font-size: 14px; }
  ol { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); padding: 0; margin: 10px 0 2px; font-size: 12px; text-align: center; color: #8a928f; }
  li { display: flex; flex-direction: column; align-items: center; gap: 6px; } li i { width: 16px; height: 16px; border-radius: 50%; background: #d6dad8; } li.done { color: #14602b; font-weight: 700; } li.done i { background: #14602b; } li.now i { box-shadow: 0 0 0 4px #cfe9d6; }
  small { color: #6b7a77; } .empty { text-align: center; color: #6b7a77; margin-top: 30px; }
  .btn { background: #f57c10; color: #fff; text-align: center; font-weight: 700; padding: 15px; border-radius: 40px; }
</style>
