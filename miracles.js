/* ✨ معجزات النبي ﷺ */
(function(){
const $=s=>document.querySelector(s);
let M=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function render(){
  const box=$('#miraclesBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  try{ if(!M) M=await (await fetch('data/miracles.json')).json(); }
  catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }
  const cats=[...new Set(M.map(x=>x.c))];
  box.innerHTML='<div class="chips" id="mirCats" style="margin-bottom:10px"><button class="chip on" data-c="all">الكل</button>'+
      cats.map(c=>'<button class="chip" data-c="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</div>'+
    '<div id="mirList"></div>';
  function list(c){
    const items=c==='all'?M:M.filter(x=>x.c===c);
    $('#mirList').innerHTML=items.map(x=>'<div style="padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18)">'+
      '<div style="font-weight:700;margin-bottom:2px">✨ '+esc(x.t)+'</div>'+
      '<div class="radio-sub" style="color:#d4af37;margin-bottom:4px;font-size:12px">'+esc(x.c)+'</div>'+
      '<div class="radio-sub" style="line-height:1.9">'+esc(x.d)+'</div></div>').join('');
  }
  box.querySelectorAll('#mirCats .chip').forEach(ch=>{ ch.onclick=()=>{ box.querySelectorAll('#mirCats .chip').forEach(x=>x.classList.toggle('on',x===ch)); list(ch.dataset.c); }; });
  list('all');
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='miracles') render(); };
})();
