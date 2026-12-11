const CACHE='nour-v87';
const SHELL=[
  './','./index.html','./style.css?v=27','./app.js?v=45','./plus2.js?v=45','./manifest.json',
  './img/icon-192.png','./img/icon-512.png','./img/kaaba.webp','./img/kaaba-card.webp','./img/masjid-nabawi.webp',
  './fonts/amiri-quran.woff2','./fonts/cairo-400.woff2','./fonts/cairo-700.woff2',
  './data/index.json','./data/platforms.json','./data/quiz.json','./quiz.js?v=1','./data/cities.json','./mosques.js?v=3','./imsakiya.js?v=1','./wudu.js?v=1','./books.js?v=1','./data/books.json','./miracles.js?v=2','./data/miracles.json','./data/miracles-videos.json','./wallpapers.js?v=2','./fadail.js?v=1','./kids.js?v=1','./data/fadail.json','./img/wall/kaaba-01.webp','./img/wall/kaaba-01-thumb.webp','./img/wall/hajj-02.webp','./img/wall/hajj-02-thumb.webp','./img/wall/tawaf-03.webp','./img/wall/tawaf-03-thumb.webp','./img/wall/nabawi-04.webp','./img/wall/nabawi-04-thumb.webp','./img/wall/nabawi-05.webp','./img/wall/nabawi-05-thumb.webp','./img/wall/nabawi-06.webp','./img/wall/nabawi-06-thumb.webp','./img/wall/aqsa-07.webp','./img/wall/aqsa-07-thumb.webp','./img/wall/qubba-08.webp','./img/wall/qubba-08-thumb.webp','./img/wall/noor-09.webp','./img/wall/noor-09-thumb.webp','./img/wall/dhikr-10.webp','./img/wall/dhikr-10-thumb.webp','./img/wall/yusr-11.webp','./img/wall/yusr-11-thumb.webp','./img/wall/tasbih-12.webp','./img/wall/tasbih-12-thumb.webp','./data/kids.json','./nawadir.js?v=2','./data/nawadir.json',
  './data/azkar/1_athkar.json','./data/azkar/2_quraan_ad3yah.json',
  './data/azkar/3_sunnah_ad3yah.json','./data/azkar/4_ruqiya.json',
  './data/azkar/6_allah_names.json','./data/salat.json','./data/qisas.json','./data/tahfeez.json','./data/manasik.json','./data/ahadith.json','./data/phrases.json',
  './audio/adhan-mulla.mp3','./audio/adhan-esam.mp3','./audio/adhan-kurdi.mp3','./audio/adhan-haddad.mp3'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // مواقيت الصلاة: الشبكة أولاً ثم الذاكرة
  if(url.hostname.includes('aladhan.com')){
    e.respondWith(fetch(e.request).then(r=>{
      const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;
    }).catch(()=>caches.match(e.request)));
    return;
  }
  if(url.origin!==location.origin)return;
  // صفحات HTML: الشبكة أولًا عشان التحديثات توصل فورًا، والكاش احتياطي أوفلاين
  if(e.request.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/')){
    e.respondWith(fetch(e.request).then(r=>{
      if(r.ok){const c=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c)).catch(()=>{})}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||caches.match('./index.html'))));
    return;
  }
  // بيانات السور والبحث: الذاكرة أولاً ثم الشبكة مع التخزين
  if(url.pathname.includes('/data/')){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
      const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;
    })));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{})}return r;})));
});
