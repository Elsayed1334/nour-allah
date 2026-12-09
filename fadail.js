/* 🌟 فضائل الأعمال */
(function(){
const $=s=>document.querySelector(s);
let F=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function render(){
  const box=$('#fadailBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  try{ if(!F) F=await (await fetch('data/fadail.json')).json(); }catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }
  box.innerHTML='<div class="radio-sub" style="margin-bottom:10px">أعمال سهلة وأجرها كبير — مع الدليل من السنة</div>'+
    F.map(x=>'<div style="padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18)">'+
      '<div style="font-weight:700;margin-bottom:4px">🌟 '+esc(x.t)+'</div>'+
      '<div class="radio-sub" style="line-height:1.9;margin-bottom:6px">'+esc(x.d)+'</div>'+
      '<div class="radio-sub" style="color:#d4af37;font-size:12px">'+esc(x.s)+'</div></div>').join('');
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='fadail') render(); };
})();
