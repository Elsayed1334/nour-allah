const CACHE='nour-v113';
const SHELL=[
  './','./index.html','./style.css?v=36','./zakan.css?v=6','./zakan.js?v=4','./app.js?v=47','./plus2.js?v=48','./manifest.json',
  './img/icon-192.png','./img/icon-512.png','./img/kaaba.webp','./img/kaaba-card.webp','./img/masjid-nabawi.webp',
  './fonts/amiri-quran.woff2','./fonts/cairo-400.woff2','./fonts/cairo-700.woff2',
  './data/index.json','./data/platforms.json','./data/quiz.json','./quiz.js?v=1','./data/cities.json','./mosques.js?v=3','./imsakiya.js?v=1','./wudu.js?v=1','./books.js?v=1','./data/books.json','./miracles.js?v=2','./data/miracles.json','./data/miracles-videos.json','./wallpapers.js?v=3','./fadail.js?v=1','./kids.js?v=1','./data/fadail.json','./data/wallpapers.json','./data/kids.json','./nawadir.js?v=2','./data/nawadir.json',
  './wird.js?v=4','./wird-config.json','./data/azkar/1_athkar.json','./data/azkar/2_quraan_ad3yah.json',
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
    // بيانات: الشبكة أولاً (عشان أي تحديث في المحتوى يوصل فورًا) والكاش احتياطي أوفلاين
    e.respondWith(fetch(e.request).then(r=>{
      if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{})}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{})}return r;})));
});
