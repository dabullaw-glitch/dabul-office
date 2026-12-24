/* works offline: keeps the page, the dictionary and every book that was opened */
var V='read-v1',CORE=['./','index.html','app.css?v=1','app.js?v=1','index.json','dict.json','books/short.json','app.webmanifest','f/lit.woff2','f/frh.woff2','f/ash.woff2','f/asl.woff2','i/192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('read-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.url.indexOf(self.registration.scope)!==0)return;
 e.respondWith(caches.open(V).then(function(c){return c.match(r).then(function(m){var n=fetch(r).then(function(x){if(x.ok)c.put(r,x.clone());return x});if(m){e.waitUntil(n.catch(function(){}));return m}return n})}))});
