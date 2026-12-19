/* 🔖 علامة الوقف — تحديد آخر آية وصل إليها، والرجوع لها بضغطة
   بتتحفظ في المتصفح وفي تطبيق أندرويد (SharedPreferences) عشان تفضل بعد مسح الكاش. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.prototype.slice.call(document.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const arNum=n=>{try{return Number(n).toLocaleString('ar-EG')}catch(e){return String(n)}};
function LS(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

let mark=LS('nour_stop',null);

/* استرجاع العلامة من تطبيق أندرويد لو موجودة (تفضل بعد مسح كاش الويب) */
function pullFromShell(){
  try{
    if(window.Android&&window.Android.getStopMark){
      const raw=window.Android.getStopMark();
      if(raw&&raw!=='null'&&raw!=='{}'){
        const o=JSON.parse(raw);
        if(o&&o.s){ mark={s:+o.s,a:+o.a,n:o.n||'',at:o.at||Date.now()}; S('nour_stop',mark); }
      }
    }
  }catch(e){}
}
function pushToShell(){
  try{ if(window.Android&&window.Android.setStopMark) window.Android.setStopMark(JSON.stringify(mark||{})); }catch(e){}
}

function setMark(s,a,sname){
  mark={s:+s,a:+a,n:sname||'',at:Date.now()};
  S('nour_stop',mark); pushToShell();
  decorateReader(); renderResumeCard(); decorateIndex();
}
function clearMark(){
  mark=null; S('nour_stop',null); pushToShell();
  decorateReader(); renderResumeCard(); decorateIndex();
}

/* ---------- زر على كل آية في القارئ ---------- */
function decorateReader(){
  const body=$('#readerBody'); if(!body) return;
  // بطاقات / تمرير متصل
  $$('#readerBody .ayah-block').forEach(blk=>{
    if(blk.querySelector('.stop-btn')) return;
    const n=+blk.id.replace('ay','');
    const isMarked=mark&&mark.s===LAST_S&&mark.a===n;
    const b=document.createElement('button');
    b.className='stop-btn'+(isMarked?' on':'');
    b.textContent=isMarked?'◉ علامة الوقف هنا ✓':'◉ علامة وقف';
    b.onclick=e=>{ e.stopPropagation(); setMark(LAST_S,n,LAST_NAME); };
    blk.appendChild(b);
    if(isMarked) blk.classList.add('is-stop');
  });
  // وضع صفحة المصحف
  $$('#readerBody .pg-ayah').forEach(sp=>{
    if(mark&&mark.s===LAST_S&&mark.a===+sp.dataset.a) sp.classList.add('is-stop');
  });
}

/* ---------- كارت «كمّل من هنا» في صفحة القرآن ---------- */
function renderResumeCard(){
  const host=$('#view-quran'); if(!host) return;
  let card=$('#resumeCard');
  if(!mark){ if(card) card.remove(); return; }
  if(!card){
    card=document.createElement('div'); card.id='resumeCard'; card.className='card';
    host.insertBefore(card, host.firstChild);
  }
  card.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'+
    '<div><div style="font-weight:800;margin-bottom:2px">🔖 كمّل من هنا</div>'+
    '<div class="radio-sub" style="margin:0">'+esc(mark.n||('سورة '+arNum(mark.s)))+' — آية '+arNum(mark.a)+'</div></div>'+
    '<div style="display:flex;gap:6px">'+
      '<button class="btn gold" id="resumeGo" style="width:auto;padding:8px 14px">افتح</button>'+
      '<button class="btn ghost" id="resumeClear" style="width:auto;padding:8px 14px">مسح</button>'+
    '</div></div>';
  $('#resumeGo').onclick=()=>openSurah(+mark.s,+mark.a);
  $('#resumeClear').onclick=()=>{ if(confirm('تحذف علامة الوقف؟')) clearMark(); };
}

/* ---------- علامة في فهرس السور ---------- */
function decorateIndex(){
  const list=$('#surahList'); if(!list) return;
  $$('#surahList .surah-item').forEach(el=>{
    el.classList.remove('has-stop');
    const old=el.querySelector('.stop-badge'); if(old) old.remove();
  });
  if(!mark) return;
  const el=list.querySelector('.surah-item[data-n="'+mark.s+'"]');
  if(!el) return;
  el.classList.add('has-stop');
  // نجمع الاسم والوصف في عمود واحد عشان سطر الوقف ياخد سطر لوحده والاسم ما يتقصّش
  let body=el.querySelector('.sm-body');
  if(!body){
    const name=el.querySelector('.surah-name');
    const meta=el.querySelector('.surah-meta');
    if(name){
      body=document.createElement('div'); body.className='sm-body';
      name.parentNode.insertBefore(body,name);
      body.appendChild(name);
      if(meta) body.appendChild(meta);
    }
  }
  const badge=document.createElement('div');
  badge.className='stop-badge';
  badge.textContent='◉ وقفت عند الآية '+arNum(mark.a);
  if(body) body.appendChild(badge); else el.appendChild(badge);
}

/* ---------- تتبّع السورة المفتوحة ---------- */
let LAST_S=0, LAST_NAME='';
function watchReader(){
  const body=$('#readerBody'); if(!body) return;
  const obs=new MutationObserver(()=>{
    const t=$('#readerTitle');
    if(t&&t.textContent) LAST_NAME=t.textContent.trim();
    if(LAST_S) decorateReader();
  });
  obs.observe(body,{childList:true,subtree:false});
}

const _open=window.openSurah;
window.openSurah=function(n,scrollTo){
  LAST_S=+n;
  const p=_open.apply(this,arguments);
  setTimeout(()=>{ const t=$('#readerTitle'); if(t) LAST_NAME=t.textContent.trim(); decorateReader(); },600);
  return p;
};

function css(){
  if(document.getElementById('smCss')) return;
  const st=document.createElement('style'); st.id='smCss';
  st.textContent=`
  .stop-btn{margin-top:6px;font-family:inherit;font-size:12px;font-weight:700;padding:6px 10px;border-radius:9px;cursor:pointer;
    background:transparent;color:var(--gold2,#e3c766);border:1px dashed rgba(201,162,39,.55)}
  .stop-btn.on{background:linear-gradient(180deg,#e3c766,#c9a227);color:#06231a;border:1px solid #f2de9a}
  .ayah-block.is-stop{outline:2px solid rgba(227,199,102,.55);outline-offset:4px;border-radius:10px}
  .pg-ayah.is-stop{background:rgba(227,199,102,.22);border-radius:6px;box-shadow:0 0 0 2px rgba(227,199,102,.45)}
  .surah-item.has-stop{border:1px solid rgba(201,162,39,.75);background:rgba(201,162,39,.10)}
  .stop-badge{margin-top:3px;font-size:11.5px;font-weight:700;color:#e3c766}
  .sm-body{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
  .sm-body .surah-name{white-space:normal;overflow-wrap:anywhere;line-height:1.5}
  .surah-item.has-stop{align-items:center}
  `;
  document.head.appendChild(st);
}

function init(){
  css(); pullFromShell();
  const s=LS('nour_bookmark',null);
  if(s&&s.s) LAST_S=+s.s;
  renderResumeCard(); decorateIndex(); decorateReader(); watchReader();
  const list=$('#surahList');
  if(list) new MutationObserver(()=>decorateIndex()).observe(list,{childList:true});
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='quran'){ renderResumeCard(); decorateIndex(); } };
document.addEventListener('DOMContentLoaded',()=>setTimeout(init,800));
if(document.readyState!=='loading') setTimeout(init,800);
window.STOPMARK={get:()=>mark,set:setMark,clear:clearMark};
})();
