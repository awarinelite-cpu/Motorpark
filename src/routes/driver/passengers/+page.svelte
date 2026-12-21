<script>
  import { page } from '$app/stores';
  import DriverShell from '$lib/components/DriverShell.svelte';
  import DateBar from '$lib/components/DateBar.svelte';
  import { me, myBookings } from '$lib/driverData';
  import { localDate } from '$lib/adminData';
  import { naira } from '$lib/data';
  import { db } from '$lib/firebase';
  import { doc, updateDoc } from 'firebase/firestore';

  let date = $state($page.url.searchParams.get('date') ?? localDate());
  let busy = $state('');
  let msg = $state('');

  let list = $derived($myBookings.filter((b) => b.date === date && b.status !== 'cancelled').sort((a, b) => a.seats[0] - b.seats[0]));
  let seats = $derived(list.reduce((s, b) => s + b.seats.length, 0));
  let due = $derived(list.filter((b) => b.status === 'pending').reduce((s, b) => s + b.total, 0));
  let wa = (n) => { const d = (n ?? '').replace(/\D/g, ''); return d ? 'https://wa.me/' + (d.startsWith('0') ? '234' + d.slice(1) : d) : ''; };

  async function patch(b, data) { busy = b.id; msg = ''; try { await updateDoc(doc(db, 'bookings', b.id), data); } catch { msg = 'Could not save. Check your connection.'; } busy = ''; }
  const board = (b) => patch(b, { boarded: !b.boarded });
  const collect = (b) => confirm(`Confirm you received ${naira(b.total)} from ${b.passengerName || 'this passenger'}?`) && patch(b, { status: 'paid' });
</script>

<DriverShell title="Passengers" sub="{seats} seat{seats === 1 ? '' : 's'} booked • {naira(due)} to collect">
  <DateBar bind:date />
  {#if msg}<p class="err">{msg}</p>{/if}

  {#each list as b (b.id)}
    <div class="d-card" class:boarded={b.boarded}>
      <div class="top">
        <span class="seat">{b.seats.join(', ')}</span>
        <div class="who"><b>{b.passengerName || b.passengerEmail || 'Passenger'}</b><small>{b.seats.length} seat{b.seats.length > 1 ? 's' : ''} • #{b.ref}</small></div>
        <span class="d-pill {b.status}">{b.status === 'pending' ? 'Unpaid' : 'Paid'}</span>
      </div>
      <div class="amt"><span class="d-muted">Fare</span><b>{naira(b.total)}</b></div>
      {#if b.passengerPhone}
        <div class="call">
          <a class="d-btn green sm" href="tel:{b.passengerPhone}">📞 Call</a>
          {#if wa(b.passengerPhone)}<a class="d-btn ghost sm" href={wa(b.passengerPhone)} target="_blank" rel="noopener">WhatsApp</a>{/if}
          <span class="d-muted ph">{b.passengerPhone}</span>
        </div>
      {/if}
      <div class="acts">
        <button class="d-btn sm" class:ghost={b.boarded} disabled={busy === b.id} onclick={() => board(b)}>{b.boarded ? '✓ Boarded' : 'Mark boarded'}</button>
        {#if b.status === 'pending'}<button class="d-btn green sm" disabled={busy === b.id} onclick={() => collect(b)}>Cash received</button>{/if}
      </div>
    </div>
  {:else}
    <p class="d-empty">No passengers booked for this date.</p>
  {/each}
</DriverShell>

<style>
  .top { display: grid; grid-template-columns: 56px 1fr auto; gap: 10px; align-items: center; }
  .seat { background: #eaf6ee; color: #14602b; font-weight: 800; border-radius: 14px; text-align: center; padding: 12px 4px; font-size: 16px; }
  .who { display: flex; flex-direction: column; min-width: 0; } .who b { font-size: 17px; } .who small { color: #6b7a77; }
  .amt { display: flex; justify-content: space-between; border-top: 1px solid #edf1ef; padding-top: 8px; } .amt b { color: #14602b; }
  .call { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; } .ph { font-size: 13px; margin-left: auto; }
  .acts { display: flex; gap: 8px; flex-wrap: wrap; } .acts :global(.d-btn) { flex: 1; }
  .boarded { outline: 2px solid #1f9d3a; } .err { color: #c0392b; font-weight: 600; margin: 0; }
</style>
