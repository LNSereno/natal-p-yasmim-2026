// entrega o video que ja foi destrancado, em pedacos, do jeito que o Safari pede
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (!new URL(e.request.url).pathname.endsWith('/filme.mp4')) return;
  e.respondWith((async () => {
    const r = await (await caches.open('presente')).match('filme.mp4'); if (!r) return new Response('', { status: 404 });
    const b = await r.arrayBuffer(), n = b.byteLength, f = /bytes=(\d*)-(\d*)/.exec(e.request.headers.get('range') || ''), h = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes' };
    if (!f) return new Response(b, { headers: { ...h, 'Content-Length': String(n) } });
    const de = f[1] ? +f[1] : Math.max(0, n - f[2]), ate = f[1] && f[2] ? Math.min(+f[2], n - 1) : n - 1;
    return new Response(b.slice(de, ate + 1), { status: 206, headers: { ...h, 'Content-Range': `bytes ${de}-${ate}/${n}`, 'Content-Length': String(ate - de + 1) } });
  })());
});
