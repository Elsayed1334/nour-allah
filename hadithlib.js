/* الأحاديث النبوية — الكتب التسعة كاملة
 المصدر: open-hadith-data v0.1.0 (CC BY 4.0) — github.com/samt-qa/open-hadith-data
 التصفح: كتاب ← باب ← حديث. البحث: بدون تشكيل ولا همزات. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const REMOTE='https://nour.itqan-ifrs.com/'; /* نسخة البلاي: بيانات الحديث تُجلب من الموقع عند الطلب */
const BASE=(location.protocol==='file:'?REMOTE:'')+'/data/hadith/';
let IDX=null;                 // فهرس الكتب (index.json)
const cache={};               // k -> book object
let cur={book:null,kitab:null,bab:null,page:0};
const PAGE=20;
/* التخزين الأوفلاين بيتعمل في الـ Service Worker (sw.js) لكل مسارات /data/ —
   فمش بنكرر الكاش هنا عشان منستهلكش مساحة المستخدم مرتين. */
async function fetchJSON(url){
 const r=await fetch(url);
 if(!r.ok) throw new Error('HTTP '+r.status);
 return await r.json();
}

function arNum(n){ try{ return Number(n).toLocaleString('ar-EG'); }catch(e){ return String(n); } }

async function getIndex(){
 if(IDX) return IDX;
 IDX=await fetchJSON(BASE+'index.json');
 return IDX;
}
async function getBook(k){
 if(cache[k]) return cache[k];
 const b=await fetchJSON(BASE+k+'.json');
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
 try{ idx=await getIndex(); }catch(e){ body.innerHTML='<div class="radio-sub">تعذر تحميل البيانات — تأكد من الاتصال لو بتستخدم الموقع.</div>'; if(window.HL_DEBUG) console.log('HL index error:',e&&e.message); return; }
 const total=idx.books.reduce((a,b)=>a+b.c,0);
 body.innerHTML=
 '<div class="card">'+
 '<div class="card-title"> الأحاديث النبوية — الكتب التسعة</div>'+
 '<div class="radio-sub" style="margin-bottom:10px">'+arNum(total)+' حديثًا كاملة بالنص، مرتبة كتابًا وبابًا، من غير اختصار. المصدر: open-hadith-data (CC BY 4.0) من المكتبة الشاملة.</div>'+
 '<div class="search-box" style="margin-bottom:6px"><input type="search" id="hlSearch" placeholder="ابحث في كتاب واحد أو في التسعة…" autocomplete="off"></div>'+
 '<div class="hl-filters"><select id="hlBookSel"><option value="all">كل الكتب التسعة</option>'+idx.books.map(b=>'<option value="'+b.k+'">'+esc(b.n)+'</option>').join('')+'</select>'+
 '<label class="hl-chk"><input type="checkbox" id="hlMatn"> متن فقط (من غير الإسناد)</label></div>'+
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
 const bs=$('#hlBookSel'); if(bs) bs.onchange=()=>runSearch(inp?inp.value:'');
 const mt=$('#hlMatn'); if(mt) mt.onchange=()=>runSearch(inp?inp.value:'');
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
 '<div class="search-box" style="margin-bottom:6px"><input type="search" id="hlBookSearch" placeholder="ابحث في '+esc(b.n)+'…" autocomplete="off"></div>'+
 '<div class="hl-filters"><label class="hl-chk"><input type="checkbox" id="hlBookMatn"> متن فقط (من غير الإسناد)</label></div>'+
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
 const mt2=$('#hlBookMatn'); if(mt2) mt2.onchange=()=>bookSearch(k,inp?inp.value:'');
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
 try{ await navigator.clipboard.writeText(txt+' — '+b.n+'، حديث '+n); $('#hlCopy').textContent='تم النسخ '; }
 catch(e){ $('#hlCopy').textContent='تعذر النسخ'; }
 };
 window.scrollTo(0,0);
}

