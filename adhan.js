/* الأذان — اختيار المؤذن + مفاتيح لكل صلاة
 التسجيلات كلها برخص حرة (CC0 / ملك عام / CC BY 3.0) والمصدر مكتوب تحت كل واحد.
 في تطبيق أندرويد: الإعدادات بتتبعت للـShell عشان يشتغل والتطبيق مقفول. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function LS(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

const MUEZZINS=[
 {id:'mulla',name:'الشيخ علي أحمد ملا',place:'الحرم المكي',group:'haramain',file:'audio/adhan/makkah-mulla.mp3',dur:69,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'khuj-dhuhr',name:'الشيخ توفيق خوج',place:'الحرم المكي — أذان الظهر',group:'haramain',file:'audio/adhan/makkah-khuj-dhuhr.mp3',dur:161,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'khuj-maghrib',name:'الشيخ توفيق خوج',place:'الحرم المكي — أذان المغرب',group:'haramain',file:'audio/adhan/makkah-khuj-maghrib.mp3',dur:165,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'bukhari',name:'الشيخ سعود بخاري',place:'المسجد النبوي — أذان الفجر',group:'haramain',file:'audio/adhan/madinah-bukhari-fajr.mp3',dur:267,fajr:true,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'husary',name:'الشيخ محمود خليل الحصري',place:'مصر',group:'egypt',file:'audio/adhan/egypt-husary.mp3',dur:131,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'ali-mahmoud',name:'الشيخ علي محمود',place:'مصر',group:'egypt',file:'audio/adhan/egypt-ali-mahmoud.mp3',dur:149,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'afasy',name:'الشيخ مشاري راشد العفاسي',place:'الكويت',group:'famous',file:'audio/adhan/famous-afasy.mp3',dur:281,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'afasy-fajr',name:'الشيخ مشاري راشد العفاسي',place:'الكويت — أذان الفجر',group:'famous',file:'audio/adhan/famous-afasy-fajr.mp3',dur:305,fajr:true,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'emadi',name:'الشيخ أحمد العمادي',place:'قطر',group:'famous',file:'audio/adhan/famous-emadi.mp3',dur:181,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'},
 {id:'yusuf-islam',name:'يوسف إسلام',place:'أذان بالإنجليزية',group:'famous',file:'audio/adhan/famous-yusuf-islam.mp3',dur:99,lic:'أرشيف الإنترنت — تسجيل موزّع مجانًا'}
];
const PRAYERS=[{id:'fajr',n:'الفجر'},{id:'dhuhr',n:'الظهر'},{id:'asr',n:'العصر'},{id:'maghrib',n:'المغرب'},{id:'isha',n:'العشاء'}];

let cfg=LS('nour_adhan_cfg',{on:false,muezzin:'mulla',prayers:{fajr:true,dhuhr:false,asr:false,maghrib:true,isha:false}});
if(!cfg.prayers) cfg.prayers={fajr:true,dhuhr:false,asr:false,maghrib:true,isha:false};
if(!MUEZZINS.some(function(m){return m.id===cfg.muezzin;})) cfg.muezzin='mulla';
let audio=null, playing=null;

const NAME2KEY={'الفجر':'fajr','الظهر':'dhuhr','العصر':'asr','المغرب':'maghrib','العشاء':'isha'};
function collectTimes(){
 const out={};
 document.querySelectorAll('#timesList .time-row').forEach(r=>{
 const nm=(r.querySelector('.t-name')||{}).textContent||'';
 const tm=(r.querySelector('.t-time')||{}).textContent||'';
 const k=NAME2KEY[nm.trim()];
 if(k&&tm.trim()) out[k]=tm.trim().replace(/[^0-9:]/g,'');
 });
 return out;
}
function saveCfg(){
 S('nour_adhan_cfg',cfg);
 try{
 if(window.Android&&window.Android.setAdhanConfig){
 const lc=(function(){try{return JSON.parse(localStorage.getItem('nour_loc'))||{};}catch(e){return {};}})();
 const ct=(function(){try{return localStorage.getItem('nour_city')||'';}catch(e){return '';}})();
 const payload={on:cfg.on,muezzin:cfg.muezzin,prayers:cfg.prayers,times:collectTimes(),
  city:ct,lat:lc.lat||0,lon:lc.lon||0};
 window.Android.setAdhanConfig(JSON.stringify(payload));
 }
 }catch(e){}
 const st=$('#adhanState');
 if(st) st.textContent = (window.Android&&window.Android.setAdhanConfig)
 ? 'الإعدادات محفوظة في التطبيق — الأذان هيشتغل حتى لو التطبيق مقفول.'
 : 'الإعدادات محفوظة. الأذان بيشتغل والتطبيق مفتوح — نسخة الأندرويد بتشغّله والتطبيق مقفول.';
}

function play(id){
 const m=MUEZZINS.filter(x=>x.id===id)[0]; if(!m) return;
 if(audio){ try{audio.pause();}catch(e){} audio=null; }
 if(playing===id){ playing=null; render(); return; }
 audio=new Audio(m.file); audio.play().then(()=>{ playing=id; render(); }).catch(()=>{ playing=null; render(); });
 audio.onended=()=>{ playing=null; render(); };
}


/* تصريح «المنبهات الدقيقة»: أندرويد 12+ محتاجه عشان الأذان يضرب في وقته بالثانية.
 من غيره الأذان بيشتغل كمان، بس ممكن يتأخر دقيقة أو دقيقتين. */
