const CACHE='p42-rc-2';const FILES=['./','./index.html','./manifest.json','./icon.png','./strength.js','./endurance.js','./health.js','./rpg.js','./legacy.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&/^p42-(alpha|beta|rc)-/.test(k)).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const u=new URL(e.request.url);if(!FILES.some(f=>new URL(f,self.registration.scope).pathname===u.pathname))return;e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});return hit||fetch(e.request)}))});
