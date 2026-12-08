self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
// Benachrichtigungen aufs Handy (nur Vorstand): Meldung zeigen, Antippen öffnet die App
const zeige=d=>self.registration.showNotification(d.title||'me2room',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||('m2r-'+Date.now()),data:{url:d.url||'./'}});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}e.waitUntil(zeige(d))});
self.addEventListener('message',e=>{if(e.data&&e.data.t==='probe')e.waitUntil(zeige(e.data.d||{}))});   // Probe-Meldung direkt aus der App
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}))});
