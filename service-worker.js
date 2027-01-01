const CACHE="survey-sop-v4";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(Promise.all([caches.delete("survey-sop-v1"),caches.delete("survey-sop-v2"),caches.delete("survey-sop-v3")]).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const copy=resp.clone();c.put(e.request,copy);return resp}).catch(()=>c.match("./index.html")))))});
