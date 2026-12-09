/* 🚰 دليل الوضوء خطوة بخطوة */
(function(){
const $=s=>document.querySelector(s);
const STEPS=[
 {e:'🤲',t:'النية وغسل الكفين',d:'انوِ الوضوء بقلبك، واغسل كفيك ثلاث مرات قبل ما تحطهم في الإناء.',k:'سنة'},
 {e:'👄',t:'المضمضة',d:'خد مية في فمك وحرّكها وارمى، ثلاث مرات.',k:'سنة'},
 {e:'👃',t:'الاستنشاق',d:'اسحب مية في مناخيرك برفق واستنثرها، ثلاث مرات. (لو صايم خد بالك متبالغش)',k:'سنة'},
 {e:'😊',t:'غسل الوجه',d:'من منبت الشعر لفروة الذقن، ومن الأذن للأذن، ثلاث مرات.',k:'فرض'},
 {e:'💪',t:'غسل اليدين للمرفقين',d:'ابدأ باليمين: من أطراف الصوابع لحد ما تشمل المرفق، ثلاث مرات، وبعدها الشمال.',k:'فرض'},
 {e:'🧢',t:'مسح الرأس',d:'امسح رأسك بيدين مبلولة من مقدمة الرأس لورا وترجع تاني، مرة واحدة.',k:'فرض'},
 {e:'👂',t:'مسح الأذنين',d:'امسح جوه الأذنين بالسبابتين وظاهرهما بالإبهامين، مرة واحدة.',k:'سنة'},
 {e:'🦶',t:'غسل الرجلين للكعبين',d:'ابدأ باليمين: من الصوابع لحد الكعبين، ثلاث مرات، وبعدها الشمال.',k:'فرض'},
 {e:'🤲',t:'الدعاء بعد الوضوء',d:'«أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله» — ولو قلت «اللهم اجعلني من التوابين واجعلني من المتطهرين» فحسن.',k:'سنة'}
];
const NAWAQID=['خروج شيء من السبيلين (بول، غائط، ريح)','النوم العميق اللي بيغيب معاه الإحساس','زوال العقل بسكر أو إغماء','لمس الفرج بالكف من غير حائل','الحيض والنفاس للمرأة'];
let done=[];
function render(){
  const box=$('#wuduBox'); if(!box) return;
  done=[]; 
  box.innerHTML='<div class="radio-sub" style="margin-bottom:10px">تابع الخطوات بالترتيب — دوس على كل خطوة لما تخلصها</div>'+
    '<div style="height:8px;border-radius:8px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:12px"><div id="wuduBar" style="height:100%;width:0%;background:#d4af37;transition:width .3s"></div></div>'+
    '<div class="radio-sub" id="wuduProg" style="margin-bottom:12px">0 من '+STEPS.length+'</div>'+
    '<div id="wuduSteps">'+STEPS.map((s,i)=>'<div class="wstep" data-i="'+i+'" style="display:flex;gap:10px;align-items:flex-start;padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.18);cursor:pointer">'+
      '<div style="font-size:22px;line-height:1">'+s.e+'</div>'+
      '<div style="flex:1"><div style="font-weight:700;margin-bottom:2px">'+(i+1)+'. '+s.t+' <span style="font-size:11px;padding:1px 6px;border-radius:8px;background:'+(s.k==='فرض'?'rgba(212,175,55,.25)':'rgba(255,255,255,.1)')+';color:#d4af37">'+s.k+'</span></div>'+
      '<div class="radio-sub" style="line-height:1.8">'+s.d+'</div></div>'+
      '<div class="wtick" style="width:22px;height:22px;border-radius:50%;border:2px solid rgba(212,175,55,.5);flex:0 0 auto"></div></div>').join('')+'</div>'+
    '<div style="margin-top:16px"><div style="font-weight:700;margin-bottom:6px">🚫 نواقض الوضوء</div>'+
      NAWAQID.map(n=>'<div class="radio-sub" style="line-height:1.9">• '+n+'</div>').join('')+'</div>'+
    '<div class="radio-sub" style="margin-top:12px;opacity:.7">الوضوء الكامل سنة وفرائضه ٤: الوجه، اليدان للمرفقين، مسح الرأس، الرجلان للكعبين.</div>';
  box.querySelectorAll('.wstep').forEach(el=>{ el.onclick=()=>toggle(el); });
}
function toggle(el){
  const i=+el.dataset.i;
  const on=done.indexOf(i)>=0;
  if(on) done=done.filter(x=>x!==i); else done.push(i);
  el.style.background=on?'rgba(255,255,255,.04)':'rgba(52,211,153,.12)';
  el.style.borderColor=on?'rgba(212,175,55,.18)':'rgba(52,211,153,.5)';
  const tick=el.querySelector('.wtick');
  tick.style.background=on?'transparent':'#34d399';
  tick.style.borderColor=on?'rgba(212,175,55,.5)':'#34d399';
  tick.textContent=on?'':'✓';
  tick.style.color='#0b1220'; tick.style.display='flex'; tick.style.alignItems='center'; tick.style.justifyContent='center'; tick.style.fontSize='13px'; tick.style.fontWeight='800';
  const pct=Math.round(done.length/STEPS.length*100);
  $('#wuduBar').style.width=pct+'%';
  $('#wuduProg').textContent=done.length+' من '+STEPS.length+(done.length===STEPS.length?' — تم الوضوء، تقبل الله 🤲':'');
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='wudu') render(); };
})();
