// Répond depuis le téléphone (marche sans réseau) et récupère la mise à jour en arrière-plan.
const C='timer-boxe-v1';
const A=['./','manifest.webmanifest','anton.woff2','barlow-500.woff2','barlow-600.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('timer-boxe-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key).then(r=>r||net));
});
