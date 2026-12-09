/* 🧒 قصص أطفال */
(function(){
const $=s=>document.querySelector(s);
let K=null, open=-1;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function render(){
  const box=$('#kidsBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  try{ if(!K) K=await (await fetch('data/kids.json')).json(); }catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرب تاني.</div>'; return; }
  list();
  function list(){
    box.innerHTML='<div class="radio-sub" style="margin-bottom:10px">قصص من القرآن والسيرة مكتوبة بالعامية البسيطة — دوس على القصة تقرأها</div>'+
      K.map((x,i)=>'<div class="kstory" data-i="'+i+'" style="padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18);cursor:pointer">'+
        '<div style="font-weight:700">🧒 '+esc(x.t)+'</div>'+
        (open===i?'<div class="radio-sub" style="line-height:2;margin-top:8px">'+esc(x.d)+'</div>'+
          '<div style="margin-top:8px;padding:8px;border-radius:10px;background:rgba(212,175,55,.12)"><b style="color:#d4af37">الحكاية:</b> <span class="radio-sub">'+esc(x.m)+'</span></div>':'<div class="radio-sub" style="margin-top:4px;opacity:.7">دوس للقراءة</div>')+
        '</div>').join('');
    box.querySelectorAll('.kstory').forEach(el=>{ el.onclick=()=>{ const i=+el.dataset.i; open=(open===i?-1:i); list(); }; });
  }
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='kids') render(); };
})();
