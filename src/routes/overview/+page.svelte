<script>
  const mobile = [
    ['1', 'Splash Screen', '/splash'],
    ['2', 'Sign Up / Login', '/login'],
    ['3', 'Home Screen', '/home'],
    ['4', 'Search & Filter', '/search'],
    ['5', 'Booking Details', '/booking'],
    ['6', 'Payment', '/payment'],
    ['7', 'Confirmation', '/confirmation'],
    ['8', 'My Bookings', '/my-bookings']
  ];
  const web = [
    ['1', 'User Dashboard', '/web/user'],
    ['2', 'Operator Dashboard', '/web/operator'],
    ['3', 'Admin Dashboard', '/web/admin'],
    ['4', 'Responsive Design', '/web/responsive']
  ];
</script>

<main>
  <h1>BusGo <small>Book buses, ride comfortably!</small></h1>
  <h2>Mobile App – User Journey</h2>
  <div class="grid">
    {#each mobile as [n, t, href]}
      <a {href}><b>{n}</b>{t}</a>
    {/each}
  </div>
  <h2>Web Platform – For Users, Operators &amp; Admin</h2>
  <div class="grid">
    {#each web as [n, t, href]}
      <a {href}><b>{n}</b>{t}</a>
    {/each}
  </div>
</main>

<style>
  main { max-width: 960px; margin: 0 auto; padding: 40px 20px; }
  h1 { margin: 0 0 24px; } h1 small { font-size: 15px; color: var(--muted); font-weight: 500; margin-left: 10px; }
  h2 { margin: 28px 0 12px; font-size: 18px; color: var(--navy); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
  a { background: #fff; border-radius: 12px; padding: 16px; display: flex; align-items: center; gap: 12px; box-shadow: var(--shadow); font-weight: 600; }
  a:hover { outline: 2px solid var(--primary); }
  b { background: var(--primary); color: #fff; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 13px; }
</style>
