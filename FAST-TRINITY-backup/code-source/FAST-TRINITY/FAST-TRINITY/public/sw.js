const nameV='ft-public-v1',files=['/','/icon.png','/catalog.json','/manifest.webmanifest','/app.js']
self.addEventListener('install',e=>e.waitUntil(caches.open(nameV).then(c=>c.addAll(files))))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin===location.origin&&files.includes(u.pathname)&&e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(u.pathname)))
})
