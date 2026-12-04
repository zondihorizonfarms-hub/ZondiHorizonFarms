/* Zondi Horizon Flock Tracker — service worker
   ---------------------------------------------------------------
   The app is deployed from GitHub to Netlify, so a new version can
   land at any time. Strategy:

     · the page itself  → network first, cache as fallback
       (a deploy reaches every phone on the next open, not the one after)
     · icons and assets → cache first, refreshed in the background
     · Apps Script sync → never cached, always live

   Offline still works fully: if the network fails for any reason the
   cached page is served immediately.
   --------------------------------------------------------------- */

const CACHE = 'zondi-v3-9-5';
const SHELL = ['./', './index.html', './kb.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  /* each file on its own: one missing file (an icon, say) must never stop the app working offline */
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function isPage(req) {
  return req.mode === 'navigate' ||
         (req.destination === 'document') ||
         new URL(req.url).pathname.endsWith('/index.html');
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  /* farm data must never come from a cache */
  if (url.hostname.includes('script.google.com') ||
      url.hostname.includes('googleusercontent.com')) return;
  if (e.request.method !== 'GET') return;

  /* the page: network first, so a new deploy is picked up straight away */
  if (isPage(e.request)) {
    /* network first, but never wait more than 3 seconds on a slow connection: show the saved copy
       and let the download finish in the background for next time */
    const net = fetch(e.request).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    });
    const cached = caches.match('./index.html').then(hit => hit || caches.match('./'));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const t = setTimeout(() => cached.then(hit => { if (hit && !done) { done = true; resolve(hit); } }), 2500);
      net.then(res => { if (!done) { done = true; clearTimeout(t); resolve(res); } })
         .catch(() => cached.then(hit => { if (!done) { done = true; clearTimeout(t); resolve(hit || Response.error()); } }));
    }));
    return;
  }

  /* the knowledge library */
  if (url.origin === location.origin && url.pathname.endsWith('/kb.js')) {
    e.respondWith(
      /* the knowledge library changes rarely: use the saved copy at once and refresh it for next time */
      caches.match('./kb.js').then(hit => {
        const net = fetch(e.request).then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./kb.js', copy)); }
          return res;
        });
        return hit || net.catch(() => Response.error());
      })
    );
    return;
  }

  /* everything else: cache first, refreshed quietly in the background */
  e.respondWith(caches.match(e.request).then(hit => {
    if (hit) {
      fetch(e.request).then(res => {
        if (res && res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
      }).catch(() => {});
      return hit;
    }
    return fetch(e.request).then(res => {
      if (res && res.ok && url.origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html'));
  }));
});

/* let the app ask for an immediate update */
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