function hasBridge(){ return !!(window.Android && window.Android.requestExactAlarm); }
function exactAllowed(){ try{ return !!(window.Android && window.Android.exactAlarmAllowed && window.Android.exactAlarmAllowed()); }catch(e){ return true; } }
function exactBlock(){
 if(!hasBridge()) return '';
 if(exactAllowed()){
 return '<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(0,128,0,.06);border:1px solid rgba(0,128,0,.2)">'+
 '<b>تصريح المنبهات الدقيقة: مفعّل </b>'+
 '<div class="radio-sub" style="margin:4px 0 0;line-height:1.9">الأذان هيضرب في وقته بالظبط، والتطبيق مقفول كمان.</div></div>';
 }
 return '<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(201,162,39,.1);border:1px solid rgba(201,162,39,.45)">'+
 '<b>محتاجين تصريح «المنبهات والتذكيرات الدقيقة»</b>'+
 '<div class="radio-sub" style="margin:4px 0 8px;line-height:1.9">'+
 'عشان الأذان يضرب في وقته بالثانية — والتطبيق مقفول كمان — أندرويد من إصدار ١٢ بيطلب من المستخدم يسمح بالتصريح ده بنفسه. '+
 'لو ما سمحتش، الأذان هيشتغل برضه، بس ممكن يتأخر دقيقة أو دقيقتين عن وقت الصلاة.'+
 '</div>'+
 '<button class="btn gold" id="adhanExactBtn" style="width:auto;padding:8px 14px">اسمح بالمنبهات الدقيقة</button></div>';
}

