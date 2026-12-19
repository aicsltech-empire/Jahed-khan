const CACHE='aicsl-pwa-v367';
const CORE=['./index.html','./offline.html','./manifest.webmanifest','./software/','./trust/'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&!k.startsWith('vyron-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return; // never cache POST/API submissions
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return; // API/backend cross-origin: network only
  if(/\/(admin|client|builder|vyron)(\/|$)/.test(url.pathname))return; // VYRON is a separate PWA // never cache admin/client/approved builder
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(cache=>cache.put(req,c));}return r;})
      .catch(()=>caches.match(req).then(m=>m||caches.match('./offline.html'))));
    return;
  }
  if(/\.(?:css|js|svg|png|jpg|jpeg|webp|woff2?)$/.test(url.pathname)){
    // network-first: wording/code fixes must propagate; cache is offline fallback only
    e.respondWith(fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(cache=>cache.put(req,c));}return r;}).catch(()=>caches.match(req)));
  }
});
