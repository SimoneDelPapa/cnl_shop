const CACHE_NAME = 'cnl-shop-v1';
const STATIC_ASSETS = ['/cnl_shop.png'];

const OFFLINE_HTML = `<!doctype html>
<html lang="it">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>CNL Shop — Offline</title>
    <style>
      body { margin: 0; min-height: 100dvh; display: flex; align-items: center; justify-content: center; background: #f8fafc; font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 24px; box-sizing: border-box; }
      .card { max-width: 360px; width: 100%; background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 28px; text-align: center; box-shadow: 0 10px 30px rgba(15,23,42,.08); }
      h1 { margin: 0 0 8px; font-size: 20px; font-weight: 900; color: #002b80; }
      p { margin: 0 0 20px; font-size: 14px; color: #475569; line-height: 1.5; }
      button { width: 100%; height: 44px; border: 0; border-radius: 14px; background: #002b80; color: #fff; font-weight: 800; font-size: 13px; text-transform: uppercase; letter-spacing: .05em; cursor: pointer; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Connessione assente</h1>
      <p>CNL Shop richiede una connessione a Internet attiva per caricare catalogo e ordini aggiornati.</p>
      <button onclick="window.location.reload()">Riprova</button>
    </div>
  </body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigazione HTML: network-first con fallback offline
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        new Response(OFFLINE_HTML, {
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        })
      )
    );
    return;
  }

  // Asset immutabili con hash di Vite (/assets/*) e icona: cache-first
  if (url.pathname.startsWith('/assets/') || url.pathname === '/cnl_shop.png') {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
