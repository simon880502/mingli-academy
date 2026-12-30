// 有網路時抓最新版，三秒沒回應或離線時用快取
const C='mingli-v8',F=['./','index.html','style.css','data.js','qimen.js','liuyao.js','app.js','manifest.json','icon-192.png','icon.svg','content/units.js','content/terms.js','content/extra.js',...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>`content/u${i}.js`)];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mingli-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!font&&u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:!font});
    const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});
    if(font&&old){net.catch(()=>{});return old}
    if(!old)return net;
    return Promise.race([net,new Promise(y=>setTimeout(()=>y(old),3000))]).catch(()=>old)})())});
