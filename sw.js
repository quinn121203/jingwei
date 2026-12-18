const prefix='jw-study-'+self.registration.scope+'-',cacheName=prefix+'verified-346ac120659f1c';
const files=["index.html", "study.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
const hashes={"index.html": "8cfdaf9cbaf3db68987d4019f890e5648034bc921ee72983a0a7bc05892efa3d", "study.js": "7822b1bf22a24b52f43c5d0e67890d94c097e0cd7027f0f30849b5471c29a837", "icon-180.png": "32d7fdae57b01ec1151b283a6f9d7d69e83f4f0977b1b92f798402fa5a9bbc8d", "icon-192.png": "79bb0e0a66f4c2c74189dc082cc9014220655dbe247102c8b0cb5c75f311c988", "icon-512.png": "7545e14e1f334be1750c2f8d0e818646db2152473d7b7e03f468092e3b69de01", "manifest.webmanifest": "2d8d38364949f9da90425ea0341e5e862585d791bd11728dcb13d434d64201b7"};
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(files.map(async f=>{
  const r=await fetch(f+'?build=346ac120659f1c',{cache:'no-store'});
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
