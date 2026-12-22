const P='etage47-',C=P+'20261222231316',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
/* nur eigene alte Speicher löschen, nicht die von Regengasse */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* erst Netz (neueste Version), ohne Internet aus dem Speicher */
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;if(e.request.url.includes('version.json'))return;e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||c.match('index.html')))))});
