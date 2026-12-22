/* guarda o app no aparelho para abrir sem internet; a página nova entra quando houver conexão */
const C='petpam-1',F=["index.html", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "fonts/fontes.css", "fonts/great-vibes-latin-400-normal.woff2", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-700-normal.woff2", "fonts/nunito-sans-latin-400-normal.woff2", "fonts/nunito-sans-latin-600-normal.woff2", "fonts/nunito-sans-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('petpam-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.host==='fonts.googleapis.com')return e.respondWith(caches.match('fonts/fontes.css').then(r=>r.text()).then(t=>new Response(t.replace(/url\(/g,'url('+new URL('fonts/',self.registration.scope).href),{headers:{'Content-Type':'text/css'}})).catch(()=>fetch(e.request)));
 if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put('index.html',k))}return r}).catch(()=>caches.match('index.html')));
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
