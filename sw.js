// Keeps the app working offline. When you change any file except index.html or config.js, raise the number below.
const CACHE = 'forest-days-2';
const FILES = ['./', 'manifest.webmanifest', 'config.js', 'cloud.js',
  'vendor/firebase-app.js', 'vendor/firebase-auth.js', 'vendor/firebase-firestore.js',
  'icons/icon-192.png', 'icons/apple-touch-icon.png',
  ...['latin', 'arabic'].flatMap(s => [500, 700, 800].map(w => `fonts/${s}-${w}.woff2`))];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('forest-days-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const conf = new URL(e.request.url).pathname.endsWith('/config.js');
  if (e.request.mode === 'navigate' || conf) {
    const at = conf ? 'config.js' : './';
    // newest page and settings when online, saved ones when not
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(at, copy))); }
      return r;
    }).catch(() => caches.match(at)));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
