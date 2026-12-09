/* المسابقة الإسلامية — ١٠ أسئلة في الجولة مع شرح كل إجابة */
(function(){
const $=s=>document.querySelector(s);
const PER=10;
let Q=null, pool=[], i=0, score=0, wrong=[], cat='all', answered=false;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function loadQ(){ if(Q) return Q; Q=await (await fetch('data/quiz.json')).json(); return Q; }
function shuffle(a){ a=a.slice(); for(let k=a.length-1;k>0;k--){ const j=Math.floor(Math.random()*(k+1)); const t=a[k]; a[k]=a[j]; a[j]=t; } return a; }
function cats(){ const m={}; Q.forEach(q=>{ m[q.c]=(m[q.c]||0)+1; }); return m; }
function startView(){
  const box=$('#quizBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub">جارٍ التحميل…</div>';
  loadQ().then(()=>{
    const best=+(localStorage.getItem('nour_quiz_best')||0);
    const m=cats();
    const cs=['all'].concat(Object.keys(m));
    box.innerHTML='<div class="radio-sub" style="margin-bottom:8px">اختار القسم وابدأ — ١٠ أسئلة في الجولة، وكل سؤال بشرح إجابته</div>'+
      '<div class="chips" id="quizCats">'+cs.map(c=>'<button class="chip'+(c===cat?' on':'')+'" data-cat="'+c+'">'+(c==='all'?'منوع':esc(c))+'</button>').join('')+'</div>'+
      '<button class="btn gold" id="quizStart" style="margin-top:14px;width:100%">▶ ابدأ المسابقة</button>'+
      (best?'<div class="radio-sub" style="margin-top:10px">أعلى نتيجة عندك: '+best+'/'+PER+' 🏆</div>':'');
    box.querySelectorAll('#quizCats .chip').forEach(c=>{ c.onclick=()=>{ cat=c.dataset.cat; startView(); }; });
    $('#quizStart').onclick=begin;
  }).catch(()=>{ box.innerHTML='<div class="radio-sub">تعذر تحميل الأسئلة — جرب تاني.</div>'; });
}
function begin(){
  pool=shuffle(Q.filter(q=>cat==='all'||q.c===cat)).slice(0,PER);
  i=0; score=0; wrong=[]; renderQ();
}
function renderQ(){
  const box=$('#quizBox'); const q=pool[i]; answered=false;
  box.innerHTML='<div class="radio-sub" style="margin-bottom:6px">سؤال '+(i+1)+' من '+pool.length+' — '+esc(q.c)+'</div>'+
    '<div style="font-weight:700;font-size:17px;line-height:1.7;margin:6px 0 12px">'+esc(q.q)+'</div>'+
    '<div id="quizOpts">'+q.o.map((o,k)=>'<button class="qopt" data-k="'+k+'" style="display:block;width:100%;text-align:right;margin-bottom:8px;padding:12px;border-radius:12px;border:1px solid rgba(212,175,55,.35);background:rgba(255,255,255,.04);color:inherit;font:inherit;cursor:pointer">'+esc(o)+'</button>').join('')+'</div>'+
    '<div id="quizFeed" style="margin-top:6px"></div>';
  box.querySelectorAll('.qopt').forEach(b=>{ b.onclick=()=>answer(+b.dataset.k); });
}
function answer(k){
  if(answered) return; answered=true;
  const q=pool[i]; const ok=k===q.a;
  if(ok) score++; else wrong.push(q);
  const box=$('#quizBox');
  box.querySelectorAll('.qopt').forEach(b=>{
    const kk=+b.dataset.k;
    if(kk===q.a){ b.style.borderColor='#34d399'; b.style.background='rgba(52,211,153,.16)'; }
    else if(kk===k){ b.style.borderColor='#f87171'; b.style.background='rgba(248,113,113,.16)'; }
    b.disabled=true; b.style.cursor='default';
  });
  $('#quizFeed').innerHTML='<div style="margin:10px 0;font-weight:700;color:'+(ok?'#34d399':'#f87171')+'">'+(ok?'✅ إجابة صحيحة':'❌ الإجابة الصح: '+esc(q.o[q.a]))+'</div>'+
    (q.e?'<div class="radio-sub" style="line-height:1.8">'+esc(q.e)+'</div>':'')+
    '<button class="btn gold" id="quizNext" style="margin-top:12px;width:100%">'+(i+1<pool.length?'السؤال اللي بعده →':'شوف النتيجة 🏁')+'</button>';
  $('#quizNext').onclick=()=>{ if(i+1<pool.length){ i++; renderQ(); } else finish(); };
}
function finish(){
  const best=+(localStorage.getItem('nour_quiz_best')||0);
  if(score>best) localStorage.setItem('nour_quiz_best',score);
  const box=$('#quizBox');
  box.innerHTML='<div style="text-align:center;margin:8px 0 4px;font-size:34px">'+(score>=8?'🏆':score>=5?'👏':'💪')+'</div>'+
    '<div style="text-align:center;font-weight:800;font-size:22px;margin-bottom:6px">'+score+' من '+pool.length+'</div>'+
    '<div class="radio-sub" style="text-align:center;margin-bottom:14px">'+(score===pool.length?'ما شاء الله، كلهم صح!':score>=8?'ممتاز، كمل كده':'محاولة كويسة — راجع الإجابات وارجع تاني')+'</div>'+
    (wrong.length?'<div style="font-weight:700;margin-bottom:8px">راجع الأسئلة اللي فاتتك:</div>'+wrong.map(q=>'<div style="margin-bottom:10px;padding:10px;border-radius:10px;background:rgba(255,255,255,.04)"><div style="font-weight:700">'+esc(q.q)+'</div><div style="color:#34d399;margin-top:4px">'+esc(q.o[q.a])+'</div>'+(q.e?'<div class="radio-sub" style="margin-top:4px">'+esc(q.e)+'</div>':'')+'</div>').join(''):'')+
    '<button class="btn gold" id="quizAgain" style="margin-top:10px;width:100%">🔁 جولة جديدة</button>';
  $('#quizAgain').onclick=startView;
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='quiz') startView(); };
})();
