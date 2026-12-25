const V='energie-cockpit-38',F=['./','index.html','app.bin','haus3d.bin','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('energie-cockpit-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('v.json'))return;e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:e.request.mode==='navigate'});if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
