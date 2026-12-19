/* 📜 الأحاديث النبوية — الكتب التسعة كاملة
   المصدر: open-hadith-data v0.1.0 (CC BY 4.0) — github.com/samt-qa/open-hadith-data
   التصفح: كتاب ← باب ← حديث. البحث: بدون تشكيل ولا همزات. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const BASE='data/hadith/';
const cache={};      // k -> book object
let IDX=null;        // {books:[...]}
let cur={book:null,kitab:null,bab:null,page:0};
const PAGE=20;

function norm(s){
  return String(s||'')
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/ة/g,'ه').replace(/[^\u0621-\u064A0-9\s]/g,' ')
    .replace(/\s+/g,' ').trim();
}
function arNum(n){ try{ return Number(n).toLocaleString('ar-EG'); }catch(e){ return String(n); } }

async function getIndex(){
  if(IDX) return IDX;
  IDX=await (await fetch(BASE+'index.json')).json();
  return IDX;
}
async function getBook(k){
  if(cache[k]) return cache[k];
  const r=await fetch(BASE+k+'.json');
  const b=await r.json();
  // فهارس سريعة
  b._kbName={}; b.kb.forEach(x=>b._kbName[x[0]]=x[1]);
  b._babName={}; b.bb.forEach(x=>b._babName[x[0]+'|'+x[1]]=x[2]);
  b._byKitab={}; b._byBab={};
  b.h.forEach(h=>{
    (b._byKitab[h[1]]=b._byKitab[h[1]]||[]).push(h);
    const key=h[1]+'|'+h[2];
    (b._byBab[key]=b._byBab[key]||[]).push(h);
  });
  cache[k]=b; return b;
}
function crumb(parts){
  const c=$('#hlCrumb'); if(!c) return;
  c.innerHTML=parts.map((p,i)=>i?'<span style="opacity:.5"> › </span>'+esc(p):esc(p)).join('');
}

/* ---------- ١) قائمة الكتب ---------- */
async function renderBooks(){
  cur={book:null,kitab:null,bab:null,page:0};
  crumb(['الأحاديث النبوية']);
  const body=$('#hlBody');
  body.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  let idx;
  try{ idx=await getIndex(); }catch(e){ body.innerHTML='<div class="radio-sub">تعذر تحميل البيانات — تأكد من الاتصال لو بتستخدم الموقع.</div>'; return; }
  const total=idx.books.reduce((a,b)=>a+b.c,0);
  body.innerHTML=
    '<div class="card">'+
      '<div class="card-title">📜 الأحاديث النبوية — الكتب التسعة</div>'+
      '<div class="radio-sub" style="margin-bottom:10px">'+arNum(total)+' حديثًا كاملة بالنص، مرتبة كتابًا وبابًا، من غير اختصار. المصدر: open-hadith-data (CC BY 4.0) من المكتبة الشاملة.</div>'+
      '<div class="search-box" style="margin-bottom:10px"><input type="search" id="hlSearch" placeholder="ابحث في كتاب واحد أو في التسعة…" autocomplete="off"></div>'+
      '<div id="hlSearchBox"></div>'+
      idx.books.map(b=>
        '<div class="hl-row" data-k="'+b.k+'">'+
          '<div><div class="hl-name">'+esc(b.n)+'</div>'+
          '<div class="hl-sub"><span class="hl-stat">'+arNum(b.c)+' حديثًا</span> · <span class="hl-stat">'+arNum(b.kitabs)+' كتابًا</span> · <span class="hl-stat">'+arNum(b.babs)+' بابًا</span></div></div>'+
          '<div class="hl-arrow">›</div>'+
        '</div>').join('')+
      '<p class="src-list" style="margin-top:12px">النص من غير تشكيل كامل، وبدون أحكام المحدّثين (غير متوفرة في نسخة النشر المُرخصة). الأحاديث اللي نصها غير موجود في الطبعة مكتوب عليها ذلك صريحًا.</p>'+
    '</div>';
  body.querySelectorAll('.hl-row').forEach(el=>el.onclick=()=>openBook(el.dataset.k));
  const inp=$('#hlSearch'); if(inp) inp.oninput=()=>runSearch(inp.value);
}

