// Change le numéro à chaque nouvelle version de l'application.
const C='moncomptoir-v6',FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','codes.html','modele-articles.xlsx','manifest-codes.json','patron/','patron/manifest.json','patron/icon-180.png','patron/icon-192.png','patron/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// D'autres applis partagent cette adresse : on n'efface que nos anciens caches.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moncomptoir-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
