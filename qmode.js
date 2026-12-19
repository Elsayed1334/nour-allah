/* 📖 أوضاع قراءة القرآن + اختيار الخط
   - ٣ أوضاع: بطاقات لكل آية / صفحة مصحف / تمرير متصل
   - ٤ خطوط عربية كلها برخصة SIL OFL 1.1
   - الاختيار بيتحفظ: الخط والوضع والمقاس والوضع الليلي */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.prototype.slice.call(document.querySelectorAll(s));
function LS(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
const arNum=n=>{try{return Number(n).toLocaleString('ar-EG')}catch(e){return String(n)}};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const FONTS=[
  {id:'amiri',name:'أميري قرآن (رسم عثماني)',css:"'Amiri Quran',serif"},
  {id:'scheherazade',name:'شهرزاد الجديد',css:"'Scheherazade New',serif"},
  {id:'noto',name:'نوتو نسخ',css:"'Noto Naskh Arabic',serif"},
  {id:'lateef',name:'لطيف',css:"'Lateef',serif"}
];
const MODES=[
  {id:'cards',name:'بطاقات'},
  {id:'page',name:'صفحة مصحف'},
  {id:'scroll',name:'تمرير متصل'}
];
let state={mode:LS('nour_mode','cards'),font:LS('nour_font','amiri'),night:LS('nour_night',false)};
let PAGES=null;

function fontCss(id){const f=FONTS.filter(x=>x.id===id)[0]||FONTS[0];return f.css;}

async function pages(){
  if(PAGES) return PAGES;
  try{ PAGES=await (await fetch('data/pages.json')).json(); }catch(e){ PAGES={}; }
  return PAGES;
}

function css(){
  if(document.getElementById('qmCss')) return;
  const st=document.createElement('style'); st.id='qmCss';
  st.textContent=`
  @font-face{font-family:'Scheherazade New';src:url('fonts/scheherazade-new.woff2') format('woff2');font-display:swap}
  @font-face{font-family:'Noto Naskh Arabic';src:url('fonts/noto-naskh.woff2') format('woff2');font-display:swap}
  @font-face{font-family:'Lateef';src:url('fonts/lateef.woff2') format('woff2');font-display:swap}
  .qm-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:0 0 12px}
  .qm-bar button{font-family:inherit;font-size:13.5px;font-weight:800;padding:9px 13px;border-radius:11px;cursor:pointer;
    background:rgba(0,0,0,.05);color:var(--ink,#16241f);border:1px solid rgba(201,162,39,.45)}
  .qm-night .qm-bar button{background:rgba(255,255,255,.08);color:#f7f3e8}
  .qm-bar button.on{background:linear-gradient(180deg,#e3c766,#c9a227);color:#06231a;border-color:#f2de9a}
  .qm-fonts{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;-webkit-overflow-scrolling:touch}
  .qm-font{min-width:150px;flex:0 0 auto;text-align:center;padding:10px;border-radius:14px;cursor:pointer;
    background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.28)}
  .qm-font.on{border-color:#e3c766;background:rgba(227,199,102,.14)}
  .qm-font .pf{font-size:24px;line-height:1.9;margin-bottom:4px}
  .qm-font .pn{font-size:12px;opacity:.85}
  .qm-font .pl{font-size:10px;opacity:.55}
  #readerBody{--qm-font:'Amiri Quran',serif}
  #readerBody .ayah-line{font-family:var(--qm-font) !important}
  .qm-page{border:1px solid rgba(201,162,39,.35);border-radius:14px;padding:16px 14px;margin-bottom:14px;background:rgba(255,255,255,.03)}
  .qm-page .pg-body{font-family:var(--qm-font);font-size:calc(21px * var(--rs,1));line-height:2.45;text-align:justify;text-align-last:center}
  .qm-page .pg-ayah{cursor:pointer}
  .qm-page .pg-ayah.act{background:rgba(227,199,102,.16);border-radius:6px}
  .qm-page .pg-num{color:#e3c766;font-size:.7em;vertical-align:super;margin:0 2px}
  .qm-page .pg-foot{text-align:center;color:rgba(247,243,232,.55);font-size:12px;margin-top:10px}
  .qm-cont .ayah-block{border:0 !important;background:transparent !important;padding:0 0 10px !important;margin:0 !important}
  .qm-cont .ayah-line{font-size:calc(22px * var(--rs,1));line-height:2.35}
  .qm-tafsir{margin-top:10px;border-radius:12px;padding:12px;background:rgba(227,199,102,.10);border:1px solid rgba(201,162,39,.30);font-size:14px;line-height:2}
  body.qm-night #view-reader{background:#050403}
  body.qm-night #view-reader .qm-page,body.qm-night #view-reader .ayah-block{background:#0b0906 !important;border-color:#241d0d !important}
  body.qm-night #view-reader .ayah-line,body.qm-night #view-reader .pg-body{color:#f0dcae}
  `;
  document.head.appendChild(st);
}

function toolbar(){
  const host=$('#view-reader');
  if(!host) return;
  let bar=$('#qmBar');
  if(!bar){
    bar=document.createElement('div'); bar.id='qmBar'; bar.className='qm-bar';
    const head=$('#readerHead')||host.querySelector('.reader-head')||host.firstElementChild;
    if(head && head.nextSibling) head.parentNode.insertBefore(bar, head.nextSibling);
    else host.insertBefore(bar, host.firstChild);
  }
  bar.innerHTML=MODES.map(m=>'<button data-mode="'+m.id+'" class="'+(state.mode===m.id?'on':'')+'">'+m.name+'</button>').join('')+
    '<button data-act="fonts">الخط: '+((FONTS.filter(f=>f.id===state.font)[0]||FONTS[0]).name.split(' ')[0])+'</button>'+
    '<button data-act="size-">A−</button><button data-act="size+">A+</button>'+
    '<button data-act="night" class="'+(state.night?'on':'')+'">'+(state.night?'🌙 ليلي':'☀️ نهاري')+'</button>';
  bar.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{ state.mode=b.dataset.mode; S('nour_mode',state.mode); toolbar(); rerender(); });
  bar.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.act;
    if(a==='fonts'){ toggleFonts(); }
    else if(a==='size-'){ const v=Math.max(.8,(LS('nour-rs',1.08)-0.08)); S('nour-rs',+v.toFixed(2)); document.documentElement.style.setProperty('--rs',String(v)); }
    else if(a==='size+'){ const v=Math.min(1.9,(LS('nour-rs',1.08)+0.08)); S('nour-rs',+v.toFixed(2)); document.documentElement.style.setProperty('--rs',String(v)); }
    else if(a==='night'){ state.night=!state.night; S('nour_night',state.night); applyNight(); toolbar(); }
  });
  applyNight();
  applyFont();
}
function applyNight(){
  document.body.classList.toggle('qm-night',!!state.night);
  if(state.night) document.documentElement.classList.add('night'); else document.documentElement.classList.remove('night');
}
function applyFont(){
  const body=$('#readerBody'); if(body) body.style.setProperty('--qm-font',fontCss(state.font));
}
function toggleFonts(){
  let box=$('#qmFonts');
  if(box){ box.remove(); return; }
  box=document.createElement('div'); box.id='qmFonts'; box.className='qm-fonts';
  const preview='قُلْ هُوَ ٱللَّهُ أَحَدٌ';
  box.innerHTML=FONTS.map(f=>'<div class="qm-font '+(state.font===f.id?'on':'')+'" data-font="'+f.id+'">'+
    '<div class="pf" style="font-family:'+f.css+'">'+preview+'</div>'+
    '<div class="pn">'+f.name+'</div><div class="pl">رخصة SIL OFL 1.1</div></div>').join('');
  const bar=$('#qmBar'); if(bar) bar.parentNode.insertBefore(box, bar.nextSibling);
  box.querySelectorAll('[data-font]').forEach(el=>el.onclick=()=>{
    state.font=el.dataset.font; S('nour_font',state.font); applyFont();
    box.querySelectorAll('.qm-font').forEach(x=>x.classList.toggle('on',x.dataset.font===state.font));
  });
}

