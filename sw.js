const prefix='jw-study-'+self.registration.scope+'-',cacheName=prefix+'verified-89ce249cbe2ad1';
const files=["index.html", "core83.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
const hashes={"index.html": "89ce249cbe2ad1c7bbfba538f7a6d9c61873b9f9d62c19fd5946395260c4fc36", "core83.js": "8889db7af020b0402a4d0274041ab4009a745bc150b3d377dc46a1f11cb79a20", "manifest.webmanifest": "d3243b0deb537058f2b22d692f08067fb48f2148fbad14e01934ba8712f3e7d9", "icon-180.png": "32d7fdae57b01ec1151b283a6f9d7d69e83f4f0977b1b92f798402fa5a9bbc8d", "icon-192.png": "79bb0e0a66f4c2c74189dc082cc9014220655dbe247102c8b0cb5c75f311c988", "icon-512.png": "7545e14e1f334be1750c2f8d0e818646db2152473d7b7e03f468092e3b69de01"};
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(files.slice(0,1).map(async f=>{
  const r=await fetch(f+'?build=89ce249cbe2ad1',{cache:'no-store'});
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

 await clients.claim()
 const c=await caches.open(cacheName);await Promise.all(files.slice(2).map(f=>c.add(f).catch(()=>{})))
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const path=req.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
 if(!files.includes(path))return;
 e.respondWith((async()=>{
 const cached=await caches.match(new URL(path,self.registration.scope).href,{cacheName}).catch(()=>null)
 if(cached&&!new URL(req.url).searchParams.has('jwRetry'))return cached
 try{
 const res=await fetch(req,{cache:'no-store'})
 if(!res.ok&&cached)return cached
 if(path==='core83.js'&&res.ok){
 const bytes=await crypto.subtle.digest('SHA-256',await res.clone().arrayBuffer())
 if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!==hashes[path])return cached||Response.error()
 try{await (await caches.open(cacheName)).put(path,res.clone())}catch{}
 }
 if(res.ok&&!cached&&files.indexOf(path)>1)try{await (await caches.open(cacheName)).put(path,res.clone())}catch{}
 return res
 }catch(err){
 if(cached)return cached
 if(path==='index.html')return new Response('<meta charset=utf-8><p>离线文件暂不可用，请联网后重试。</p><a href="./index.html?jwRetry=1">联网重试</a>',{headers:{'Content-Type':'text/html;charset=utf-8'}})
 return Response.error()
 }
 })())
});
