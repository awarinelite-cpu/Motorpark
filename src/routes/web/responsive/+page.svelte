<main>
  <h1>Responsive Design</h1>
  <p>The same BusGo platform adapts from desktop to mobile.</p>
  <div class="stage">
    <div class="laptop">
      <div class="lid"><iframe title="Desktop view" src="/web/user"></iframe></div>
      <div class="base"></div>
    </div>
    <div class="phone"><iframe title="Mobile view" src="/web/user"></iframe></div>
  </div>
</main>

<style>
  main { max-width: 1000px; margin: 0 auto; padding: 36px 20px; text-align: center; }
  h1 { margin: 0 0 6px; } p { color: var(--muted); margin: 0 0 28px; }
  .stage { position: relative; display: inline-block; }
  .laptop .lid { width: 720px; height: 440px; border: 10px solid #12162b; border-radius: 14px 14px 0 0; overflow: hidden; background: #fff; }
  .laptop iframe { width: 1280px; height: 782px; border: 0; transform: scale(.5625); transform-origin: top left; }
  .base { height: 14px; width: 800px; margin-left: -40px; background: linear-gradient(#cfd3e2, #aeb3c8); border-radius: 0 0 16px 16px; }
  .phone { position: absolute; right: -70px; bottom: -10px; width: 160px; height: 320px; border: 6px solid #12162b; border-radius: 24px; overflow: hidden; background: #fff; box-shadow: 0 16px 30px rgba(0,0,0,.3); }
  .phone iframe { width: 390px; height: 780px; border: 0; transform: scale(.41); transform-origin: top left; }
  @media (max-width: 860px) { .laptop .lid { width: 92vw; } .stage { display: block; } .phone { display: none; } .base { width: 100%; margin: 0; } }
</style>
