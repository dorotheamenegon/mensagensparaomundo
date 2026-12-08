const CACHE_NAME = 'dom-orione-pwa-v119';
const APP_BASE = new URL('./', self.registration.scope);
const INDEX_URL = new URL('index.html', APP_BASE).href;
const ROOT_URL = APP_BASE.href;
const MANIFEST_URL = new URL('manifest.webmanifest', APP_BASE).href;
const OFFLINE_URL = new URL('offline.html', APP_BASE).href;
const CORE_URLS = [
  INDEX_URL,
  MANIFEST_URL,
  OFFLINE_URL,
  new URL('icon-192.png', APP_BASE).href,
  new URL('icon-512.png', APP_BASE).href,
  new URL('agenda-2027.js', APP_BASE).href,
  new URL('fontes/agenda-oficial-2027.pdf', APP_BASE).href
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Revalida os arquivos essenciais sem forçar um segundo download integral
    // quando o navegador já acabou de receber a mesma página.
    await Promise.all(CORE_URLS.map(async url => {
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response || !response.ok) {
        throw new Error('Recurso essencial indisponível: ' + url);
      }
      await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('dom-orione-pwa-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const rootPath = new URL(ROOT_URL).pathname;
  const indexPath = new URL(INDEX_URL).pathname;
  const isAppNavigation = request.mode === 'navigate' &&
    (url.pathname === rootPath || url.pathname === indexPath);

  if (isAppNavigation) {
    // Cache-first: a biblioteca instalada abre imediatamente, sem esperar a rede.
    // A atualização do conteúdo é feita quando uma nova versão do Service Worker
    // é publicada; registration.update() verifica essa versão em segundo plano.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(INDEX_URL) || await cache.match(ROOT_URL);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          try {
            await cache.put(INDEX_URL, response.clone());
            if (url.pathname === rootPath) await cache.put(ROOT_URL, response.clone());
          } catch (_) {
            // Falta de espaço não impede a leitura online.
          }
        }
        return response;
      } catch (_) {
        const fallback = await cache.match(OFFLINE_URL);
        return fallback || new Response('Biblioteca indisponível sem conexão.', {
          status: 503,
          headers: {'Content-Type':'text/plain; charset=utf-8'}
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        try {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        } catch (_) {
          // Se o armazenamento estiver cheio, entrega a resposta da rede mesmo assim.
        }
      }
      return response;
    } catch (_) {
      return new Response('Recurso indisponível sem conexão.', {
        status: 503,
        headers: {'Content-Type':'text/plain; charset=utf-8'}
      });
    }
  })());
});
