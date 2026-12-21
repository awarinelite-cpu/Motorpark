<script>
  import { goto } from '$app/navigation';
  import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
  import { db } from '$lib/firebase';
  import AppPage from '$lib/components/AppPage.svelte';
  import { user } from '$lib/session';

  let message = $state('');
  let sent = $state(false);
  let busy = $state(false);
  let error = $state('');
  const faqs = [
    ['How do I pay?', 'Pick your seats, then pay online with card, bank transfer or USSD. Your seats are reserved only after payment succeeds, and held for 15 minutes while you pay.'],
    ['Can I cancel a booking?', 'Unpaid seats can be released in My Bookings. To change or cancel a paid booking, send us a message here with your Booking ID.'],
    ['I paid but see no ticket', 'Open My Bookings. If it is not there within a few minutes, message us with your payment reference.'],
    ['Where does the bus go?', 'BusConnect runs from Lagos to Uzebba and Lagos to Sabo Gida Ora. Your driver sets the destination.']
  ];

  async function send(e) {
    e.preventDefault(); error = '';
    if (!$user) return goto('/login');
    busy = true;
    try {
      await addDoc(collection(db, 'supportMessages'), { uid: $user.uid, email: $user.email ?? '', name: $user.displayName ?? '', message: message.trim(), createdAt: serverTimestamp() });
      sent = true; message = '';
    } catch { error = 'Could not send your message. Try again.'; }
    busy = false;
  }
</script>

<AppPage title="Support" back="/home">
  <h2>Frequently asked</h2>
  {#each faqs as [q, a]}
    <details><summary>{q}</summary><p>{a}</p></details>
  {/each}

  <h2>Message us</h2>
  {#if sent}
    <p class="ok">Thanks! We've received your message.</p>
  {:else}
    <form onsubmit={send}>
      <textarea bind:value={message} rows="5" required minlength="5" placeholder="How can we help?"></textarea>
      {#if error}<p class="err">{error}</p>{/if}
      <button disabled={busy}>{busy ? 'Sending…' : 'Send Message'}</button>
    </form>
  {/if}
</AppPage>

<style>
  h2 { margin: 6px 2px 0; font-size: 20px; color: #0d2a1b; }
  details { background: #fff; border-radius: 16px; padding: 14px 16px; box-shadow: 0 3px 10px rgba(20,60,40,.07); } summary { font-weight: 700; cursor: pointer; } details p { margin: 8px 0 0; color: #3d4a47; }
  form { display: flex; flex-direction: column; gap: 10px; } textarea { border: 2px solid #e1e8e4; border-radius: 16px; padding: 14px; font: inherit; resize: vertical; }
  form button { background: #14602b; color: #fff; font-weight: 700; font-size: 17px; height: 54px; border-radius: 40px; } .err { color: #c0392b; margin: 0; } .ok { background: #e6f4ea; color: #14602b; padding: 16px; border-radius: 16px; font-weight: 600; margin: 0; }
</style>
