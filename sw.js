const prefix='jw-study-'+self.registration.scope+'-',cacheName=prefix+'verified-0b7c06a1a48770';
const files=["index.html", "core130.js","ec128.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
const hashes={"index.html": "0b7c06a1a487703160adefa66c16df203bbba57f2f419fbdbdc54761be19642a", "core130.js": "05f0008f8240633edec993f1500746f697b60af8fc85f8465a9c5619d4228dd9", "ec128.js": "9d66722520d7d6fbee8467efa4fea2ba296c4c12d9945f217a2a79bc35a1c6f9", "icon-180.png": "32d7fdae57b01ec1151b283a6f9d7d69e83f4f0977b1b92f798402fa5a9bbc8d", "icon-192.png": "79bb0e0a66f4c2c74189dc082cc9014220655dbe247102c8b0cb5c75f311c988", "icon-512.png": "7545e14e1f334be1750c2f8d0e818646db2152473d7b7e03f468092e3b69de01", "manifest.webmanifest": "d3243b0deb537058f2b22d692f08067fb48f2148fbad14e01934ba8712f3e7d9"};
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(files.slice(0,3).map(async f=>{
  const r=await fetch(f+'?build=0b7c06a1a48770',{cache:'no-store'});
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
 const c=await caches.open(cacheName);await Promise.all(files.slice(3).map(f=>c.add(f).catch(()=>{})))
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
 if(['core130.js','ec128.js'].includes(path)&&res.ok){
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
