const CACHE='l-companion-v6';
const CORE=['./','./index.html','./manifest.json','./idle.png','./avatar.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const file of CORE){try{await cache.add(file)}catch(_){}}await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('l-companion-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);cache.put(req,response.clone()).catch(()=>{})}return response}catch(_){const cached=await caches.match(req);return cached||Response.error()}})())});
