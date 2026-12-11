/* 🖼️ خلفيات إسلامية — ١٠٠ خلفية بصور حقيقية وتصنيفات */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const AR_D='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>AR_D[d]);
let WALL=null, CAT='all';

function toast(m){
  let t=$('#p2toast');
  if(!t){ t=document.createElement('div'); t.id='p2toast'; t.style.cssText='position:fixed;bottom:90px;right:16px;left:16px;background:#0e4636;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;z-index:999;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.4)'; document.body.appendChild(t); }
  t.textContent=m; t.style.opacity='1'; t.style.display='block';
  clearTimeout(t._h); t._h=setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.style.display='none',350)},3200);
}

/* ---------- القسم ---------- */
async function render(){
  const box=$('#wpBox'); if(!box) return;
  if(!WALL){
    box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
    try{ WALL=await (await fetch('data/wallpapers.json')).json(); }
    catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }
  }
  const cats=[]; const seen={};
  WALL.forEach(w=>{ if(!seen[w.gAr]){ seen[w.gAr]=1; cats.push(w.gAr); } });
  box.innerHTML=
    '<div class="radio-sub" style="margin-bottom:8px">'+ar(WALL.length)+' خلفية بجودة عالية (١٠٨٠×١٨٠٠) — صور حقيقية للمساجد وبيوت الله، وعليها آيات وأدعية وأذكار. دوس على أي خلفية تكبّرها وتنزّلها أو تشاركها.</div>'+
    '<div class="chips wp-cats" id="wpCats">'+
      '<button class="chip on" data-c="all">الكل ('+ar(WALL.length)+')</button>'+
      cats.map(c=>'<button class="chip" data-c="'+c+'">'+c+' ('+ar(WALL.filter(w=>w.gAr===c).length)+')</button>').join('')+
    '</div>'+
    '<div class="wp-grid" id="wpGrid"></div>'+
    '<details class="wp-credits"><summary>المصادر والحقوق</summary><div class="wp-credits-in">'+
      '<p>كل الصور من Wikimedia Commons بترخيص حر (CC0 أو CC BY أو CC BY-SA). التعديل: إضافة الآية أو الذكر والتنسيق. حقوق كل صورة لصاحبها المذكور:</p>'+
      WALL.map(w=>'<div class="wp-cr-row"><b>'+w.gAr+'</b> — '+w.a+' — <a href="'+w.p+'" target="_blank" rel="noopener">'+w.l+'</a></div>').join('')+
    '</div></details>';
  box.querySelectorAll('#wpCats .chip').forEach(ch=>{
    ch.onclick=()=>{
      CAT=ch.dataset.c;
      box.querySelectorAll('#wpCats .chip').forEach(x=>x.classList.toggle('on',x===ch));
      grid();
    };
  });
  grid();
}

function grid(){
  const g=$('#wpGrid'); if(!g) return;
  const items=WALL.map((w,i)=>({w,i})).filter(o=>CAT==='all'||o.w.gAr===CAT);
  g.innerHTML=items.map(o=>'<button class="wp-tile" data-i="'+o.i+'"><img src="'+o.w.th+'" alt="'+o.w.gAr+'" loading="lazy"><span class="wp-tile-cap">'+o.w.gAr+'</span></button>').join('');
  g.querySelectorAll('.wp-tile').forEach(b=>{ b.onclick=()=>open(+b.dataset.i); });
}

/* ---------- المعاينة ---------- */
function open(i){
  const w=WALL[i];
  let ov=$('#wpOv');
  if(!ov){ ov=document.createElement('div'); ov.id='wpOv'; ov.className='wp-ov'; document.body.appendChild(ov); }
  ov.innerHTML=
    '<div class="wp-ov-img"><img src="'+w.f+'" alt=""></div>'+
    '<div class="wp-ov-info">'+
      '<div class="wp-ov-t">'+w.gAr+' <span class="wp-ov-s">'+w.s+'</span></div>'+
      '<div class="wp-ov-c">صورة: '+w.a+' — '+w.l+' (Wikimedia Commons)</div>'+
    '</div>'+
    '<div class="wp-ov-btns">'+
      '<button class="btn gold" id="wpDl">⬇ نزّلها</button>'+
      '<button class="btn" id="wpSh">📤 شارك</button>'+
      '<button class="btn ghost" id="wpClose">✕ إغلاق</button>'+
    '</div>';
  ov.classList.add('on'); document.body.style.overflow='hidden';
  $('#wpClose').onclick=close; $('#wpDl').onclick=()=>save(i); $('#wpSh').onclick=()=>share(i);
  ov.onclick=e=>{ if(e.target===ov) close(); };
}
function close(){
  const ov=$('#wpOv'); if(ov){ ov.classList.remove('on'); ov.innerHTML=''; }
  document.body.style.overflow='';
}

/* الصورة كاملة الجودة → JPEG 1080×1800 */
function fullJpeg(w){
  return new Promise((res,rej)=>{
    const im=new Image();
    im.onload=()=>{
      const c=document.createElement('canvas'); c.width=1080; c.height=1800;
      const g=c.getContext('2d');
      g.fillStyle='#000'; g.fillRect(0,0,1080,1800);
      g.drawImage(im,0,0,1080,1800);
      res(c.toDataURL('image/jpeg',0.94));
    };
    im.onerror=rej; im.src=w.f;
  });
}
async function save(i){
  const w=WALL[i]; const btn=$('#wpDl');
  try{
    const url=await fullJpeg(w); const b64=url.split(',')[1];
    const name='nour-allah-'+w.id+'.jpg';
    if(window.Android&&typeof Android.saveFileB64==='function') Android.saveFileB64(name,b64,'image/jpeg');
    else{ const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove(); }
    if(btn){ btn.textContent='✅ اتحفظت'; setTimeout(()=>{ btn.textContent='⬇ نزّلها'; },2500); }
    toast('اتحفظت في الاستوديو بجودة كاملة ١٠٨٠×١٨٠٠ ✅');
  }catch(e){ toast('تعذر الحفظ — جرّب تاني'); }
}
async function share(i){
  const w=WALL[i];
  try{
    const url=await fullJpeg(w);
    const blob=await (await fetch(url)).blob();
    const file=new File([blob],'nour-allah-'+w.id+'.jpg',{type:'image/jpeg'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file],title:'خلفية إسلامية — نور الله'}); return; }
      catch(e){ if(e&&e.name==='AbortError') return; }
    }
    await save(i); toast('اتحفظت في الصور — تقدر تشاركها من الاستوديو');
  }catch(e){ toast('المشاركة مش متاحة — نزّلها وشاركها من الاستوديو'); }
}

const _show=window.show;
window.show=function(v){ _show(v); if(v==='wallpapers') render(); };
})();
