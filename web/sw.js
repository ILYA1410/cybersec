const version = 'cybersec-1.2.0';
const files = [
  './', 'index.html', 'style.css', 'missions.js', 'missions.en.js', 'language.js', 'app.js', 'manifest.webmanifest',
  'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/shield.webp', 'assets/honeycomb.svg',
  'assets/fonts/tektur.ttf', 'assets/fonts/golos-text.ttf'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => /^(cybershield|cybersec)-/.test(key) && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !files.some(file => new URL(file, self.registration.scope).href === url.href)) return;
  event.respondWith(caches.match(event.request, { cacheName: version }).then(cached => cached || fetch(event.request)));
});
