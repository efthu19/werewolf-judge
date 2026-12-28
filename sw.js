const CACHE_NAME = 'werewolf-judge-v3';
const PRECACHE = ['./', './index.html', './manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  if (u.pathname.endsWith('bgm.mp3')) {
    e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => { if(r.ok){const cp=r.clone();caches.open(CACHE_NAME).then(x=>x.put(e.request,cp));} return r; })));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { if(r.ok){const cp=r.clone();caches.open(CACHE_NAME).then(x=>x.put(e.request,cp));} return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});