let adhanFilter='all', adhanQuery='';
function fmtDur(sec){var m=Math.floor(sec/60),s2=Math.round(sec%60);return m+':'+String(s2).padStart(2,'0');}
function fillList(){
 var box=$('#adhanMuezzins'); if(!box) return;
 var q=adhanQuery;
 var rows=MUEZZINS.filter(function(m){
  if(adhanFilter!=='all'&&m.group!==adhanFilter) return false;
  if(!q) return true;
  return (m.name+' '+m.place).indexOf(q)>-1;
 });
 if(!rows.length){ box.innerHTML='<div class="radio-sub" style="padding:10px">مفيش نتيجة للبحث ده.</div>'; return; }
 box.innerHTML=rows.map(function(m){
  var sel=cfg.muezzin===m.id;
  return '<div class="mu-row'+(sel?' sel':'')+'">'+
   '<div class="mu-info"><div class="mu-name">'+esc(m.name)+(m.fajr?' <span class="mu-badge">فجر</span>':'')+'</div>'+
   '<div class="mu-place">'+esc(m.place)+'</div>'+
   '<div class="mu-dur" dir="ltr">'+fmtDur(m.dur)+'</div></div>'+
   '<div class="mu-actions">'+
   '<button class="mu-btn" data-play="'+m.id+'" aria-label="استماع">'+(playing===m.id?'❚❚':'▶')+'</button>'+
   '<a class="mu-btn" href="'+m.file+'" download aria-label="تحميل">⬇</a>'+
   '<button class="mu-btn'+(sel?' on':'')+'" data-pick="'+m.id+'">'+(sel?'مختار':'اختار')+'</button>'+
   '</div></div>';
 }).join('');
 box.querySelectorAll('[data-play]').forEach(function(b){b.onclick=function(){play(b.dataset.play);};});
 box.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){cfg.muezzin=b.dataset.pick;saveCfg();render();};});
}
function render(){
 let box=$('#adhanBox');
 if(!box){
 const host=$('#view-times');
 if(!host) return;
 box=document.createElement('div'); box.id='adhanBox';
 host.appendChild(box);
 }
 box.innerHTML='<div class="card">'+
 '<div class="card-title">الأذان — اختيار المؤذن</div>'+
 '<div class="prealert-row" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0">'+
 '<div><b>تشغيل الأذان</b><div class="radio-sub" style="margin:0">يشتغل في وقت كل صلاة مفعّلة تحت</div></div>'+
 '<button class="chip toggle '+(cfg.on?'on':'')+'" id="adhanMaster">'+(cfg.on?'مفعّل':'مقفول')+'</button>'+
 '</div>'+
 '<div class="adhan-filters" id="adhanFilters">'+
 '<button class="chip toggle '+(adhanFilter==='all'?'on':'')+'" data-f="all">الكل</button>'+
 '<button class="chip toggle '+(adhanFilter==='haramain'?'on':'')+'" data-f="haramain">الحرمين</button>'+
 '<button class="chip toggle '+(adhanFilter==='egypt'?'on':'')+'" data-f="egypt">مصر</button>'+
 '<button class="chip toggle '+(adhanFilter==='famous'?'on':'')+'" data-f="famous">مشاهير</button>'+
 '</div>'+
 '<div class="search-box" style="margin:10px 0"><input type="search" id="adhanSearch" placeholder="ابحث باسم المؤذن أو البلد…" autocomplete="off" value="'+esc(adhanQuery)+'"></div>'+
 '<div id="adhanMuezzins"></div>'+
 '<div class="card-title" style="margin-top:14px">الصلاة اللي هيشتغل فيها</div>'+
 '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">'+
 PRAYERS.map(p=>'<button class="chip toggle '+(cfg.prayers[p.id]?'on':'')+'" data-p="'+p.id+'">'+p.n+'</button>').join('')+
 '</div>'+
 '<div class="radio-sub" id="adhanState" style="margin-top:8px"></div>'+
 exactBlock()+
 '<div class="radio-sub" style="margin-top:10px;opacity:.8;line-height:1.9">'+
 'ملاحظة مهمة: في نسخة الأندرويد الأذان بيشتغل والتطبيق مقفول، بشرط إن النظام ما يوقفش التطبيق لتوفير البطارية. '+
 'افتح إعدادات الموبايل ← البطارية ← نور الله ← «بدون قيود / غير محسّن»، واسمح بالإشعارات، عشان الأذان ما يتأخرش.'+
 '</div>'+
 '</div>';
 const master=$('#adhanMaster'); if(master) master.onclick=()=>{ cfg.on=!cfg.on; saveCfg(); render();
 if(cfg.on && hasBridge() && !exactAllowed()){ try{ setTimeout(()=>{ try{window.Android.requestExactAlarm();}catch(e){} }, 400); }catch(e){} } };
 const exb=$('#adhanExactBtn'); if(exb) exb.onclick=()=>{ try{ window.Android.requestExactAlarm(); }catch(e){} setTimeout(()=>{ render(); }, 1200); };
 box.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>play(b.dataset.play));
 box.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{ cfg.muezzin=b.dataset.pick; saveCfg(); render(); });
 box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ cfg.prayers[b.dataset.p]=!cfg.prayers[b.dataset.p]; saveCfg(); render(); });
 box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ adhanFilter=b.dataset.f; render(); });
 const sb=$('#adhanSearch');
 if(sb){ sb.oninput=()=>{ adhanQuery=sb.value.trim(); fillList(); }; }
 fillList();
 const st=$('#adhanState');
 if(st && !st.textContent) st.textContent='الإعدادات بتتحفظ تلقائيًا.';
}

function init(){
 render();
 // نبعت المواقيت للـShell أول ما تتوفر عشان يجدول حتى لو المستخدم ما لمسش الإعدادات
 setTimeout(()=>{ try{ if(window.Android&&window.Android.setAdhanConfig) saveCfg(); }catch(e){} },1500);
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='times') init(); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
window.ADHAN={cfg:cfg,render:render};
})();
