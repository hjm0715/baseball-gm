/* 야구 단장실 오프라인/빠른 로딩용 서비스 워커
   - 같은 사이트 파일만 다룹니다 (Firebase·구글 서버 요청은 건드리지 않음)
   - 먼저 최신 파일을 받아오고, 4초 안에 응답이 없거나 실패하면 저장해 둔 사본을 보여 줍니다. */
const CACHE = 'gm-site-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim();})()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req, {cache: 'no-cache'}).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; });
    const timeout = new Promise(r => setTimeout(r, 4000));
    try {
      const res = await Promise.race([net, timeout.then(() => null)]);
      if (res) return res;
      const hit = await cache.match(req);
      return hit || await net;
    } catch (err) {
      const hit = await cache.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
