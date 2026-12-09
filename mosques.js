/* 🕌 أقرب المساجد — من خرائط OpenStreetMap */
(function(){
const $=s=>document.querySelector(s);
const CACHE_H=24*7;
let cities=null, cur=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function dist(la1,lo1,la2,lo2){
  const R=6371000, p=Math.PI/180;
  const dLa=(la2-la1)*p, dLo=(lo2-lo1)*p;
  const a=Math.sin(dLa/2)**2+Math.cos(la1*p)*Math.cos(la2*p)*Math.sin(dLo/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(a)));
}
function fmt(d){ return d<1000? d+' متر' : (d/1000).toFixed(1)+' كم'; }
async function loadCities(){ if(cities) return cities; cities=await (await fetch('data/cities.json')).json(); return cities; }
function cacheGet(k){ try{ const v=JSON.parse(localStorage.getItem('nour_mosque_'+k)||'null'); if(v&&Date.now()-v.t<CACHE_H*3600e3) return v.d; }catch(e){} return null; }
function cacheSet(k,d){ try{ localStorage.setItem('nour_mosque_'+k,JSON.stringify({t:Date.now(),d:d})); }catch(e){} }
async function fetchMosques(lat,lon,key){
  const c=cacheGet(key); if(c) return c;
  const d=0.09; /* حوالي ١٠ كم */
  const box=[lon-d,lat+d,lon+d,lat-d].join(',');
  async function nom(q){
    const u='https://nominatim.openstreetmap.org/search?format=json&limit=40&q='+encodeURIComponent(q)+'&viewbox='+box+'&bounded=1&addressdetails=0';
    const r=await fetch(u,{headers:{'Accept':'application/json'}});
    if(!r.ok) throw new Error('HTTP '+r.status);
    return await r.json();
  }
  let rows=await nom('مسجد');
  if(rows.length<8){ try{ rows=rows.concat(await nom('mosque')); }catch(e){} }
  const seen={}; const list=[];
  rows.forEach(x=>{
    const la=+x.lat, lo=+x.lon; if(!la||!lo) return;
    const k=la.toFixed(4)+','+lo.toFixed(4); if(seen[k]) return; seen[k]=1;
    const nm=(x.name||(x.display_name||'').split(',')[0]||'').trim();
    list.push({n:nm,lat:la,lon:lo,d:dist(lat,lon,la,lo)});
  });
  list.sort((a,b)=>a.d-b.d);
  const out=list.slice(0,40);
  cacheSet(key,out);
  return out;
}
function render(){
  const box=$('#mosqueBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub" style="margin-bottom:8px">اختار مدينتك أو استخدم موقعك، وهنجيب المساجد اللي في نطاق ١٠ كم حوالي المكان</div>'+
    '<div class="chips" id="mCityChips"></div>'+
    '<button class="btn gold" id="mGeo" style="margin-top:12px;width:100%">📍 استخدم موقعي الحالي</button>'+
    '<div id="mList" style="margin-top:14px"></div>';
  loadCities().then(cs=>{
    $('#mCityChips').innerHTML=cs.map(c=>'<button class="chip'+(cur&&cur.key===c.n?' on':'')+'" data-c="'+esc(c.n)+'">'+esc(c.n)+'</button>').join('');
    box.querySelectorAll('#mCityChips .chip').forEach(ch=>{ ch.onclick=()=>{ const c=cs.find(x=>x.n===ch.dataset.c); if(c) go(c.n,c.lat,c.lon); }; });
  });
  $('#mGeo').onclick=geo;
  if(cur) go(cur.key,cur.lat,cur.lon,true);
}
function geo(){
  const L=$('#mList'); if(!L) return;
  if(!navigator.geolocation){ L.innerHTML='<div class="radio-sub">جهازك مش بيدعم تحديد الموقع — اختار المدينة من فوق.</div>'; return; }
  L.innerHTML='<div class="radio-sub">بنجيب موقعك…</div>';
  navigator.geolocation.getCurrentPosition(
    p=>go('موقعي',p.coords.latitude,p.coords.longitude),
    ()=>{ L.innerHTML='<div class="radio-sub">مقدرناش نحدد موقعك (محتاج إذن الموقع) — اختار المدينة من فوق.</div>'; },
    {enableHighAccuracy:false,timeout:12000,maximumAge:600000}
  );
}
async function go(key,lat,lon,quiet){
  cur={key:key,lat:lat,lon:lon};
  const box=$('#mosqueBox'); if(!box) return;
  box.querySelectorAll('#mCityChips .chip').forEach(ch=>ch.classList.toggle('on',ch.dataset.c===key));
  const L=$('#mList');
  L.innerHTML='<div class="radio-sub">بندور على المساجد القريبة…</div>';
  try{
    const list=await fetchMosques(lat,lon,key);
    if(!list.length){ L.innerHTML='<div class="radio-sub">مالقيناش مساجد مسجلة حوالي المكان ده. جرّب مدينة تانية.</div>'; return; }
    L.innerHTML='<div class="radio-sub" style="margin-bottom:8px">'+list.length+' مسجد حوالي '+esc(key)+' — الأقرب الأول</div>'+
      list.map(m=>'<div class="ah-item" style="display:block;padding:10px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04)">'+
        '<div style="font-weight:700">🕌 '+(m.n?esc(m.n):'مسجد (بدون اسم مسجل)')+'</div>'+
        '<div class="radio-sub" style="margin:4px 0 8px">يبعد '+fmt(m.d)+'</div>'+
        '<div style="display:flex;gap:8px"><a class="btn gold" style="flex:1;text-align:center;text-decoration:none" href="https://www.google.com/maps/search/?api=1&query='+m.lat+','+m.lon+'" target="_blank" rel="noopener">📍 الخريطة</a>'+
        '<a class="btn" style="flex:1;text-align:center;text-decoration:none" href="https://www.google.com/maps/dir/?api=1&destination='+m.lat+','+m.lon+'" target="_blank" rel="noopener">🧭 الاتجاهات</a></div></div>').join('');
  }catch(e){
    L.innerHTML='<div class="radio-sub">تعذر جلب المساجد دلوقتي (محتاج نت) — جرّب تاني.</div>';
  }
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='mosques') render(); };
})();
