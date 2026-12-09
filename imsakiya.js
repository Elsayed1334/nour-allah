/* 🌙 إمساكية رمضان — من Aladhan بطريقة أم القرى */
(function(){
const $=s=>document.querySelector(s);
const HY=1448, HM=9; /* رمضان ١٤٤٨ */
let cities=null, cur=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function t(x){ return String(x||'').replace(/\s*\(.*\)\s*/,'').trim(); }
function cacheGet(k){ try{ const v=JSON.parse(localStorage.getItem('nour_ims_'+k)||'null'); if(v&&Date.now()-v.t<30*24*3600e3) return v.d; }catch(e){} return null; }
function cacheSet(k,d){ try{ localStorage.setItem('nour_ims_'+k,JSON.stringify({t:Date.now(),d:d})); }catch(e){} }
async function loadCities(){ if(cities) return cities; cities=await (await fetch('data/cities.json')).json(); return cities; }
async function getDays(key,lat,lon){
  const c=cacheGet(key); if(c) return c;
  const u='https://api.aladhan.com/v1/hijriCalendar/'+HY+'/'+HM+'?latitude='+lat+'&longitude='+lon+'&method=4';
  const r=await fetch(u); if(!r.ok) throw new Error('HTTP '+r.status);
  const j=await r.json();
  const d=(j.data||[]).map(x=>({
    day:x.date.hijri.day,
    g:x.date.gregorian.date,
    imsak:t(x.timings.Imsak), fajr:t(x.timings.Fajr), sunrise:t(x.timings.Sunrise),
    dhuhr:t(x.timings.Dhuhr), asr:t(x.timings.Asr), maghrib:t(x.timings.Maghrib), isha:t(x.timings.Isha)
  }));
  cacheSet(key,d); return d;
}
function render(){
  const box=$('#imsBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub" style="margin-bottom:8px">إمساكية رمضان ١٤٤٨ — اختار مدينتك</div>'+
    '<div class="chips" id="imsCities"></div>'+
    '<div id="imsTable" style="margin-top:12px"></div>';
  loadCities().then(cs=>{
    $('#imsCities').innerHTML=cs.map(c=>'<button class="chip'+(cur&&cur.key===c.n?' on':'')+'" data-c="'+esc(c.n)+'">'+esc(c.n)+'</button>').join('');
    box.querySelectorAll('#imsCities .chip').forEach(ch=>{ ch.onclick=()=>{ const c=cs.find(x=>x.n===ch.dataset.c); if(c) go(c.n,c.lat,c.lon); }; });
    if(cur) go(cur.key,cur.lat,cur.lon);
  });
}
async function go(key,lat,lon){
  cur={key:key,lat:lat,lon:lon};
  const box=$('#mosqueBox'); /* لا شيء */
  document.querySelectorAll('#imsCities .chip').forEach(ch=>ch.classList.toggle('on',ch.dataset.c===key));
  const T=$('#imsTable'); T.innerHTML='<div class="radio-sub">بنجهز الإمساكية…</div>';
  try{
    const days=await getDays(key,lat,lon);
    if(!days.length){ T.innerHTML='<div class="radio-sub">مفيش بيانات للإمساكية دلوقتي.</div>'; return; }
    T.innerHTML='<div class="radio-sub" style="margin-bottom:8px">'+esc(key)+' — '+days.length+' يوم</div>'+
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center">'+
      '<thead><tr style="color:#d4af37">'+['رمضان','ميلادي','الإمساك','الفجر','الشروق','الظهر','العصر','المغرب','العشاء'].map(h=>'<th style="padding:6px 4px;border-bottom:1px solid rgba(212,175,55,.4);white-space:nowrap">'+h+'</th>').join('')+'</tr></thead><tbody>'+
      days.map(d=>'<tr style="border-bottom:1px solid rgba(255,255,255,.06)">'+
        '<td style="padding:6px 4px;font-weight:700">'+esc(d.day)+'</td>'+
        '<td style="padding:6px 4px;opacity:.8;white-space:nowrap">'+esc((d.g||'').replace(/-/g,'/'))+'</td>'+
        [d.imsak,d.fajr,d.sunrise,d.dhuhr,d.asr,d.maghrib,d.isha].map(v=>'<td style="padding:6px 4px;white-space:nowrap">'+esc(v)+'</td>').join('')+
        '</tr>').join('')+'</tbody></table></div>'+
      '<div class="radio-sub" style="margin-top:10px;opacity:.7">المواعيد بطريقة أم القرى — بتتأكد من تقويم بلدك قبل الصيام.</div>';
  }catch(e){
    T.innerHTML='<div class="radio-sub">تعذر جلب الإمساكية دلوقتي (محتاج نت) — جرّب تاني.</div>';
  }
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='imsakiya') render(); };
})();
