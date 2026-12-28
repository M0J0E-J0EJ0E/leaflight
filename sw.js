
const name='leaflight-shell-pages-5b708a1526da4a3d'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["index-CHPpyMzu.js","index-CabzPrHu.css","index.html","worker-bDb24vv-.js","app.webmanifest","icon192.png","icon512.png","lodger.txt","catalog.json","little-brother.txt","pg-69087.epub","pg-1661.epub","pg-67979.epub","pg-60.epub","pg-31979.epub","pg-863.epub","pg-2852.epub","pg-1342.epub","pg-1952.epub","NOTICE.txt"])))
self.onactivate=e=>e.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('leaflight-shell-pages-')&&key!==name) await caches.delete(key)
  await clients.claim()
})())
self.onfetch=e=>{
  const url=e.request.url
  if(!url.startsWith(self.registration.scope))return
  const engine=url.startsWith(self.registration.scope+'engine/')
  const request=e.request.mode==='navigate'?'index.html':e.request
  e.respondWith(caches.open(engine?'leaflight-q8-v1':name).then(c=>c.match(request,{ignoreVary:true})).then(r=>r||fetch(e.request)))
}
