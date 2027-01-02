
const prefix = 'jasmina-zoo-'+self.registration.scope;
const name = prefix+'-dc4bd9ebba3bead7';
const files = ["index.html","manifest.webmanifest","icon-192.png","icon-180.png","icon-512.png","assets/Adventure-EmfQUCb-.js","assets/index-DQT8W7wH.css","assets/index-xEEPtAPz.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for (const k of await caches.keys()) if(k.startsWith(prefix+'-') && k!==name) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return;
  const path = e.request.url.slice(self.registration.scope.length).split('?')[0] || 'index.html';
  if(files.includes(path)) e.respondWith(caches.open(name).then(async c=>await c.match(path)||fetch(e.request)));
});
