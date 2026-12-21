/* وجهتك — يجعل التطبيق يعمل دون إنترنت | Wjhatk service worker: offline support.
   غيّر رقم الإصدار عند تعديل أي ملف حتى تصل التحديثات للجوالات. Bump VERSION after editing any file. */
const VERSION = 'wjhatk-v50';
const FILES = ['./','index.html','plan.html','trip.html','guide.html','survey.html','project.html','css/app.css',
  'js/common.js','js/buses.js','js/engine.js','js/places.js','js/guide.js','js/plan.js','js/trip.js','js/survey.js','js/project.js','js/history.js','js/roads.js',
  'manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // network first so updates show up, cache as fallback when offline
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r })
    .catch(() => caches.match(e.request, {ignoreSearch:true})));
});
