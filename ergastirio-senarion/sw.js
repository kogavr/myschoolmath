const C='ergastiri-senarion-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Πρώτα ό,τι υπάρχει στη συσκευή. Αν υπάρχει σύνδεση, η νέα έκδοση κατεβαίνει για το επόμενο άνοιγμα.
self.addEventListener('fetch',e=>{const p=e.request.url.split(/[?#]/)[0].slice(self.registration.scope.length);
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||!F.includes(p||'./'))return;
  e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;});
    if(old){e.waitUntil(net.catch(()=>{}));return old;}return net;}));});
