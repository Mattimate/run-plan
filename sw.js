/* Opens from the phone's own copy, then refreshes that copy when online. */
const C='run-plan-d77857cb',FONT="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap",FILES=['./','manifest.webmanifest','icon-192.png','icon-180.png'];
const fonts=async c=>{const r=await fetch(FONT);const t=await r.clone().text();await c.put(FONT,r);await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>c.add(m[1])))};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);await fonts(c).catch(()=>{});await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('run-plan-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key),net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
