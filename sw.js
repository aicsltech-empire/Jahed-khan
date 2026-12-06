const CACHE='aicsl-pwa-v60';
const CORE=['./index.html','./offline.html','./manifest.webmanifest','./brand/icon-192.svg','./brand/icon-512.svg','./brand/icon-maskable-512.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return; // never cache POST/API submissions
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return; // API/backend cross-origin: network only
  if(/\/(admin|client)(\/|$)/.test(url.pathname))return; // never cache admin/client
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',c));return r;})
      .catch(()=>caches.match('./index.html').then(m=>m||caches.match('./offline.html'))));
    return;
  }
  if(/\.(?:css|js|svg|png|jpg|jpeg|webp|woff2?)$/.test(url.pathname)){
    e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(cache=>cache.put(req,c));}return r;})));
  }
});
