const CACHE = 'ehon-reader-04-v6';
const FILES = ['./reader045.html', './index.html', './manifest045.webmanifest', './icon.png', './icon512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ehon-reader-04-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin)
    return; e.respondWith(caches.open(CACHE).then(async (c) => { if (e.request.mode === 'navigate') {
    try {
        let r = await fetch(e.request, { cache: 'no-cache' });
        if (r.ok)
            return r;
    }
    catch (err) { }
    let path = new URL(e.request.url).pathname; if (path.endsWith('/reader045.html') || path.endsWith('/index.html') || path.endsWith('/')) return (await c.match('./reader045.html')) || Response.error(); return (await c.match(e.request, {ignoreSearch:true})) || Response.error();
} return (await c.match(e.request)) || fetch(e.request); })); });
