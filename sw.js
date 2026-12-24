// Keeps the app and the map of Riga on the device, so it opens without a connection.
// Raise the number when a .json map file or an icon changes.
const V='rk-map-1';
const PAGE=['./','app.js'];
const FIXED=['manifest.webmanifest','icon-192.png','water.json','lines.json','green.json','places.json','buildings.json',
 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js','https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.css','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll([...PAGE,...FIXED])))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rk-map-')&&k!=V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 const own=u.origin==location.origin;
 if(!own&&!['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname))return; // Supabase is always live
 const page=r.mode=='navigate'||own&&u.pathname.endsWith('/app.js');
 e.respondWith(page?fresh(r,r.mode=='navigate'?'./':'app.js'):cached(r))});
async function store(key,res){if(res.ok)(await caches.open(V)).put(key,res.clone());return res}
// newest version first, the kept one when the network takes longer than 5 seconds
async function fresh(r,key){const old=await caches.match(key),net=fetch(r).then(x=>store(key,x));if(!old)return net;net.catch(()=>{});
 return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(y,5000,old))])}
async function cached(r){return await caches.match(r)||store(r,await fetch(r))}
