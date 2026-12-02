/* Museum game start-preview service worker (Hagar Dec 2: offline play).
 * Strategy:
 *  - install: precache ONLY the shell (index/css/js/fonts/title art) so install
 *    never competes with the game's own first load on her slow network.
 *  - fetch: cache-first for same-origin GETs (game assets never change per URL;
 *    the page ships cache-busted URLs like ?v=N which become new cache entries).
 *  - warmup: after the game's loader finishes, the page posts {type:'warmup'}
 *    and we fetch every remaining asset in small batches, in idle time.
 *  - CACHE version is bumped per deploy so updates roll out cleanly.
 */
const CACHE = 'museum-sp-83752d3aaa';
const CORE = [
  './',
  'index.html',
  'main.css',
  'main.js',
  'manifest.json',
  'assets/fonts/cairo-400.woff2',
  'assets/fonts/cairo-700.woff2',
  'assets/fonts/cairo-900.woff2',
  'assets/fonts/cairo.css',
  'assets/img/bg-start.jpg',
];
/* filled by gen step: every remaining asset under assets/ */
const REST = ["assets/audio/1-start-theme-v2.mp3", "assets/audio/2-transition-tick-wood.mp3", "assets/audio/3-success-mallets.mp3", "assets/audio/aunt-cola-try.mp3", "assets/audio/aunt-concl-acid2.mp3", "assets/audio/aunt-concl-base2.mp3", "assets/audio/aunt-concl-hcl.mp3", "assets/audio/aunt-concl-neutral2.mp3", "assets/audio/aunt-evap1.mp3", "assets/audio/aunt-evap2.mp3", "assets/audio/aunt-evap3b.mp3", "assets/audio/aunt-gas-concl.mp3", "assets/audio/aunt-gas-hold2.mp3", "assets/audio/aunt-gas-q.mp3", "assets/audio/aunt-lab.mp3", "assets/audio/aunt-leak-concl.mp3", "assets/audio/aunt-leak-intro2.mp3", "assets/audio/aunt-mumtaz.mp3", "assets/audio/aunt-mural-intro.mp3", "assets/audio/aunt-mural-lab.mp3", "assets/audio/aunt-natron-q.mp3", "assets/audio/aunt-natron1.mp3", "assets/audio/aunt-natron3b.mp3", "assets/audio/aunt-powder-predict2.mp3", "assets/audio/aunt-predict-hcl.mp3", "assets/audio/aunt-predict-lemon.mp3", "assets/audio/aunt-predict-salt.mp3", "assets/audio/aunt-predict-soap.mp3", "assets/audio/aunt-res-neutral-examples2.mp3", "assets/audio/aunt-res-neutral.mp3", "assets/audio/aunt-safety-taste.mp3", "assets/audio/aunt-safety-touch.mp3", "assets/audio/aunt-safety1.mp3", "assets/audio/aunt-sep-bravo.mp3", "assets/audio/aunt-sep-q.mp3", "assets/audio/aunt-sep-wrong.mp3", "assets/audio/aunt-wait.mp3", "assets/audio/aunt-why-heat.mp3", "assets/audio/aunt-win.mp3", "assets/audio/aunt-wrong-order.mp3", "assets/audio/hassan-1s.mp3", "assets/audio/hassan-2l.mp3", "assets/audio/intro-aunt.mp3", "assets/audio/intro-layla.mp3", "assets/audio/intro-narr.mp3", "assets/audio/intro-player.mp3", "assets/audio/intro-robo.mp3", "assets/audio/intro-zain.mp3", "assets/audio/layla-base.mp3", "assets/audio/layla-cafe-ok.mp3", "assets/audio/layla-cafe1.mp3", "assets/audio/layla-cafe5.mp3", "assets/audio/layla-counter-pour.mp3", "assets/audio/layla-decision-q.mp3", "assets/audio/layla-evap-more.mp3", "assets/audio/layla-litmus-both.mp3", "assets/audio/layla-map.mp3", "assets/audio/layla-mural4.mp3", "assets/audio/layla-mural5.mp3", "assets/audio/layla-natron-wrong2.mp3", "assets/audio/layla-solve-ok2.mp3", "assets/audio/narr-end.mp3", "assets/audio/zain-acid.mp3", "assets/audio/zain-cafe3.mp3", "assets/audio/zain-cafe4.mp3", "assets/audio/zain-cola-ask.mp3", "assets/audio/zain-flame.mp3", "assets/audio/zain-map.mp3", "assets/audio/zain-mural2.mp3", "assets/audio/zain-mural3b.mp3", "assets/audio/zain-none.mp3", "assets/audio/zain-nudge2.mp3", "assets/audio/zain-powder-q.mp3", "assets/audio/zain-res-acid-wow.mp3", "assets/audio/zain-res-base-magic.mp3", "assets/audio/zain-res-neutral-where.mp3", "assets/audio/zain-thirsty.mp3", "assets/img/1-cup-sugar-before.webp", "assets/img/10-litmus-salt-nochange.webp", "assets/img/2-cup-sugar-after.webp", "assets/img/3-cup-salt-before.webp", "assets/img/4-cup-salt-after.webp", "assets/img/5-cup-soap-before.webp", "assets/img/6-cup-soap-after.webp", "assets/img/6-litmus-lemon-before.webp", "assets/img/7-litmus-lemon-after.webp", "assets/img/7-litmus-neutral.webp", "assets/img/8-litmus-acid.webp", "assets/img/8-litmus-soap-before.webp", "assets/img/9-litmus-base.webp", "assets/img/9-litmus-soap-after.webp", "assets/img/armL.webp", "assets/img/armR.webp", "assets/img/aunt-armL.webp", "assets/img/aunt-armR.webp", "assets/img/aunt-head.webp", "assets/img/aunt-head2.webp", "assets/img/aunt-legL.webp", "assets/img/aunt-legR.webp", "assets/img/aunt-torso.webp", "assets/img/b-armL-1.webp", "assets/img/b-armL-2.webp", "assets/img/b-armL-3.webp", "assets/img/b-armL-4.webp", "assets/img/b-armR-1.webp", "assets/img/b-armR-2.webp", "assets/img/b-armR-3.webp", "assets/img/b-armR-4.webp", "assets/img/b-cap-gog.webp", "assets/img/b-cap-nog.webp", "assets/img/b-legL-1.webp", "assets/img/b-legL-2.webp", "assets/img/b-legL-3.webp", "assets/img/b-legL-4.webp", "assets/img/b-legR-1.webp", "assets/img/b-legR-2.webp", "assets/img/b-legR-3.webp", "assets/img/b-legR-4.webp", "assets/img/b-short-gog.webp", "assets/img/b-short-nog.webp", "assets/img/b-torso-1.webp", "assets/img/b-torso-2.webp", "assets/img/b-torso-3.webp", "assets/img/b-torso-4.webp", "assets/img/bg-aunt.jpg", "assets/img/bg-cafe.jpg", "assets/img/bg-lab.jpg", "assets/img/bg-layla.jpg", "assets/img/bg-map.jpg", "assets/img/bg-mural-fixed.jpg", "assets/img/bg-mural.jpg", "assets/img/bg-natron.jpg", "assets/img/bg-player.jpg", "assets/img/bg-robo.jpg", "assets/img/bg-zain.jpg", "assets/img/boy-armL.webp", "assets/img/boy-armR.webp", "assets/img/boy-head.webp", "assets/img/boy-head2.webp", "assets/img/boy-legL.webp", "assets/img/boy-legR.webp", "assets/img/boy-torso.webp", "assets/img/g-armL-1.webp", "assets/img/g-armL-2.webp", "assets/img/g-armL-3.webp", "assets/img/g-armL-4.webp", "assets/img/g-armR-1.webp", "assets/img/g-armR-2.webp", "assets/img/g-armR-3.webp", "assets/img/g-armR-4.webp", "assets/img/g-hair-gog.webp", "assets/img/g-hair-nog.webp", "assets/img/g-hijab-gog.webp", "assets/img/g-hijab-nog.webp", "assets/img/g-torso-1.webp", "assets/img/g-torso-2.webp", "assets/img/g-torso-3.webp", "assets/img/g-torso-4.webp", "assets/img/glass-hcl.webp", "assets/img/glass-leak.webp", "assets/img/glass-lemon.webp", "assets/img/glass-salt.webp", "assets/img/glass-soap.webp", "assets/img/hassan-head.webp", "assets/img/hassan.webp", "assets/img/head.webp", "assets/img/head2.webp", "assets/img/layla-armL.webp", "assets/img/layla-armR.webp", "assets/img/layla-head.webp", "assets/img/layla-head2.webp", "assets/img/layla-legL.webp", "assets/img/layla-legR.webp", "assets/img/layla-torso.webp", "assets/img/legL.webp", "assets/img/legR.webp", "assets/img/spr-b-cap-gog-0.webp", "assets/img/spr-b-cap-gog-1.webp", "assets/img/spr-b-cap-gog-2.webp", "assets/img/spr-b-cap-gog-3.webp", "assets/img/spr-b-cap-gog-4.webp", "assets/img/spr-b-cap-nog-0.webp", "assets/img/spr-b-cap-nog-1.webp", "assets/img/spr-b-cap-nog-2.webp", "assets/img/spr-b-cap-nog-3.webp", "assets/img/spr-b-cap-nog-4.webp", "assets/img/spr-b-short-gog-0.webp", "assets/img/spr-b-short-gog-1.webp", "assets/img/spr-b-short-gog-2.webp", "assets/img/spr-b-short-gog-3.webp", "assets/img/spr-b-short-gog-4.webp", "assets/img/spr-b-short-nog-0.webp", "assets/img/spr-b-short-nog-1.webp", "assets/img/spr-b-short-nog-2.webp", "assets/img/spr-b-short-nog-3.webp", "assets/img/spr-b-short-nog-4.webp", "assets/img/spr-g-hair-gog-0.webp", "assets/img/spr-g-hair-gog-1.webp", "assets/img/spr-g-hair-gog-2.webp", "assets/img/spr-g-hair-gog-3.webp", "assets/img/spr-g-hair-gog-4.webp", "assets/img/spr-g-hair-nog-0.webp", "assets/img/spr-g-hair-nog-1.webp", "assets/img/spr-g-hair-nog-2.webp", "assets/img/spr-g-hair-nog-3.webp", "assets/img/spr-g-hair-nog-4.webp", "assets/img/spr-g-hijab-gog-0.webp", "assets/img/spr-g-hijab-gog-1.webp", "assets/img/spr-g-hijab-gog-2.webp", "assets/img/spr-g-hijab-gog-3.webp", "assets/img/spr-g-hijab-gog-4.webp", "assets/img/spr-g-hijab-nog-0.webp", "assets/img/spr-g-hijab-nog-1.webp", "assets/img/spr-g-hijab-nog-2.webp", "assets/img/spr-g-hijab-nog-3.webp", "assets/img/spr-g-hijab-nog-4.webp", "assets/img/torso.webp", "assets/img/zain-armL.webp", "assets/img/zain-armR.webp", "assets/img/zain-fore.webp", "assets/img/zain-head.webp", "assets/img/zain-head2.webp", "assets/img/zain-legL.webp", "assets/img/zain-legR.webp", "assets/img/zain-torso.webp"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (!u.pathname.startsWith(new URL('./', location.href).pathname)) return;
  /* navigations: network-first so a new deploy is picked up online; the cache
   * fallback is what makes offline launches work. Assets stay cache-first:
   * they are the bulk of the 8.4MB and only change with a deploy, which also
   * ships a new CACHE name (old caches are deleted on activate). */
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./', copy));
          }
          return res;
        })
        .catch(() => caches.match('./').then((hit) => hit || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: false }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      });
    })
  );
});

let warming = false;
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'warmup' || warming) return;
  warming = true;
  const scope = new URL('./', location.href).pathname;
  /* e.waitUntil keeps the worker alive for the whole warm-up: a setTimeout
   * chain lets the browser kill an idle SW mid-loop (seen: stalled at 178/233). */
  const run = (async () => {
    for (let i = 0; i < REST.length; i += 4) {
      const batch = REST.slice(i, i + 4);
      await Promise.all(
        batch.map((p) =>
          caches.open(CACHE).then((c) =>
            c.match(scope + p).then((hit) => (hit ? null : c.add(scope + p).catch(() => null)))
          )
        )
      );
      await new Promise((r) => setTimeout(r, 250));
    }
  })();
  if (e.waitUntil) e.waitUntil(run);
});
