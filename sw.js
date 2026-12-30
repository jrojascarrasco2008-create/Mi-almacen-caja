var V="micaja-v21",FB="micaja-fb-13.2.0",G="https://www.gstatic.com/firebasejs/13.2.0/firebase-",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
/* cache:"reload" para no guardar una copia vieja del navegador */
self.addEventListener("install",function(e){e.waitUntil(Promise.all([caches.open(V).then(function(c){return Promise.all(F.map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}),
caches.open(FB).then(function(c){return Promise.all(["app","auth","firestore"].map(function(m){var u=G+m+".js";return c.match(u).then(function(h){return h||c.add(u)}).catch(function(){})}))})]));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("micaja-")===0&&x!==V&&x!==FB}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}).then(function(){return self.clients.matchAll({type:"window"})}).then(function(l){l.forEach(function(c){c.postMessage({ver:V})})}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url),q=e.request,nav=q.mode==="navigate";if(q.method!=="GET")return;
/* Firebase: la versión va en la dirección y nunca cambia, así que se usa directo la copia guardada */
if(u.href.indexOf(G)===0){e.respondWith(caches.open(FB).then(function(c){return c.match(u.href).then(function(m){return m||fetch(q).then(function(r){if(r.ok)c.put(u.href,r.clone());return r})})}));return}
if(u.origin!==location.origin||u.pathname.slice(-6)==="/sw.js")return;
/* La app: abre altiro con la copia guardada y la refresca por detrás para la próxima vez */
var k=nav?new URL("./index.html",self.registration.scope).href:q;
var red=caches.open(V).then(function(c){return fetch(nav?new Request(k,{cache:"no-cache"}):q).then(function(r){return r.ok?c.put(k,r.clone()).then(function(){return r}):r})});
e.respondWith(caches.open(V).then(function(c){return c.match(k)}).then(function(m){return m||red}));e.waitUntil(red.catch(function(){}))});
self.addEventListener("push",function(e){var p={};try{p=e.data.json()}catch(x){}var n=p.notification||p.data||{};
e.waitUntil(self.registration.showNotification(n.title||"Mi Almacén",{body:n.body||"Revisa tus vencimientos",icon:"icon-192.png",badge:"icon-192.png",tag:"vence"}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){l=l.filter(function(c){return c.url.indexOf(self.registration.scope)===0});return l.length?l[0].focus():clients.openWindow("./")}))});