/* ---------- ٢) فهرس الكتاب ---------- */
async function openBook(k){
  const body=$('#hlBody');
  body.innerHTML='<div class="radio-sub">جارٍ تحميل '+esc(k)+'… (قد يأخذ لحظة)</div>';
  let b;
  try{ b=await getBook(k); }catch(e){ body.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }
  cur={book:k,kitab:null,bab:null,page:0};
  crumb(['الأحاديث النبوية',b.n]);
  body.innerHTML=
    '<div class="card">'+
      '<button class="btn ghost" id="hlBackBooks" style="width:auto;margin-bottom:10px">‹ كل الكتب</button>'+
      '<div class="card-title">'+esc(b.n)+'</div>'+
      '<div class="radio-sub" style="margin-bottom:10px">'+arNum(b.c)+' حديثًا · الطبعة: '+esc(b.e||'')+'</div>'+
      '<div class="search-box" style="margin-bottom:10px"><input type="search" id="hlBookSearch" placeholder="ابحث في '+esc(b.n)+'…" autocomplete="off"></div>'+
      '<div id="hlBookSearchBox"></div>'+
      b.kb.map(x=>{
        const n=(b._byKitab[x[0]]||[]).length;
        return '<div class="hl-row" data-kb="'+x[0]+'"><div><div class="hl-name">'+esc(x[1]||('كتاب '+x[0]))+'</div>'+
        '<div class="hl-sub"><span class="hl-stat">'+arNum(n)+' حديثًا</span></div></div><div class="hl-arrow">›</div></div>';
      }).join('')+
    '</div>';
  $('#hlBackBooks').onclick=renderBooks;
  body.querySelectorAll('.hl-row[data-kb]').forEach(el=>el.onclick=()=>openKitab(k,+el.dataset.kb));
  const inp=$('#hlBookSearch'); if(inp) inp.oninput=()=>bookSearch(k,inp.value);
}

/* ---------- ٣) الأبواب ---------- */
async function openKitab(k,kn){
  const b=await getBook(k); cur={book:k,kitab:kn,bab:null,page:0};
  crumb(['الأحاديث النبوية',b.n,b._kbName[kn]||('كتاب '+kn)]);
  const babs=b.bb.filter(x=>x[0]===kn);
  const body=$('#hlBody');
  body.innerHTML='<div class="card">'+
    '<button class="btn ghost" id="hlBackBook" style="width:auto;margin-bottom:10px">‹ '+esc(b.n)+'</button>'+
    '<div class="card-title">'+esc(b._kbName[kn]||('كتاب '+kn))+'</div>'+
    (babs.length?babs.map(x=>{
      const n=(b._byBab[kn+'|'+x[1]]||[]).length;
      return '<div class="hl-row" data-bab="'+x[1]+'"><div><div class="hl-name">'+esc(x[2]||('باب '+x[1]))+'</div>'+
      '<div class="hl-sub"><span class="hl-stat">'+arNum(n)+' حديثًا</span></div></div><div class="hl-arrow">›</div></div>';
    }).join(''):'<div class="hl-row" data-bab="0"><div><div class="hl-name">كل أحاديث الكتاب</div></div><div class="hl-arrow">›</div></div>')+
    '</div>';
  $('#hlBackBook').onclick=()=>openBook(k);
  body.querySelectorAll('.hl-row[data-bab]').forEach(el=>el.onclick=()=>openBab(k,kn,+el.dataset.bab));
}

