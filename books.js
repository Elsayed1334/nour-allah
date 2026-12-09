/* 📚 مكتبة الكتب — كتب إسلامية كلاسيكية مجانية من أرشيف الإنترنت */
(function(){
const $=s=>document.querySelector(s);
let books=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function render(){
  const box=$('#booksBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  try{
    if(!books) books=await (await fetch('data/books.json')).json();
  }catch(e){ box.innerHTML='<div class="radio-sub">تعذر تحميل المكتبة — جرب تاني.</div>'; return; }
  box.innerHTML='<div class="radio-sub" style="margin-bottom:10px">كتب كلاسيكية كاملة، تُقرأ أو تُحمَّل مجانًا من أرشيف الإنترنت</div>'+
    books.map(b=>'<div style="padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18)">'+
      '<div style="font-weight:700;margin-bottom:2px">📖 '+esc(b.t)+'</div>'+
      '<div class="radio-sub" style="margin-bottom:4px">'+esc(b.a)+'</div>'+
      '<div class="radio-sub" style="line-height:1.7;margin-bottom:8px">'+esc(b.d)+'</div>'+
      '<a class="btn gold" style="display:block;text-align:center;text-decoration:none" href="'+esc(b.u)+'" target="_blank" rel="noopener">اقرأ أو حمّل من الأرشيف</a>'+
      '</div>').join('')+
    '<div class="radio-sub" style="margin-top:10px;opacity:.7">الكتب من أرشيف الإنترنت (archive.org) ومتاحة للقراءة والتحميل مجانًا. التطبيق مش بيستضيف الكتب، بيفتح صفحتها الرسمية.</div>';
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='books') render(); };
})();
