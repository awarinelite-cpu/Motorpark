<script>
  import { goto } from '$app/navigation';
  import { signOut } from 'firebase/auth';
  import { auth } from '$lib/firebase';
  import AppPage from '$lib/components/AppPage.svelte';
  const items = [['Profile', '/profile', '☺'], ['My Bookings', '/my-bookings', '▤'], ['Track Trip', '/trips', '⌖'], ['Wallet', '/wallet', '▣'], ['Support', '/support', '?']];
  const logout = async () => { await signOut(auth); goto('/login'); };
</script>

<AppPage title="More" back="/home" nav="more">
  <div class="list">
    {#each items as [l, href, ic]}<a {href}><i>{ic}</i>{l}<span>›</span></a>{/each}
  </div>
  <button onclick={logout}>Log out</button>
</AppPage>

<style>
  .list { background: #fff; border-radius: 22px; box-shadow: 0 4px 16px rgba(20,60,40,.1); overflow: hidden; }
  a { display: flex; align-items: center; gap: 14px; padding: 18px; font-size: 18px; font-weight: 600; border-bottom: 1px solid #edf1ef; } a:last-child { border: 0; }
  i { width: 38px; height: 38px; border-radius: 12px; background: #eaf6ee; color: #14602b; display: grid; place-items: center; font-style: normal; font-size: 18px; } a span { margin-left: auto; color: #8a928f; font-size: 22px; }
  button { background: #fff; border: 2px solid #c0392b; color: #c0392b; font-weight: 700; height: 52px; border-radius: 40px; }
</style>