/* ---------- ٤) الأحاديث ---------- */
async function openBab(k,kn,bn,page){
  const b=await getBook(k); cur={book:k,kitab:kn,bab:bn,page:page||0};
  const list=(bn?b._byBab[kn+'|'+bn]:b._byKitab[kn])||[];
  crumb(['الأحاديث النبوية',b.n,b._kbName[kn]||'',bn?(b._babName[kn+'|'+bn]||''):'كل الأحاديث']);
  const body=$('#hlBody');
  const shown=list.slice(0,(cur.page+1)*PAGE);
  body.innerHTML='<div class="card">'+
    '<button class="btn ghost" id="hlBackKitab" style="width:auto;margin-bottom:10px">‹ رجوع</button>'+
    '<div class="card-title">'+esc(bn?(b._babName[kn+'|'+bn]||('باب '+bn)):(b._kbName[kn]||''))+'</div>'+
    '<div class="radio-sub" style="margin-bottom:8px">'+arNum(list.length)+' حديثًا</div>'+
    shown.map(h=>
      '<div class="hl-h" data-n="'+h[0]+'">'+
        '<div class="hl-hn">'+arNum(h[0])+'</div>'+
        '<div class="hl-ht">'+esc((h[3]||'').slice(0,180))+(h[3]&&h[3].length>180?'…':'')+'</div>'+
      '</div>').join('')+
    (shown.length<list.length?'<button class="btn ghost" id="hlMore" style="width:100%;margin-top:8px">المزيد ('+arNum(list.length-shown.length)+')</button>':'')+
    '</div>';
  $('#hlBackKitab').onclick=()=>openKitab(k,kn);
  body.querySelectorAll('.hl-h').forEach(el=>el.onclick=()=>openHadith(k,+el.dataset.n));
  const more=$('#hlMore'); if(more) more.onclick=()=>openBab(k,kn,bn,cur.page+1);
}

/* ---------- ٥) صفحة الحديث ---------- */
async function openHadith(k,n){
  const b=await getBook(k);
  const h=b.h.find(x=>x[0]===n);
  if(!h) return;
  const kn=h[1],bn=h[2],txt=(h[3]||'').trim();
  crumb(['الأحاديث النبوية',b.n,b._kbName[kn]||'',b._babName[kn+'|'+bn]||'']);
  $('#hlBody').innerHTML='<div class="card">'+
    '<button class="btn ghost" id="hlBackBab" style="width:auto;margin-bottom:10px">‹ رجوع</button>'+
    '<div class="ah-num">'+esc(b.n)+' — حديث رقم '+arNum(n)+'</div>'+
    (txt?'<p class="ah-text">'+esc(txt)+'</p>':'<p class="ah-text" style="color:#d4af37">نص غير متوفر في الطبعة</p>')+
    '<div class="ah-meta hl-meta" style="margin-top:14px;padding-top:12px">'+
      '<div>الكتاب: <b>'+esc(b._kbName[kn]||'')+'</b></div>'+
      (bn?'<div>الباب: <b>'+esc(b._babName[kn+'|'+bn]||'')+'</b></div>':'')+
      '<div>الطبعة: '+esc(b.e||'')+'</div>'+
      '<div style="opacity:.7">المصدر: open-hadith-data v0.1.0 (CC BY 4.0)</div>'+
    '</div>'+
    '<div style="display:flex;gap:8px;margin-top:12px">'+
      '<button class="btn ghost" id="hlPrev" style="flex:1">‹ السابق</button>'+
      '<button class="btn ghost" id="hlCopy" style="flex:1">نسخ النص</button>'+
      '<button class="btn ghost" id="hlNext" style="flex:1">التالي ›</button>'+
    '</div>'+
  '</div>';
  $('#hlBackBab').onclick=()=>openBab(k,kn,bn);
  const idxs=b.h.findIndex(x=>x[0]===n);
  const go=d=>{const t=b.h[idxs+d]; if(t) openHadith(k,t[0]);};
  $('#hlPrev').onclick=()=>go(-1); $('#hlNext').onclick=()=>go(1);
  $('#hlCopy').onclick=async()=>{
    try{ await navigator.clipboard.writeText(txt+' — '+b.n+'، حديث '+n); $('#hlCopy').textContent='تم النسخ ✓'; }
    catch(e){ $('#hlCopy').textContent='تعذر النسخ'; }
  };
  window.scrollTo(0,0);
}

