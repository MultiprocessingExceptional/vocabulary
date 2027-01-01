const C='verba-5';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const h=await(await fetch('./')).text();const a=[...h.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map(m=>m[1]);await c.addAll(['./','./manifest.json','./icon-192.png','./icon-512.png','./extra.js','./twisters.js','./extra.css','./extra.json','./idioms.json',...a])})));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
