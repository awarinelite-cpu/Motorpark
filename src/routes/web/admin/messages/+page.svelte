<script>
  import AdminShell from '$lib/components/AdminShell.svelte';
  import { messages, ts, fmtDateTime } from '$lib/adminData';
  import { db } from '$lib/firebase';
  import { doc, updateDoc, deleteDoc } from 'firebase/firestore';

  let show = $state('open');
  let list = $derived(
    [...$messages].filter((m) => (show === 'all' ? true : show === 'open' ? !m.resolved : m.resolved))
      .sort((a, b) => (ts(b.createdAt)?.getTime() ?? Date.now()) - (ts(a.createdAt)?.getTime() ?? Date.now()))
  );
  const resolve = (m) => updateDoc(doc(db, 'supportMessages', m.id), { resolved: !m.resolved });
  const remove = (m) => confirm('Delete this message?') && deleteDoc(doc(db, 'supportMessages', m.id));
</script>

<AdminShell title="Messages" subtitle="Support messages from passengers">
  <div class="a-filters">
    <select bind:value={show}><option value="open">Open</option><option value="resolved">Resolved</option><option value="all">All</option></select>
  </div>
  {#each list as m (m.id)}
    <div class="a-panel">
      <h2><span>{m.name || m.email || 'Passenger'} <span class="a-muted" style="font-weight:500">{m.name && m.email ? '• ' + m.email : ''}</span></span>
        <span class="a-muted" style="font-weight:500;font-size:12px">{fmtDateTime(ts(m.createdAt))}</span></h2>
      <p style="margin:0 0 12px;white-space:pre-wrap">{m.message}</p>
      <div class="a-row">
        <button class="a-btn sm" onclick={() => resolve(m)}>{m.resolved ? 'Reopen' : 'Mark resolved'}</button>
        {#if m.email}<a class="a-btn ghost sm" href="mailto:{m.email}">Reply by email</a>{/if}
        <button class="a-btn danger sm" onclick={() => remove(m)}>Delete</button>
      </div>
    </div>
  {:else}
    <div class="a-panel"><p class="a-muted" style="margin:0">No {show === 'all' ? '' : show + ' '}messages.</p></div>
  {/each}
</AdminShell>
