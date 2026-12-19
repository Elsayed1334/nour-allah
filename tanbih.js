/* 🗓️ تذكيرات الأسبوع — الكهف يوم الجمعة، الاثنين والخميس، الأيام البيض
   كل تذكير مكتوب مع مصدره، بدون أي حكم غير منقول عن صاحبه. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const AR=['','يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const HIJRI_MONTHS=['محرّم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];

function hijriToday(d){
  d=d||new Date();
  try{
    const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric',timeZone:'Asia/Riyadh'});
    const p=f.formatToParts(d).reduce((a,x)=>(a[x.type]=x.value,a),{});
    return {d:+p.day,m:+p.month,y:+p.year};
  }catch(e){
    return null;
  }
}
function weekday(d){ return (d||new Date()).getDay(); } // 0=الأحد … 5=الجمعة

const REMINDERS=[
  {id:'kahf',title:'سورة الكهف',when:'كل يوم جمعة',
   text:'«من قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين». رواه الحاكم في المستدرك والبيهقي في السنن.',
   due:d=>weekday(d)===5},
  {id:'mon-thu',title:'صيام الاثنين والخميس',when:'كل اثنين وخميس',
   text:'كان النبي صلى الله عليه وسلم يتحرّى صيام الاثنين والخميس. وروى الترمذي عن أبي هريرة أن الأعمال تُعرض يوم الاثنين والخميس، وقال الترمذي: حسن غريب.',
   due:d=>{const w=weekday(d);return w===1||w===4;}},
  {id:'bid',title:'الأيام البيض (١٣ و١٤ و١٥ هجري)',when:'منتصف كل شهر هجري',
   text:'ثبت عن النبي صلى الله عليه وسلم أنه كان يصوم ثلاثة أيام من كل شهر — رواه البخاري ومسلم. والأيام البيض هي الثالث عشر والرابع عشر والخامس عشر.',
   due:d=>{const h=hijriToday(d);return h&&[13,14,15].indexOf(h.d)>=0;}}
];

function todayLine(){
  const h=hijriToday();
  if(!h) return '';
  const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][weekday()];
  return wd+' — '+h.d+' '+(HIJRI_MONTHS[h.m-1]||'')+' '+h.y+'هـ';
}

function dueToday(){
  const d=new Date();
  return REMINDERS.filter(r=>{try{return r.due(d);}catch(e){return false;}});
}

function renderCard(){
  const card=$('#tanbihCard'); if(!card) return;
  const due=dueToday();
  if(!due.length){ card.style.display='none'; return; }
  card.style.display='';
  card.innerHTML='<div class="card-title">🗓️ تذكير النهاردة</div>'+
    '<div class="radio-sub" style="margin-bottom:8px">'+esc(todayLine())+'</div>'+
    due.map(r=>'<div style="padding:10px;margin-bottom:8px;border-radius:12px;background:rgba(212,175,55,.10);border:1px solid rgba(212,175,55,.28)">'+
      '<div style="font-weight:800;margin-bottom:4px">'+esc(r.title)+'</div>'+
      '<div class="radio-sub" style="line-height:1.9">'+esc(r.text)+'</div></div>').join('');
}

function renderView(){
  const box=$('#tanbihBox'); if(!box) return;
  const due=dueToday().map(r=>r.id);
  box.innerHTML='<div class="card">'+
    '<div class="card-title">🗓️ تذكيرات الأسبوع</div>'+
    '<div class="radio-sub" style="margin-bottom:10px">'+esc(todayLine())+'</div>'+
    REMINDERS.map(r=>'<div style="padding:12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid '+(due.indexOf(r.id)>=0?'rgba(212,175,55,.55)':'rgba(255,255,255,.10)')+'">'+
      '<div style="font-weight:800;margin-bottom:2px">'+(due.indexOf(r.id)>=0?'🔔 ':'')+esc(r.title)+'</div>'+
      '<div class="radio-sub" style="margin-bottom:6px;color:#d4af37">'+esc(r.when)+'</div>'+
      '<div class="radio-sub" style="line-height:1.95">'+esc(r.text)+'</div></div>').join('')+
    '<div class="radio-sub" style="margin-top:10px;opacity:.75">التذكير يظهر جوه التطبيق أول ما تفتحه في يومه. لو عايز إشعار من المتصفح:</div>'+
    '<button class="btn ghost" id="tanbihNotif" style="width:100%;margin-top:6px">تشغيل إشعار المتصفح</button>'+
    '<div class="radio-sub" id="tanbihNotifState" style="margin-top:6px;opacity:.75"></div>'+
  '</div>';
  const b=$('#tanbihNotif');
  if(b) b.onclick=async()=>{
    const st=$('#tanbihNotifState');
    try{
      if(!('Notification' in window)){ st.textContent='المتصفح ده مش بيدعم الإشعارات.'; return; }
      const p=await Notification.requestPermission();
      st.textContent = p==='granted' ? 'تم تشغيل الإشعارات ✓' : 'الإشعارات مرفوضة من المتصفح.';
      if(p==='granted'){ try{ localStorage.setItem('nour_tanbih_notif','1'); }catch(e){} }
    }catch(e){ st.textContent='تعذر تشغيل الإشعارات.'; }
  };
  const st=$('#tanbihNotifState');
  if(st){ try{ if(localStorage.getItem('nour_tanbih_notif')==='1') st.textContent='الإشعارات مفعّلة ✓'; }catch(e){} }
}

function init(){ renderCard(); renderView(); }
const _show=window.show;
window.show=function(v){ _show(v); if(v==='tanbih') init(); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
window.TANBIH={dueToday,REMINDERS,hijriToday};
})();
