/* غيّر رقم الإصدار مع كل تحديث */
const CACHE="tasmee-v27";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tasmee-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* من الذاكرة فوراً (ما بينتظر نت ضعيف)، والتحديث بيتنزّل بالخلفية وبيظهر عند الفتح التالي */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r&&r.ok)return c.put(e.request,r.clone()).then(()=>r);return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net.catch(()=>e.request.mode==="navigate"?c.match("./index.html"):Response.error());
  })));
});
