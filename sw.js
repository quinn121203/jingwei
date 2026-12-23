const prefix='jw-study-'+self.registration.scope+'-',cacheName=prefix+'verified-57515613292884';
const files=["index.html", "study.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
const hashes={"index.html": "f148ae8c247f3414d083c51681b8b253a3220e2093625a4cb70c248ef2269f3e", "study.js": "edbfe8332c72b873108124650e028a2948e4f46be59db522a35ee176c9ba6114", "icon-180.png": "32d7fdae57b01ec1151b283a6f9d7d69e83f4f0977b1b92f798402fa5a9bbc8d", "icon-192.png": "79bb0e0a66f4c2c74189dc082cc9014220655dbe247102c8b0cb5c75f311c988", "icon-512.png": "7545e14e1f334be1750c2f8d0e818646db2152473d7b7e03f468092e3b69de01", "manifest.webmanifest": "2d8d38364949f9da90425ea0341e5e862585d791bd11728dcb13d434d64201b7"};
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(files.map(async f=>{
  const r=await fetch(f+'?build=57515613292884',{cache:'no-store'});
  if(!r.ok)throw Error(f);
  const bytes=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());
  const digest=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
  if(digest!==hashes[f])throw Error('Release mismatch: '+f);
  return [f,r];
 }));
 const c=await caches.open(cacheName);
 await Promise.all(entries.map(([f,r])=>c.put(f,r)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const path=req.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
 if(files.includes(path))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(path))||fetch(req)));
});
