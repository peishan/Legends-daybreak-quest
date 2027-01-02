const CACHE="aurelune-journey-v23.12";
const CORE=[
  "./",
  "./index.html",
  "./css/daybreak.css?v=20261025-15.0",
  "./css/adventure.css?v=20261025-15.0",
  "./css/rpg.css?v=20261025-16.0",
  "./css/aurelune.css?v=20270101-22.4",
  "./assets/ui/aurelune-splash.webp",
  "./assets/ui/aurelune-splash-arc4.webp",
  "./assets/characters/portraits/san-neutral.webp",
  "./assets/characters/portraits/joel-neutral.webp",
  "./assets/characters/portraits/aisyah-neutral.webp",
  "./assets/characters/portraits/mez-neutral.webp",
  "./assets/characters/portraits/eliz-neutral.webp",
  "./assets/characters/portraits/senedra-neutral.webp",
  "./assets/characters/portraits/zaki-neutral.webp",
  "./assets/characters/portraits/soel-neutral.webp",
  "./assets/maps/home-lands.webp",
  "./assets/maps/reaches.webp",
  "./assets/maps/heights.webp",
  "./assets/maps/beyond.webp",
  "./battle-prototype/assets/bg-cavern.webp",
  "./battle-prototype/assets/bg-coast.webp",
  "./battle-prototype/assets/bg-forest-road.webp",
  "./battle-prototype/assets/bg-forest.webp",
  "./battle-prototype/assets/bg-highlands.webp",
  "./battle-prototype/assets/bg-mountain.webp",
  "./battle-prototype/assets/bg-ruins.webp",
  "./battle-prototype/assets/drake.png",
  "./battle-prototype/assets/enemy-bramble-beast.png",
  "./battle-prototype/assets/enemy-crab.png",
  "./battle-prototype/assets/enemy-golem.png",
  "./battle-prototype/assets/enemy-guardian.png",
  "./battle-prototype/assets/enemy-shadowwisps.png",
  "./battle-prototype/assets/enemy-wolf.png",
  "./battle-prototype/assets/joel-attack.png",
  "./battle-prototype/assets/joel-idle.png",
  "./battle-prototype/assets/san-attack.png",
  "./battle-prototype/assets/san-idle.png",
  "./battle-prototype/assets/wisp.png",
  "./assets/battle/forest.webp",
  "./assets/battle/ruins.webp",
  "./assets/battle/cave.webp",
  "./assets/battle/mountain.webp",
  "./assets/battle/shore.webp",
  "./assets/battle/night.webp",
  "./assets/enemies/blob.webp",
  "./assets/enemies/serpent.webp",
  "./assets/enemies/drake.webp",
  "./assets/enemies/imp.webp",
  "./assets/enemies/wisp.webp",
  "./assets/enemies/ghost.webp",
  "./assets/enemies/golem.webp",
  "./assets/party/san-idle.webp",
  "./assets/party/joel-idle.webp",
  "./assets/party/aisyah-idle.webp",
  "./assets/party/mez-idle.webp",
  "./assets/party/eliz-idle.webp",
  "./assets/party/senedra-idle.webp",
  "./assets/party/zaki-idle.webp",
  "./assets/party/soel-idle.webp",
  "./assets/party/san-attack.webp",
  "./assets/party/joel-attack.webp",
  "./assets/party/aisyah-attack.webp",
  "./assets/party/mez-attack.webp",
  "./assets/party/senedra-attack.webp",
  "./assets/camp/camp-day.webp",
  "./assets/camp/camp-dusk.webp",
  "./assets/camp/camp-night.webp",
  "./assets/fonts/nunito-latin-400-normal.woff2",
  "./assets/fonts/nunito-latin-700-normal.woff2",
  "./assets/fonts/nunito-latin-800-normal.woff2",
  "./assets/fonts/cinzel-latin-600-normal.woff2",
  "./assets/fonts/cinzel-latin-700-normal.woff2",
  "./js/commissions.js?v=20270101-23.8",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/icons/aurelune-192.png",
  "./assets/icons/aurelune-512.png",
  "./assets/icons/aurelune-maskable-512.png",
  "./assets/icons/aurelune-apple-180.png",
  "./assets/icons/aurelune-favicon-32.png",
  "./js/journey.js?v=20270101-23.10",
  "./js/rpg.js?v=20270101-22.4",
  "./js/rpg2.js?v=20270101-23.12",
  "./js/rpg3.js?v=20261227-19.5.4.3.2.1.0.9.4",
  "./js/rpg4.js?v=20261025-16.3",
  "./js/expansion.js?v=20261227-18.3.0.0",
  "./js/worldmap.js?v=20261226-17.9",
  "./js/chapters.js?v=20270101-23.8",
  "./js/app.js?v=20270101-23.11",
  "./manifest.json"
];

const AUDIO=["./assets/audio/bgm-camp.mp3","./assets/audio/bgm-kingdom.mp3","./assets/audio/bgm-reading.mp3","./assets/audio/bgm-battle.mp3","./assets/audio/bgm-battle-dark.mp3","./assets/audio/bgm-gentle.mp3"];
/* Audio needs byte-range answers (Safari asks for them), so serve cached files as 206 when a Range header is present. */
async function audioResponse(req) {
  const cache = await caches.open(CACHE);
  let res = await cache.match(req.url);
  if (!res) { const net = await fetch(req.url); if (net.ok && net.status === 200) cache.put(req.url, net.clone()); res = net; }
  const range = req.headers.get("range");
  if (!range || res.status !== 200) return res;
  const buf = await res.clone().arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) return res;
  const size = buf.byteLength, start = m[1] ? parseInt(m[1], 10) : 0, end = m[2] ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE).then(() => Promise.allSettled(AUDIO.map(u => cache.add(u)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && url.pathname.includes("/assets/audio/")) { event.respondWith(audioResponse(event.request)); return; }
  const isAppAsset = url.origin === self.location.origin &&
    (url.pathname.endsWith("/") || url.pathname.endsWith("index.html") || url.pathname.endsWith("app.js") || url.pathname.endsWith("expansion.js") || url.pathname.endsWith("chapters.js") || url.pathname.endsWith("journey.js") || url.pathname.endsWith("commissions.js") || url.pathname.endsWith("worldmap.js") || url.pathname.endsWith("rpg.js") || url.pathname.endsWith("rpg2.js") || url.pathname.endsWith("rpg3.js") || url.pathname.endsWith("rpg4.js") || url.pathname.endsWith("rpg.css") || url.pathname.endsWith("aurelune.css") || url.pathname.endsWith("daybreak.css") || url.pathname.endsWith("adventure.css"));

  if (isAppAsset) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request).then(cached => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }))
  );
});
