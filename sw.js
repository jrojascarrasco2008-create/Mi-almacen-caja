var V="micaja-v1",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("micaja-")===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);
if(e.request.method!=="GET"||(u.origin!==location.origin&&u.hostname!=="www.gstatic.com"))return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(V).then(function(x){x.put(e.request,c)})}return r}).catch(function(){return caches.open(V).then(function(x){return x.match(e.request).then(function(m){return m||(e.request.mode==="navigate"?x.match("./index.html"):Response.error())})})}))});
