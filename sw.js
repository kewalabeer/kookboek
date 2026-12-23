// Kookboek service worker: app offline bewaren, recepten verversen als er internet is.
const CACHE = 'kookboek-v11';
const FOTOS = 'kookboek-fotos'; // productfoto's van de boodschappenlijst, blijven bij een update staan
const SHELL = [
  './',
  'index.html',
  'recepten.json',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'fonts/baloo-2-latin-500-normal.woff2',
  'fonts/baloo-2-latin-700-normal.woff2',
  'fonts/baloo-2-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// App-versies tot en met v9 verversen zichzelf niet als ze op de achtergrond open blijven staan.
// Die laden we vanaf hier opnieuw, behalve als er een recept openstaat (dan staat er iets achter de #).
const ververs = c => { if (c && !new URL(c.url).hash) c.navigate(c.url).catch(() => {}); };

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(async keys => {
      const oud = keys.some(k => +(k.match(/^kookboek-v(\d+)$/) || [])[1] < 10);
      await Promise.all(keys.filter(k => k !== CACHE && k !== FOTOS).map(k => caches.delete(k)));
      await self.clients.claim();
      // Niet op navigate wachten: die wacht zelf op het einde van activate.
      if (oud) self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(ververs));
    })
  );
});

// Eerst netwerk, altijd vers gecontroleerd (zodat nieuwe recepten en app-updates samen binnenkomen), anders de bewaarde versie.
self.addEventListener('fetch', e => {
  // Productfoto's: eerst de bewaarde versie, anders ophalen en bewaren.
  if (e.request.method === 'GET' && e.request.url.startsWith('https://upload.wikimedia.org/')) {
    e.respondWith(caches.open(FOTOS).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }))));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = new URL(e.request.url);
  // De app vraagt sinds v10 om recepten.json?app. Zonder ?app is het een oude app die nog openstaat.
  if (url.pathname.endsWith('/recepten.json') && !url.search && e.clientId) e.waitUntil(self.clients.get(e.clientId).then(ververs));
  url.search = '';
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(url.href, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