/* ---------- البحث بالفهرس ---------- */
const IDXC={};
async function getIdx(k){
 if(IDXC[k]) return IDXC[k];
 const j=await fetchJSON(BASE+'idx-'+k+'.json');
 j._hk=j.hk.split('.'); j._hn=j.hn.split('.');
 IDXC[k]=j; return j;
}
function qtokens(q){ return norm(q).split(' ').filter(t=>t.length>=2); }
function findTokens(idx,tok){
 const t=idx.t; let lo=0,hi=t.length-1,pos=-1;
 while(lo<=hi){ const m=(lo+hi)>>1; if(t[m]<tok) lo=m+1; else { if(t[m]===tok) pos=m; hi=m-1; } }
 if(pos>=0) return [pos];
 const out=[]; let i=lo;
 while(i<t.length&&t[i].startsWith(tok)&&out.length<6){ out.push(i); i++; }
 return out;
}
function postings(idx,ti,matn){
 const src=matn?idx.pm:idx.p;
 const s=src[ti]; if(!s) return [];
 const out=[]; let prev=-1;
 for(const part of s.split('.')){ prev+=parseInt(part,36); out.push(prev); }
 return out;
}
async function searchBooks(q,opt){
 opt=opt||{};
 const toks=qtokens(q); if(!toks.length) return [];
 const list=(opt.book&&opt.book!=='all')?[opt.book]:['bukhari','muslim','abudawud','tirmidhi','nasai','ibnmajah','malik','darimi','ahmad'];
 const out=[]; const CAP=60;
 for(const k of list){
  let idx; try{ idx=await getIdx(k); }catch(e){ continue; }
  let cand=null;
  for(const tk of toks){
   const ids=findTokens(idx,tk);
   if(!ids.length){ cand=[]; break; }
   const set=new Set(); ids.forEach(i=>postings(idx,i,!!opt.matn).forEach(v=>set.add(v)));
   cand = cand===null ? set : new Set([...cand].filter(v=>set.has(v)));
   if(!cand.size) break;
  }
  if(!cand||!cand.size) continue;
  let arr=[...cand].sort((a,b)=>a-b).slice(0,CAP);
  const idxName=(opt.names&&opt.names[k])||k;
  arr.forEach(i=>out.push({k,name:idxName,num:parseInt(idx._hn[i],36),kitab:idx.kb[idx._hk[i]]||'',i}));
  if(out.length>=120) break;
 }
 return out;
}
function renderResults(container,results,label){
 if(!results.length){ container.innerHTML='<div class="radio-sub">مفيش نتائج.</div>'; return; }
 container.innerHTML='<div class="radio-sub" style="margin-bottom:6px">'+esc(label)+' ('+arNum(results.length)+')</div>'+
 results.map(x=>'<div class="hl-h" data-k="'+x.k+'" data-n="'+x.num+'">'+
 '<div class="hl-hn">'+esc(x.name)+' · '+arNum(x.num)+'</div>'+
 '<div class="hl-ht">'+esc(x.kitab)+'</div></div>').join('');
 container.querySelectorAll('.hl-h').forEach(el=>el.onclick=()=>openHadith(el.dataset.k,+el.dataset.n));
}
let searchTimer=null, searchSeq=0;
function runSearch(q){
 clearTimeout(searchTimer);
 const box=$('#hlSearchBox'); if(!box) return;
 if(!q||norm(q).length<2){ box.innerHTML=''; return; }
 searchTimer=setTimeout(async()=>{
  const seq=++searchSeq;
  const bookSel=$('#hlBookSel'), matn=$('#hlMatn');
  box.innerHTML='<div class="radio-sub">جارٍ البحث…</div>';
  const idx=await getIndex();
  const names={}; idx.books.forEach(b=>names[b.k]=b.n);
  const res=await searchBooks(q,{book:bookSel?bookSel.value:'all',matn:matn?matn.checked:false,names});
  if(seq!==searchSeq) return;
  const lbl=(bookSel&&bookSel.value!=='all')?('نتائج في '+names[bookSel.value]):'نتائج في الكتب التسعة';
  renderResults(box,res,lbl+(matn&&matn.checked?' — متن فقط':''));
 },350);
}
async function bookSearch(k,q){
 const box=$('#hlBookSearchBox'); if(!box) return;
 if(!q||norm(q).length<2){ box.innerHTML=''; return; }
 const matn=$('#hlBookMatn');
 const b=await getBook(k);
 const res=await searchBooks(q,{book:k,matn:matn?matn.checked:false,names:{[k]:b.n}});
 renderResults(box,res,'نتائج في '+b.n+(matn&&matn.checked?' — متن فقط':''));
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
 .hl-filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
 .hl-filters select{flex:1;min-width:150px;padding:9px 10px;border-radius:10px;background:rgba(255,255,255,.06);color:inherit;border:1px solid rgba(212,175,55,.25);font-size:13px}
 .hl-chk{display:flex;align-items:center;gap:6px;font-size:13px;white-space:nowrap;opacity:.9}
 .hl-chk input{width:auto}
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
