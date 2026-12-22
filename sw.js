// Primero la red (para recibir versiones nuevas); sin internet o con mala señal, la copia guardada.
const C = 'rec-13', FILES = ['./', 'manifest.webmanifest', 'icono-180.png', 'icono-512.png',
  'Satoshi-Regular.woff2', 'Satoshi-Medium.woff2', 'Satoshi-Bold.woff2',
  'pdf.js', 'pdf.worker.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const red = fetch(e.request).then(async r => { if (r.ok) await (await caches.open(C)).put(e.request, r.clone()); return r; });
  e.waitUntil(red.catch(() => {}));
  const copia = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(Promise.race([red, new Promise((_, no) => setTimeout(no, 3000))]).catch(async () => await copia() || red));
});
