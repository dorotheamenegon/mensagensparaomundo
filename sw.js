const CACHE_NAME = 'mensagens-para-o-mundo-v39';
const CACHE_PREFIX = 'mensagens-para-o-mundo-';
const APP_SHELL = ['./index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png', './LEIA-ME-INSTALACAO.txt', './RELATORIO_REVISAO_2023.txt', './RELATORIO_REVISAO_2022.txt', './RELATORIO_REVISAO_RETROSPECTIVA.txt', './RELATORIO_REVISAO_25-10-1995.txt', './RELATORIO_REVISAO_01-11-1995.txt', './RELATORIO_REVISAO_PAGINAS_9-18_1995-1999.txt', './sw.js', './RELATORIO_REVISAO_PAGINAS_19-29_1999-2001.txt', './RELATORIO_REVISAO_PAGINAS_30-40_2001-2002.txt', './RELATORIO_REVISAO_PAGINAS_41-51_2002-2003.txt', './RELATORIO_REVISAO_PAGINAS_52-60_2003-2004.txt', './RELATORIO_REVISAO_12-10-2004_PAGINAS_61-63.txt', './RELATORIO_REVISAO_PAGINAS_63-72_2004-2005.txt'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(response => {
      if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put('./index.html', response.clone()));
      return response;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
    if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(req, response.clone()));
    return response;
  })));
});
