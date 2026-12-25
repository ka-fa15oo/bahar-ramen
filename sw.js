// Önce telefondaki kopya: uçakta ve havaalanı wifi'sinin giriş sayfasında da oyun açılır
const V='ramen-7db3087f88',D=['./','manifest.json','simge-180.png','simge-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('ramen-')&&k!=V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
