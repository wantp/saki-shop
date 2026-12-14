// Service worker for the phone-app copy of "ร้านของซากิ".
// The page itself is network-first so a new version arrives whenever the phone is online;
// everything else (pictures, icons, Google Fonts) is cache-first so the game also opens offline.
const VERSION = 'saki-reikuri-20261214';
const CORE = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./ht/aiyumu.webp","./ht/ampie.webp","./ht/bewji.webp","./ht/bibi.webp","./ht/htpoppy.webp","./ht/karin.webp","./ht/kirari.webp","./ht/liz.webp","./ht/marchi.webp","./ht/mingming.webp","./ht/peachi.webp","./ht/rabu.webp","./ht/thres.webp","./ht/uta.webp","./ht/vize.webp","./ht/zinzin.webp"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('saki-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
