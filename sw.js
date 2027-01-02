const prefix='jw-study-'+self.registration.scope+'-',cacheName=prefix+'verified-e039eddfbea85a';
const files=["index.html", "core130.js", "ec128.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "lex135-a.js", "lex135-b.js", "lex135-c.js", "lex135-d.js", "lex135-e.js", "lex135-f.js", "lex135-g.js", "lex135-h.js", "lex135-i.js", "lex135-j.js", "lex135-k.js", "lex135-l.js", "lex135-m.js", "lex135-n.js", "lex135-o.js", "lex135-p.js", "lex135-q.js", "lex135-r.js", "lex135-s.js", "lex135-t.js", "lex135-u.js", "lex135-v.js", "lex135-w.js", "lex135-x.js", "lex135-y.js", "lex135-z.js", "sources135.txt"];
const hashes={"index.html": "e039eddfbea85a2d17cdaa6275c63e863cb06ac17752666d9593a0ceae1c07ce", "core130.js": "afd5f4715ebffc45461d24d6f59c43ecff78ae0e40ed4e77ea066a6ccfdd0583", "ec128.js": "e75e7660ff2b9ee4703b4f82786a3c245d90ccfd6f165c39cd4fade587f6a34c", "icon-180.png": "32d7fdae57b01ec1151b283a6f9d7d69e83f4f0977b1b92f798402fa5a9bbc8d", "icon-192.png": "79bb0e0a66f4c2c74189dc082cc9014220655dbe247102c8b0cb5c75f311c988", "icon-512.png": "7545e14e1f334be1750c2f8d0e818646db2152473d7b7e03f468092e3b69de01", "manifest.webmanifest": "d3243b0deb537058f2b22d692f08067fb48f2148fbad14e01934ba8712f3e7d9", "lex135-a.js": "b529ece5ed479ce516e6a2f1d73e660cda75f0f0fc1269bef2b3f5bb84666452", "lex135-b.js": "3f4678d99e876795ab3b36fd0c6186010d4a3dbb01756b594e5285840f7957c0", "lex135-c.js": "a2a599ebcae5033a85234984fdb160605246ee2ebae8674a75c08a1735a521c4", "lex135-d.js": "d00362fafa66d749450de57246ddc2dd270f0cc4ccb6109405d427a8669535fb", "lex135-e.js": "079333061a5214c15d371599342db1a088fae9f9c9f1bd1a6b3c19103273b7c6", "lex135-f.js": "5798df63b039505a72b9c0e0e67269baccfaf4f7bac8ee105c376c9ed4d4ae57", "lex135-g.js": "80bb6c8a00f127d29d80c2c4cad9d0b6e341333358f7832e8df4b754ed517d2f", "lex135-h.js": "9bdfabc943dbf09f545685cf66f2d4a15517ce32efb94f34c2bbd41ff1e6c878", "lex135-i.js": "7f22d1aae3989082e786be2401c15c1e26b8c805512c0c6835393bbd2ce96666", "lex135-j.js": "4e1504148b2498a689a88b70f535a0780335b0b7c3fd2ce42882c29d5d220b7d", "lex135-k.js": "c99f533865e6b365e5d669e750d8bff4aff2f12e7fb6d0ecfce8ea968883f108", "lex135-l.js": "2544a1854dc2c44d1e9e41f6cddafc81c3389090cc99653de9b972d55b828b65", "lex135-m.js": "f03abed82c44bf4b029a1536c9362d7c568e301334bcb4c8956e44a1544bf666", "lex135-n.js": "283e86bef9352fdf7ff6ffd3de7bdf6935d14088caf2d3f20def4ae5af6a87ae", "lex135-o.js": "991ee2ed08e2f1e7e762ba18ff7b33b08165b57a14d3de895aabc1d3647b6156", "lex135-p.js": "6f4ab8639d1c7fcb097362d79f798aadad52bdb851e6027a918b20721bb1a97e", "lex135-q.js": "3bf2c7024c6e117ee40da6e002053232b175f4c6b3293a1709407b71085d4c20", "lex135-r.js": "e21c1fd4f2a9a4ac1d83726d0d1fee520b24b9e69a0227c094cf2b870f94e9ac", "lex135-s.js": "1ddce3ae43f92268aea21ffe87e8285fdf5fc75d2b881074e1548f765870aa26", "lex135-t.js": "2728d4d983254a7ade7eb8b3be9eb01badf476a46d62e84839a7a68005a706b9", "lex135-u.js": "c57b7a673920ff40cde7c42fc32dbb73371bdce200f2001c69f76e581503a0b3", "lex135-v.js": "374b6c1816ffcecf5e6a8e1e9292a9830b09b355bb27fdf3f7c19bbf3cd7dfa7", "lex135-w.js": "786b7671eafff18302bc9a39f0e62eb3d703cfc89b83ca9cbcae4c17ce1aaff2", "lex135-x.js": "8e1c8a5da53f3576c6d410fe398ea52bdf25bcf7d421c84202220caf91a5e716", "lex135-y.js": "01feb2bb9fd16ca8020e97c4ce26d050f744fdc211483b1841066751845e2391", "lex135-z.js": "9c23321e483efc018b1be3d4c477d4c2ffb36771a6492debdb6ba6dc2813e7e9", "sources135.txt": "a5d35a5ebe21666d394d1775309a247fa558a74388b4ea2f087cb7606b4f8aae"};
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(files.slice(0,3).map(async f=>{
  const r=await fetch(f+'?build=e039eddfbea85a',{cache:'no-store'});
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
 if((path.startsWith('lex135-')||['core130.js','ec128.js'].includes(path))&&res.ok){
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
