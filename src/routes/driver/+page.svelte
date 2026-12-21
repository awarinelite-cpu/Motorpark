<script>
  import DriverShell from '$lib/components/DriverShell.svelte';
  import GreenBus from '$lib/components/GreenBus.svelte';
  import DateBar from '$lib/components/DateBar.svelte';
  import { me, myBookings, myTrips, STEPS } from '$lib/driverData';
  import { localDate, fmtDate } from '$lib/adminData';
  import { destName } from '$lib/routes';
  import { naira } from '$lib/data';
  import { db } from '$lib/firebase';
  import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

  let date = $state(localDate());
  let busy = $state(false);
  let err = $state('');

  let p = $derived($me.profile);
  let list = $derived($myBookings.filter((b) => b.date === date && b.status !== 'cancelled'));
  let seats = $derived(list.reduce((s, b) => s + b.seats.length, 0));
  let cap = $derived(p?.seats ?? 18);
  let boarded = $derived(list.filter((b) => b.boarded).reduce((s, b) => s + b.seats.length, 0));
  let collected = $derived(list.filter((b) => b.status === 'paid').reduce((s, b) => s + b.total, 0));
  let due = $derived(list.filter((b) => b.status === 'pending').reduce((s, b) => s + b.total, 0));
  let status = $derived($myTrips[date]?.status ?? 'scheduled');
  let idx = $derived(STEPS.findIndex(([id]) => id === status));
  const ACTIONS = { scheduled: 'Start Boarding', boarding: 'Depart Lagos', departed: 'Mark Arrived' };
  let isToday = $derived(date === localDate());
  let title = $derived(p?.name ? `Hello, ${p.name.split(' ')[0]} 👋` : 'Hello 👋');

  async function setStatus(next) {
    err = ''; busy = true;
    try { await setDoc(doc(db, 'trips', `${$me.uid}_${date}`), { driverId: $me.uid, date, status: next, updatedAt: serverTimestamp() }, { merge: true }); }
    catch { err = 'Could not update the trip status. Check your connection.'; }
    busy = false;
  }
</script>

<DriverShell {title} sub={p ? `Lagos → ${destName(p.destination)}${p.plate ? ' • ' + p.plate : ''}` : ''}>
  <DateBar bind:date />

  <div class="d-card trip">
    <div class="bus"><GreenBus /></div>
    <h2><span>{isToday ? 'Today' : fmtDate(date)}'s trip</span><span class="d-pill" class:paid={status === 'arrived'}>{STEPS[idx]?.[1]}</span></h2>
    <p class="d-muted" style="margin:0">Lagos → {p ? destName(p.destination) : ''}</p>

    <ol>{#each STEPS as [id, label], i}<li class:done={i <= idx} class:now={i === idx}><i></i>{label}</li>{/each}</ol>

    {#if err}<p class="err">{err}</p>{/if}
    {#if ACTIONS[status]}
      <button class="d-btn" disabled={busy} onclick={() => setStatus(STEPS[idx + 1][0])}>{busy ? 'Updating…' : ACTIONS[status]}</button>
    {:else}<p class="done-msg">✓ Trip completed</p>{/if}
    {#if idx > 0}<button class="d-btn ghost sm undo" disabled={busy} onclick={() => setStatus(STEPS[idx - 1][0])}>Undo last step</button>{/if}
  </div>

  <div class="d-stats">
    <div class="d-stat"><small>Seats booked</small><b>{seats}/{cap}</b><div class="d-bar"><i style="width:{Math.min(100, (seats / cap) * 100)}%"></i></div></div>
    <div class="d-stat"><small>Boarded</small><b>{boarded}/{seats}</b></div>
    <div class="d-stat"><small>Cash collected</small><b>{naira(collected)}</b></div>
    <div class="d-stat warn"><small>Still to collect</small><b>{naira(due)}</b></div>
  </div>

  <div class="d-card">
    <h2>Passengers <a href="/driver/passengers?date={date}">See all →</a></h2>
    {#each [...list].sort((a, b) => a.seats[0] - b.seats[0]).slice(0, 4) as b (b.id)}
      <div class="row"><span class="seat">{b.seats.join(', ')}</span><div><b>{b.passengerName || b.passengerEmail || 'Passenger'}</b><small>{b.passengerPhone || ''}</small></div>
        <span class="d-pill {b.status}">{b.status === 'pending' ? 'Unpaid' : b.status}</span></div>
    {:else}<p class="d-empty">No passengers booked for this date yet.</p>{/each}
  </div>
</DriverShell>

<style>
  .trip { gap: 6px; } .bus { background: linear-gradient(#bfe0fb, #e9f5ee); border-radius: 16px; padding: 10px 0 0; display: flex; justify-content: center; margin-bottom: 4px; } .bus :global(svg) { width: 62%; }
  ol { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); padding: 0; margin: 8px 0; font-size: 12px; text-align: center; color: #8a928f; }
  li { display: flex; flex-direction: column; align-items: center; gap: 6px; position: relative; } li i { width: 18px; height: 18px; border-radius: 50%; background: #d6dad8; z-index: 1; }
  li::before { content: ''; position: absolute; top: 8px; right: 50%; width: 100%; height: 3px; background: #d6dad8; } li:first-child::before { display: none; }
  li.done { color: #14602b; font-weight: 700; } li.done i, li.done::before { background: #14602b; } li.now i { box-shadow: 0 0 0 5px #cfe9d6; }
  .err { color: #c0392b; margin: 0; font-weight: 600; font-size: 13px; } .done-msg { text-align: center; color: #14602b; font-weight: 800; margin: 4px 0; } .undo { align-self: center; }
  .row { display: grid; grid-template-columns: 54px 1fr auto; gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid #edf1ef; } .row:first-of-type { border-top: 0; }
  .row div { display: flex; flex-direction: column; min-width: 0; } .row small { color: #6b7a77; }
  .seat { background: #eaf6ee; color: #14602b; font-weight: 800; border-radius: 12px; text-align: center; padding: 8px 4px; font-size: 14px; }
</style>
