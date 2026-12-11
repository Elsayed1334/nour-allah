/* ✨ معجزات النبي ﷺ — مع فيديوهات المشايخ */
(function(){
'use strict';
const $=s=>document.querySelector(s);
let M=null, V=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
const AR_D='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>AR_D[d]);

function viewsLabel(n){
  if(n>=1000000) return 'أكثر من '+ar((n/1000000).toFixed(1).replace('.0','').replace('.',','))+' مليون مشاهدة';
  if(n>=1000) return 'أكثر من '+ar(Math.floor(n/1000))+' ألف مشاهدة';
  return ar(n)+' مشاهدة';
}
function toast(m){
  let t=$('#p2toast');
  if(!t){ t=document.createElement('div'); t.id='p2toast'; t.style.cssText='position:fixed;bottom:90px;right:16px;left:16px;background:#0e4636;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;z-index:999;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.4)'; document.body.appendChild(t); }
  t.textContent=m; t.style.opacity='1'; t.style.display='block';
  clearTimeout(t._h); t._h=setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.style.display='none',350)},3000);
}
function thumb(id){ return 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'; }

/* ---------- صف فيديو ---------- */
function vRow(v,i){
  return '<button class="mv-row" data-v="'+i+'">'+
    '<span class="mv-thumb"><img src="'+thumb(v.id)+'" alt="" loading="lazy"><span class="mv-play">▶</span><span class="mv-dur">'+esc(v.dur)+'</span></span>'+
    '<span class="mv-txt">'+
      '<span class="mv-sheikh">'+esc(v.sheikh)+'</span>'+
      '<span class="mv-name">'+esc(v.m)+'</span>'+
      '<span class="mv-note">'+esc(v.note)+'</span>'+
      '<span class="mv-meta">'+viewsLabel(v.views)+'</span>'+
    '</span></button>';
}

/* ---------- المشغل ---------- */
function openPlayer(i){
  const v=V[i];
  let ov=$('#mvOv');
  if(!ov){ ov=document.createElement('div'); ov.id='mvOv'; ov.className='mv-ov'; document.body.appendChild(ov); }
  const next=(i+1)%V.length;
  ov.innerHTML=
    '<div class="mv-ov-top"><span class="mv-ov-t">'+esc(v.m)+'</span><button class="mv-x" id="mvClose">✕</button></div>'+
    '<div class="mv-stage" id="mvStage">'+
      '<iframe id="mvFrame" src="https://www.youtube.com/embed/'+v.id+'?autoplay=1&rel=0&playsinline=1&modestbranding=1" '+
      'title="'+esc(v.m)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen frameborder="0"></iframe>'+
    '</div>'+
    '<div class="mv-ov-info">'+
      '<div class="mv-ov-s">'+esc(v.sheikh)+' <span class="mv-ov-c">· '+esc(v.ch)+' · '+viewsLabel(v.views)+'</span></div>'+
      '<div class="mv-ov-n">'+esc(v.note)+'</div>'+
    '</div>'+
    '<div class="mv-ov-btns">'+
      '<button class="btn" id="mvNext">التالي ⏭</button>'+
      '<button class="btn" id="mvRot">🔄 تدوير</button>'+
      '<button class="btn" id="mvFs">⛶ ملء الشاشة</button>'+
      '<button class="btn ghost" id="mvYt">▶ يوتيوب</button>'+
    '</div>'+
    '<div class="mv-ov-hint">لو الفيديو مش راضي يشتغل هنا، دوس «يوتيوب» وهيفتح على التطبيق أو المتصفح.</div>';
  ov.classList.add('on'); document.body.style.overflow='hidden';
  $('#mvClose').onclick=closePlayer;
  $('#mvNext').onclick=()=>{ openPlayer(next); };
  $('#mvYt').onclick=()=>{ window.open('https://www.youtube.com/watch?v='+v.id,'_blank'); };
  $('#mvFs').onclick=()=>{
    const st=$('#mvStage');
    if(document.fullscreenElement){ document.exitFullscreen(); return; }
    if(st.requestFullscreen) st.requestFullscreen();
    else if(st.webkitRequestFullscreen) st.webkitRequestFullscreen();
    else toast('ملء الشاشة مش متاح — جرّب تدوير الشاشة');
  };
  $('#mvRot').onclick=()=>{
    const st=$('#mvStage');
    st.classList.toggle('rot');
    toast(st.classList.contains('rot')?'اتدوّر — دوس تاني ترجعه':'رجعت زي ما كانت');
  };
}
function closePlayer(){
  const ov=$('#mvOv'); if(ov){ ov.classList.remove('on'); ov.innerHTML=''; }
  document.body.style.overflow='';
}

/* ---------- القسم ---------- */
async function render(){
  const box=$('#miraclesBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  try{
    if(!M) M=await (await fetch('data/miracles.json')).json();
    if(!V) V=await (await fetch('data/miracles-videos.json')).json();
  }catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }

  const cats=[...new Set(M.map(x=>x.c))];
  box.innerHTML=
    '<div class="chips" id="mirCats" style="margin-bottom:10px">'+
      '<button class="chip on" data-c="all">الكل</button>'+
      '<button class="chip" data-c="videos">▶ فيديوهات</button>'+
      cats.map(c=>'<button class="chip" data-c="'+esc(c)+'">'+esc(c)+'</button>').join('')+
    '</div><div id="mirList"></div>';

  function vidsOf(title){ return V.map((v,i)=>({v,i})).filter(o=>o.v.m===title); }

  function list(c){
    const el=$('#mirList');
    if(c==='videos'){
      el.innerHTML='<div class="radio-sub" style="margin-bottom:8px">كل الفيديوهات في قايمة واحدة — دوس على أي واحد يتشغّل جوه التطبيق، و«التالي» بيكمّل عليهم.</div>'+
        '<div class="mv-playlist">'+V.map((v,i)=>vRow(v,i)).join('')+'</div>';
    }else{
      const items=c==='all'?M:M.filter(x=>x.c===c);
      el.innerHTML=items.map(x=>{
        const vs=vidsOf(x.t);
        return '<div class="mir-card">'+
          '<div class="mir-t">✨ '+esc(x.t)+'</div>'+
          '<div class="mir-c">'+esc(x.c)+'</div>'+
          '<div class="mir-d">'+esc(x.d)+'</div>'+
          (vs.length?'<div class="mv-list">'+vs.map(o=>vRow(o.v,o.i)).join('')+'</div>':'')+
          '</div>';
      }).join('');
    }
    el.querySelectorAll('.mv-row').forEach(b=>{ b.onclick=()=>openPlayer(+b.dataset.v); });
  }

  box.querySelectorAll('#mirCats .chip').forEach(ch=>{
    ch.onclick=()=>{
      box.querySelectorAll('#mirCats .chip').forEach(x=>x.classList.toggle('on',x===ch));
      list(ch.dataset.c);
      window.scrollTo(0,0);
    };
  });
  list('all');
}

const _show=window.show;
window.show=function(v){ _show(v); if(v==='miracles') render(); };
})();
