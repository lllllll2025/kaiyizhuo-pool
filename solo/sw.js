const cacheName="kaiyizhuo-solo-c7773d44e2";
const homeURL=new URL("./",self.location).href;
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    const response=await fetch(homeURL,{cache:"reload"});
    if(!response.ok)throw Error("Cannot prepare offline table");
    await cache.put(homeURL,response);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith("kaiyizhuo-solo-")&&key!==cacheName)await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  if(event.request.mode!=="navigate")return;
  const url=new URL(event.request.url);
  url.search=url.hash="";
  if(url.href!==homeURL&&url.href!==homeURL+"index.html")return;
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(homeURL))||fetch(event.request)));
});
