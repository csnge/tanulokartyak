// Tanulókártyák – offline működés. Netkapcsolattal mindig a friss fájlok jönnek, offline a mentett változat.
// Új tárgynál a targyak/ fájlt ide is fel kell venni, és a verziót (C) eggyel emelni.
// A fájlokat mindig a szervertől kérdezi le (no-cache), így a változások azonnal megjelennek.
const C='tanulokartyak-v17';
const CORE=['./','./index.html','./manifest.json','./ikon-192.png','./ikon-512.png','./ikon-180.png','./ikon-32.png',
  './targyak/attitud.js?v=7','./targyak/vezetes.js?v=7','./targyak/zv1.js?v=7','./targyak/zv2.js?v=7','./targyak/zv3.js?v=7','./targyak/zv4.js?v=7','./targyak/zv5.js?v=7','./targyak/zv6.js?v=7'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    const key=(r.mode==='navigate'||u.pathname.endsWith('/'))?'./index.html':r;
    e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res})
      .catch(()=>caches.match(key,{ignoreSearch:true})));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
