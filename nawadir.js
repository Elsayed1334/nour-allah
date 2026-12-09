/* 🎙️ نوادر القرآن — تلاوات نادرة لمشايخ كبار */
(function(){
const $=s=>document.querySelector(s);
let G=null, gi=0, audio=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function render(){
  const box=$('#nawList'); if(!box) return;
  if(!G){
    box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
    try{ const j=await (await fetch('data/nawadir.json?v=1')).json(); G=j.groups||[]; }
    catch(e){ box.innerHTML='<div class="radio-sub">تعذر التحميل — جرّب تاني.</div>'; return; }
  }
  if(!G.length){ box.innerHTML='<div class="radio-sub">لا توجد تلاوات حاليًا.</div>'; return; }
  const chips=$('#nawChips');
  chips.innerHTML=G.map((g,i)=>'<button class="chip'+(i===gi?' on':'')+'" data-i="'+i+'">'+esc(g.name.replace('الشيخ ',''))+' ('+g.clips.length+')</button>').join('');
  chips.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ gi=+b.dataset.i; stop(); render(); });
  const g=G[gi];
  box.innerHTML=g.clips.map((c,i)=>'<div class="ah-item" role="button" tabindex="0" data-i="'+i+'"><span class="ah-badge">▶</span><span class="ah-snippet">'+esc(c.t)+(c.d?'<span class="radio-sub" style="opacity:.65"> · '+esc(c.d)+'</span>':'')+'</span></div>').join('');
  box.querySelectorAll('.ah-item').forEach(el=>{
    el.onclick=()=>play(+el.dataset.i);
    el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); play(+el.dataset.i); } };
  });
}
function play(i){
  const g=G&&G[gi]; if(!g||!g.clips[i]) return;
  stop();
  const c=g.clips[i];
  audio=new Audio('https://archive.org/download/'+c.i+'/'+encodeURIComponent(c.f));
  audio.onerror=()=>{ const n=$('#nawNow'); if(n) n.innerHTML='⚠ تعذر التشغيل دلوقتي — <a href="https://archive.org/details/'+c.i+'" target="_blank" rel="noopener" style="color:#d4af37">افتح التلاوة على archive.org</a>'; };
  audio.onended=()=>{ if(i<g.clips.length-1) play(i+1); else stop(); };
  audio.play().catch(()=>{});
  const p=$('#nawPlayer'); if(p) p.style.display='flex';
  const n=$('#nawNow'); if(n) n.textContent=g.name+' — '+c.t;
  document.querySelectorAll('#nawList .ah-badge').forEach(b=>b.textContent='▶');
  const el=document.querySelector('#nawList .ah-item[data-i="'+i+'"] .ah-badge'); if(el) el.textContent='🔊';
}
function stop(){
  if(audio){ audio.pause(); audio=null; }
  const p=$('#nawPlayer'); if(p) p.style.display='none';
  document.querySelectorAll('#nawList .ah-badge').forEach(b=>b.textContent='▶');
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='nawadir') render(); };
const st=$('#nawStop'); if(st) st.onclick=stop;
})();