/* ---------- البحث ---------- */
function hlMatch(b,q){
  const nq=norm(q); if(nq.length<2) return [];
  const out=[];
  for(const h of b.h){
    const t=norm(h[3]);
    if(t.indexOf(nq)>=0) out.push(h);
    if(out.length>=200) break;
  }
  return out;
}
function renderResults(container,results,label,book){
  if(!results.length){ container.innerHTML='<div class="radio-sub">مفيش نتائج.</div>'; return; }
  container.innerHTML='<div class="radio-sub" style="margin-bottom:6px">'+esc(label)+'</div>'+
    results.map(h=>'<div class="hl-h" data-n="'+h[0]+'" data-k="'+book.k+'">'+
      '<div class="hl-hn">'+arNum(h[0])+'</div><div class="hl-ht">'+esc((h[3]||'').slice(0,160))+'…</div></div>').join('');
  container.querySelectorAll('.hl-h').forEach(el=>el.onclick=async()=>{
    await openHadith(book.k,+el.dataset.n);
  });
}
let searchTimer=null;
function runSearch(q){
  clearTimeout(searchTimer);
  const box=$('#hlSearchBox'); if(!box) return;
  if(!q||norm(q).length<2){ box.innerHTML=''; return; }
  searchTimer=setTimeout(async()=>{
    const idx=await getIndex();
    const found=[];
    for(const meta of idx.books){
      let b;
      try{ b=await getBook(meta.k); }catch(e){ continue; }
      const r=hlMatch(b,q);
      r.forEach(h=>found.push({k:meta.k,n:meta.n,h}));
      if(found.length>=100) break;
    }
    if(!found.length){ box.innerHTML='<div class="radio-sub">مفيش نتائج في التسعة.</div>'; return; }
    box.innerHTML='<div class="radio-sub" style="margin-bottom:6px">نتائج في الكتب التسعة ('+arNum(found.length)+')</div>'+
      found.slice(0,100).map(x=>'<div class="hl-h" data-k="'+x.k+'" data-n="'+x.h[0]+'">'+
        '<div class="hl-hn">'+esc(x.n)+' · '+arNum(x.h[0])+'</div>'+
        '<div class="hl-ht">'+esc((x.h[3]||'').slice(0,150))+'…</div></div>').join('');
    box.querySelectorAll('.hl-h').forEach(el=>el.onclick=()=>openHadith(el.dataset.k,+el.dataset.n));
  },400);
}
async function bookSearch(k,q){
  const box=$('#hlBookSearchBox'); if(!box) return;
  if(!q||norm(q).length<2){ box.innerHTML=''; return; }
  const b=await getBook(k);
  const r=hlMatch(b,q);
  renderResults(box,r,'نتائج في '+b.n+' ('+arNum(r.length)+')',b);
}

/* ---------- التنسيق ---------- */
function injectCss(){
  if(document.getElementById('hlCss')) return;
  const st=document.createElement('style'); st.id='hlCss';
  st.textContent=`
  .hl-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px;margin-bottom:10px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18);cursor:pointer}
  #hlCrumb{font-size:14.5px !important;line-height:1.95 !important;word-break:normal !important;overflow-wrap:normal !important}
  .hl-name{line-height:1.7}
  .hl-sub{line-height:1.85 !important;font-size:13px !important;word-break:keep-all !important;overflow-wrap:normal !important}
  .hl-stat{display:inline-block;white-space:nowrap}
  .ah-text{font-size:calc(19px * var(--rs,1)) !important;line-height:2.25 !important;word-break:normal !important;overflow-wrap:break-word !important;hyphens:none !important;letter-spacing:0 !important;text-align:start;padding:0 2px}
  .ah-num{font-size:calc(17px * var(--rs,1)) !important;line-height:1.8 !important;margin-bottom:10px !important}
  .hl-meta{font-size:calc(14px * var(--rs,1));line-height:2;color:rgba(247,243,232,.72)}
  .hl-meta b{color:#e3c766;font-weight:700}
  .hl-row:active{background:rgba(212,175,55,.12)}
  .hl-name{font-weight:700;font-size:15px}
  .hl-sub{font-size:12px;opacity:.7;margin-top:2px}
  .hl-arrow{opacity:.6;font-size:20px}
  .hl-h{display:flex;gap:10px;padding:10px;margin-bottom:8px;border-radius:10px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);cursor:pointer}
  .hl-hn{color:#d4af37;font-weight:700;font-size:12px;min-width:44px}
  .hl-ht{font-size:14px;line-height:1.9;flex:1}
  `;
  document.head.appendChild(st);
}

/* ---------- التهيئة ---------- */
function init(){
  injectCss();
  if(!$('#hlBody')) return;
  if(!$('#hlBody').dataset.ready){ $('#hlBody').dataset.ready='1'; renderBooks(); }
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='hadithlib') init(); };
window.HL={openBook,openHadith,renderBooks};
document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('view-hadithlib')?.classList.contains('active')) init(); });
})();