/* ---------- إعادة الرسم ---------- */
let LAST=null;
function rerender(){ if(LAST) renderReader(LAST.s, LAST.scrollTo); }

async function renderReader(s,scrollTo){
  LAST={s:s,scrollTo:scrollTo};
  css(); toolbar();
  const body=$('#readerBody'); if(!body) return;
  applyFont();
  const bism=(s.n!==1&&s.n!==9)?'<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>':'';
  let html='';

  if(state.mode==='cards'){
    html=bism+s.ayahs.map(a=>
      '<div class="ayah-block" id="ay'+a.n+'">'+
        '<div class="ayah-line">'+a.text+' <span class="ayah-num">'+arNum(a.n)+'</span></div>'+
        '<button class="tafsir-btn" data-a="'+a.n+'">التفسير الميسر</button>'+
        '<div class="tafsir-box" id="tf'+a.n+'"><span class="tf-label">التفسير الميسر: </span>'+esc(a.tafsir)+'</div>'+
      '</div>').join('');
  } else if(state.mode==='scroll'){
    html='<div class="qm-cont">'+bism+s.ayahs.map(a=>
      '<div class="ayah-block" id="ay'+a.n+'">'+
        '<div class="ayah-line">'+a.text+' <span class="ayah-num">'+arNum(a.n)+'</span></div>'+
        '<div class="tafsir-box" id="tf'+a.n+'"><span class="tf-label">التفسير الميسر: </span>'+esc(a.tafsir)+'</div>'+
      '</div>').join('')+'</div>';
  } else {
    const pg=await pages();
    const list=pg[String(s.n)]||[];
    const groups={};
    s.ayahs.forEach((a,i)=>{ const p=list[i]||0; (groups[p]=groups[p]||[]).push(a); });
    html=bism+Object.keys(groups).map(p=>{
      const ayahs=groups[p];
      return '<div class="qm-page" id="pg'+p+'">'+
        '<div class="pg-body">'+ayahs.map(a=>'<span class="pg-ayah" data-a="'+a.n+'">'+a.text+'<span class="pg-num">'+arNum(a.n)+'</span></span> ').join('')+'</div>'+
        '<div class="pg-foot">صفحة '+arNum(p)+' — '+esc(s.ar||s.name)+'</div>'+
        '<div class="qm-tafsir" id="tfp'+p+'" style="display:none"></div>'+
      '</div>';
    }).join('');
  }
  body.innerHTML=html;

  if(state.mode==='cards'){
    $$('#readerBody .tafsir-btn').forEach(b=>b.onclick=()=>{ $('#tf'+b.dataset.a).classList.toggle('open'); });
    $$('#readerBody .ayah-line').forEach(l=>{ l.style.cursor='pointer'; l.onclick=()=>{ const blk=l.closest('.ayah-block'); const box=blk&&blk.querySelector('.tafsir-box'); if(box) box.classList.toggle('open'); }; });
  } else if(state.mode==='scroll'){
    $$('#readerBody .ayah-line').forEach(l=>{ l.style.cursor='pointer'; l.onclick=()=>{ const blk=l.closest('.ayah-block'); const box=blk&&blk.querySelector('.tafsir-box'); if(box) box.classList.toggle('open'); }; });
  } else {
    $$('#readerBody .pg-ayah').forEach(sp=>{
      sp.onclick=()=>{
        const a=+sp.dataset.a;
        const ay=s.ayahs.filter(x=>+x.n===a)[0]; if(!ay) return;
        const pageEl=sp.closest('.qm-page');
        const box=pageEl.querySelector('.qm-tafsir');
        const on=box.style.display==='none';
        $$('#readerBody .pg-ayah').forEach(x=>x.classList.remove('act'));
        if(on){ sp.classList.add('act'); box.style.display=''; box.innerHTML='<b style="color:#e3c766">التفسير الميسر — آية '+arNum(a)+': </b>'+esc(ay.tafsir); }
        else { box.style.display='none'; }
      };
    });
  }

  // حفظ موضع القراءة
  try{
    const blocks=$$('#readerBody .ayah-block, #readerBody .qm-page');
    const obs=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ const el=e.target; const n=el.id.indexOf('ay')===0?+el.id.slice(2):(el.id.indexOf('pg')===0?null:+el.id.slice(2)); if(n) LS('nour_bookmark',{s:+s.n,a:n}); } }); },{rootMargin:'-40% 0px -50% 0px'});
    blocks.forEach(b=>obs.observe(b));
  }catch(e){}

  if(scrollTo&&scrollTo>1){
    setTimeout(()=>{const el=$('#ay'+scrollTo);if(el)el.scrollIntoView({block:'center'});},80);
  }
}

/* نستبدل الدالة الأصلية بعد تحميل app.js */
window.renderReader=renderReader;
css();
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>{ toolbar(); applyNight(); });
else { toolbar(); applyNight(); }
window.QM={state:state,rerender:rerender};
})();
