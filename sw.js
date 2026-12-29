// Copie de l'application sur le téléphone : elle s'ouvre sans réseau.
const V='edl-da38982696',F=["./","config.js","style.css","app.js","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","lib/jspdf.js","lib/archivo-latin-400-normal.woff2","lib/archivo-latin-500-normal.woff2","lib/archivo-latin-600-normal.woff2","lib/archivo-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='maj')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('edl-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))});
