// Chaudbox · fonctionnement hors ligne (version installée depuis le navigateur)
const V='chaudbox-1.0.0-124da4e7';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-maskable-512.png','confidentialite.html','mentions.html','conditions.html',
 'lib/jetbrains-mono-latin-500-normal.woff2','lib/jetbrains-mono-latin-700-normal.woff2','lib/jetbrains-mono-latin-ext-500-normal.woff2','lib/jetbrains-mono-latin-ext-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 // page : réseau d'abord (mises à jour), cache si hors ligne
 if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(V).then(ca=>ca.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 // bibliothèques et fichiers : cache d'abord, mis en cache au premier usage
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res})))});
