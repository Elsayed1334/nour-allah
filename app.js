/* احتياطي: لو fetch مش متاح (التطبيق بيفتح من file://) نقرأ الملفات بـ XHR */
(function(){
 if(!window.fetch) return;
 var _fetch=window.fetch.bind(window);
 var isFile=(location.protocol==='file:');
 window.fetch=function(input,init){
 return _fetch(input,init).catch(function(err){
 return new Promise(function(res,rej){
 try{
 var url=(typeof input==='string')?input:((input&&input.url)||'');
 if(!url){ rej(err); return; }
 if(isFile) url=url.split('?')[0];
 var x=new XMLHttpRequest();
 /* احتياطي تاني: لو الملف مش موجود جوه الـAPK (نسخة مخففة) نجيبه من الموقع */
 function remote(){
   if(!isFile||!/^data\//.test(url)){ rej(err); return; }
   try{
     var r=new XMLHttpRequest();
     r.open('GET','https://nour.itqan-ifrs.com/'+url,true);
     r.onload=function(){
       if(r.status===200){ res(new Response(r.responseText,{status:200,headers:{'Content-Type':'application/json; charset=utf-8'}})); }
       else { rej(err); }
     };
     r.onerror=function(){ rej(err); };
     r.send();
   }catch(e2){ rej(err); }
 }
 x.open('GET',url,true);
 x.onload=function(){
 if(x.status===200||x.status===0){ res(new Response(x.responseText,{status:200,headers:{'Content-Type':'application/json; charset=utf-8'}})); }
 else { remote(); }
 };
 x.onerror=function(){ remote(); };
 x.send();
 }catch(e){ rej(err); }
 });
 });
 };
})();
/* نور الله — v1.7.0 */
'use strict';
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const LS=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||'null'):localStorage.setItem(k,JSON.stringify(v));


/* ---------- حجم خط القراءة ---------- */
const READ_VIEWS=['qisas','sahaba','azkar','reader','seerah','ahadith','manasik','fadail','books','hadithlib'];
function rsGet(){const v=parseFloat(localStorage.getItem('nour-rs')||'1.08');return isFinite(v)?v:1.08;}
function rsSet(v){
 v=Math.max(0.9,Math.min(1.7,Math.round(v*100)/100));
 localStorage.setItem('nour-rs',String(v));
 document.documentElement.style.setProperty('--rs',String(v));
 const lbl=document.getElementById('fontVal');
 if(lbl)lbl.textContent=String(Math.round(v*100)).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];})+'٪';
}
function rsApply(){rsSet(rsGet());}
function rsShow(on){const c=document.getElementById('fontCtl');if(c)c.hidden=!on;document.body.classList.toggle('has-fc',!!on);}

/* ---------- تنقل ---------- */
let currentView='home';
function show(v){
 currentView=v;
 $$('.view').forEach(e=>e.classList.remove('active'));
 $('#view-'+v).classList.add('active');
 document.body.classList.toggle('home-active',v==='home');
 $$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
 if(v==='salat')renderSalat();
 if(v==='qisas')renderQisas();
 if(v==='tahfeez')renderTahfeez();
 if(v==='qibla')renderQibla();
 if(v==='adhan')renderAdhan();
 if(v==='sahaba'&&window.renderSahaba)renderSahaba();
 if(typeof rsShow==='function')rsShow(READ_VIEWS.indexOf(v)>=0);
 window.scrollTo(0,0);
}
$$('.nav-btn').forEach(b=>b.onclick=()=>show(b.dataset.view));
/* أزرار حجم الخط — بعد ما الصفحة تحمّل كاملة (الزرار متأخر في الـHTML) */
function rsWire(){
 const mi=document.getElementById('fontMinus'), pl=document.getElementById('fontPlus');
 if(mi&&!mi.onclick)mi.onclick=()=>rsSet(rsGet()-0.08);
 if(pl&&!pl.onclick)pl.onclick=()=>rsSet(rsGet()+0.08);
 rsApply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',rsWire);
else rsWire();
window.addEventListener('load',rsWire);

/* ---------- أدوات ---------- */
const AR_D='٠١٢٣٤٥٦٧٨٩';
const arNum=n=>String(n).replace(/\d/g,d=>AR_D[d]);
const AR_GREG={January:'يناير',February:'فبراير',March:'مارس',April:'أبريل',May:'مايو',June:'يونيو',July:'يوليو',August:'أغسطس',September:'سبتمبر',October:'أكتوبر',November:'نوفمبر',December:'ديسمبر'};
const gregStr=g=>g?arNum(g.day)+' '+(AR_GREG[g.month.en]||g.month.en)+' '+arNum(g.year)+' م':'';
const norm=s=>s.replace(/[ً-ْٰـۖ-ۭ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const cleanName=n=>n.replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'').replace(/ٱ/g,'ا').replace(/^سورة\s*/,'');
const ayahWord=c=>(c>=3&&c<=10)?'آيات':'آية';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

let surahIndex=null;
async function getIndex(){
 if(!surahIndex) surahIndex=await (await fetch('data/index.json')).json();
 return surahIndex;
}
const surahCache={};
async function getSurah(n){
 if(!surahCache[n]) surahCache[n]=await (await fetch('data/surah/'+n+'.json')).json();
 return surahCache[n];
}

/* ---------- الرئيسية: التاريخ وآية اليوم ---------- */
function todayLine(){
 const d=new Date();
const AR_WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const AR_MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function arNum(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
/* تاريخ ميلادي ثابت — لا يعتمد على Intl حتى لا يتحول لهجري في سفاري */
function gregLine(d){return AR_WD[d.getDay()]+'، '+arNum(d.getDate())+' '+AR_MO[d.getMonth()]+' '+arNum(d.getFullYear());}
function gregShort(d){return arNum(d.getDate())+' '+AR_MO[d.getMonth()]+' '+arNum(d.getFullYear());}
 let hj='';
 try{ hj=d.toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); }catch(e){ hj=''; }
 $('#todayLine').textContent=hj?hj:gregLine(d).replace(/^[^،]*،\s*/,'');
 const g=$('#todayGreg');
 const hd1=document.getElementById('hDate1'),hd2=document.getElementById('hDate2');
 if(hd1)hd1.textContent=(hj||gregLine(d));
 if(hd2)hd2.textContent=gregShort(d);
 if(g) g.textContent=gregLine(d);
}
/* ساعة الهيدر: تتحدث كل ثانية */
function hdrClockTick(){
 const el=$('#hdrClock'); if(!el) return;
 const d=new Date(),p=n=>String(n).padStart(2,'0');
 el.textContent=p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds());
}
/* سطر المدينة في الهيدر (بإذن المستخدم فقط) */
async function hdrCityLine(){
 const el=$('#hdrCity'); if(!el) return;
 let loc=LS('nour_loc');
 if(!loc&&navigator.geolocation){
 try{
 const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{timeout:8000}));
 loc={lat:+pos.coords.latitude.toFixed(3),lon:+pos.coords.longitude.toFixed(3),label:'حسب موقعك الحالي'};
 LS('nour_loc',loc);
 }catch(e){ loc=null; }
 }
 if(!loc){ el.textContent=' حائل'; return; } /* الافتراضي زي المواقيت */
 let name=(loc.label&&loc.label.indexOf('افتراضي')<0&&loc.label.indexOf('موقعك')<0)?loc.label:'';
 if(!name){
 try{
 const cs=await (await fetch('data/cities.json')).json();
 let best=null,bd=1e9;
 for(const c of cs){ const d=Math.pow(c.lat-loc.lat,2)+Math.pow(c.lon-loc.lon,2); if(d<bd){bd=d;best=c;} }
 name=best?best.n:'';
 }catch(e){}
 }
 el.textContent=' '+(name||'حائل');
}
/* سطر ذكر متغير كل ١٠ ثوانٍ */
const HDR_ADHKAR=['سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر','لا حول ولا قوة إلا بالله','أستغفر الله'];
function hdrDhikrStart(){
 const el=$('#hdrDhikr'); if(!el) return;
 el.textContent=HDR_ADHKAR[0];
 let i=0;
 setInterval(()=>{
 i=(i+1)%HDR_ADHKAR.length;
 el.classList.add('fade');
 setTimeout(()=>{ el.textContent=HDR_ADHKAR[i]; el.classList.remove('fade'); },420);
 },10000);
}
function hdrClockStart(){
 hdrClockTick();
 const now=new Date();
 const msToNext=1000-now.getMilliseconds();
 setTimeout(()=>{hdrClockTick();setInterval(hdrClockTick,1000);},msToNext);
}
async function ayahOfDay(){
 const idx=await getIndex();
 const dayNum=Math.floor(Date.now()/86400000);
 const pick=dayNum%6236;
 let acc=0,sura=null,ayah=null;
 for(const s of idx){
 if(pick<acc+s.c){sura=await getSurah(s.n);ayah=sura.ayahs[pick-acc];break;}
 acc+=s.c;
 }
 if(!ayah)return;
 $('#dayAyahText').textContent=ayah.text;
 $('#dayAyahRef').textContent='سورة '+cleanName(sura.name)+' — الآية '+arNum(ayah.n);
 $('#dayAyahOpen').onclick=()=>openSurah(sura.n,ayah.n);
}

/* متابعة القراءة */
function showContinue(){
 const bm=LS('nour_bookmark');
 if(!bm)return;
 getIndex().then(idx=>{
 const s=idx.find(x=>x.n===bm.s);if(!s)return;
 $('#continueCard').style.display='';
 $('#continueLine').textContent='توقفت عند سورة '+cleanName(s.name)+'، الآية '+arNum(bm.a);
 $('#continueBtn').onclick=()=>openSurah(bm.s,bm.a);
 });
}

/* ---------- قائمة السور ---------- */
async function buildSurahList(){
 const idx=await getIndex();
 $('#surahList').innerHTML=idx.map(s=>
 '<div class="surah-item" data-n="'+s.n+'">'+
 '<div class="surah-num">'+arNum(s.n)+'</div>'+
 '<div class="surah-name">'+cleanName(s.name)+'</div>'+
 '<div class="surah-meta">'+s.rev+' · '+arNum(s.c)+' '+ayahWord(s.c)+'</div>'+
 '</div>').join('');
 $$('#surahList .surah-item').forEach(el=>el.onclick=()=>openSurah(+el.dataset.n,1));
}

/* ---------- قارئ السورة ---------- */
let readerState={n:1,showTafsir:false};
async function openSurah(n,scrollTo){
 show('quran');
 $$('.view').forEach(e=>e.classList.remove('active'));
 $('#view-reader').classList.add('active');
 window.scrollTo(0,0);
 readerState.n=n;
 $('#readerBody').innerHTML='<div class="reader-loading">جارٍ تحميل السورة…</div>';
 const s=await getSurah(n);
 $('#readerTitle').textContent=cleanName(s.name);
 $('#readerInfo').textContent=(s.rev==='Meccan'?'مكية':'مدنية')+' — '+arNum(s.ayahs.length)+' '+ayahWord(s.ayahs.length);
 renderReader(s,scrollTo);
}
function renderReader(s,scrollTo){
 const bism=(s.n!==1&&s.n!==9)?'<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>':'';
 $('#readerBody').innerHTML=bism+s.ayahs.map(a=>
 '<div class="ayah-block" id="ay'+a.n+'">'+
 '<div class="ayah-line">'+a.text+' <span class="ayah-num">'+arNum(a.n)+'</span></div>'+
 '<button class="tafsir-btn" data-a="'+a.n+'">التفسير الميسر</button>'+
 '<div class="tafsir-box" id="tf'+a.n+'"><span class="tf-label">التفسير الميسر: </span>'+esc(a.tafsir)+'</div>'+
 '</div>').join('');
 $$('#readerBody .tafsir-btn').forEach(b=>b.onclick=()=>{
 $('#tf'+b.dataset.a).classList.toggle('open');
 });
 /* ضغطة على الآية نفسها تفتح تفسيرها في مكانه */
 $$('#readerBody .ayah-line').forEach(l=>{
 l.style.cursor='pointer';
 l.onclick=()=>{
 const blk=l.closest('.ayah-block'); if(!blk) return;
 const box=blk.querySelector('.tafsir-box'); if(box) box.classList.toggle('open');
 };
 });
 applyTafsirAll();
 // حفظ موضع القراءة عند التمرير
 const blocks=$$('#readerBody .ayah-block');
 const obs=new IntersectionObserver(es=>{
 es.forEach(e=>{if(e.isIntersecting){
 const a=+e.target.id.slice(2);
 LS('nour_bookmark',{s:readerState.n,a});
 }});
 },{rootMargin:'-40% 0px -50% 0px'});
 blocks.forEach(b=>obs.observe(b));
 if(scrollTo&&scrollTo>1){
 setTimeout(()=>{const el=$('#ay'+scrollTo);if(el)el.scrollIntoView({block:'center'});},80);
 }
}
function applyTafsirAll(){
 $$('#readerBody .tafsir-box').forEach(t=>t.classList.toggle('open',readerState.showTafsir));
 const _tt=$('#tafsirToggle');const _on=readerState.showTafsir;
 _tt.classList.toggle('on',_on);
 _tt.style.background=_on?'linear-gradient(180deg,#e3c766,#c9a227)':'';
 _tt.style.color=_on?'#06231a':'';
 $('#tafsirToggle').textContent=readerState.showTafsir?'إخفاء التفسير':'التفسير';
}
$('#tafsirToggle').onclick=()=>{
 readerState.showTafsir=!readerState.showTafsir;applyTafsirAll();
 const b=$('#tafsirToggle'),on=readerState.showTafsir;
 b.classList.toggle('on',on);
 b.style.background=on?'linear-gradient(180deg,#e3c766,#c9a227)':'';
 b.style.color=on?'#06231a':'';
 b.style.fontWeight=on?'700':'';
 b.style.borderColor=on?'#f2de9a':'';
};
$('#readerBack').onclick=()=>{
 $$('.view').forEach(e=>e.classList.remove('active'));
 $('#view-quran').classList.add('active');
};

/* ---------- البحث ---------- */
let searchData=null,searchTimer=null;
$('#quranSearch').addEventListener('input',e=>{
 clearTimeout(searchTimer);
 const q=norm(e.target.value.trim());
 if(q.length<3){$('#searchResults').style.display='none';$('#surahList').style.display='';return;}
 searchTimer=setTimeout(async()=>{
 if(!searchData)searchData=await (await fetch('data/search.json')).json();
 const hits=[];
 for(const r of searchData){
 if(r.n.includes(q)){hits.push(r);if(hits.length>=60)break;}
 }
 const idx=await getIndex();
 const box=$('#searchResults');
 if(!hits.length){box.innerHTML='<div class="sr-more">لا نتائج — جرّب كلمة أخرى</div>';}
 else{
 box.innerHTML=hits.slice(0,30).map(r=>{
 const s=idx.find(x=>x.n===r.s);
 return '<div class="sr-item" data-s="'+r.s+'" data-a="'+r.a+'">'+
 '<div class="sr-text">'+r.t+'</div>'+
 '<div class="sr-ref">سورة '+cleanName(s.name)+' — الآية '+arNum(r.a)+'</div></div>';
 }).join('')+(hits.length>30?'<div class="sr-more">أول ٣٠ نتيجة من '+arNum(hits.length)+'+</div>':'');
 $$('#searchResults .sr-item').forEach(el=>el.onclick=()=>{
 $('#quranSearch').value='';box.style.display='none';$('#surahList').style.display='';
 openSurah(+el.dataset.s,+el.dataset.a);
 });
 }
 box.style.display='';$('#surahList').style.display='none';
 },350);
});

/* ---------- مواقيت الصلاة ---------- */
const PRAYERS=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const DEFAULT_LOC={lat:27.5219,lon:41.6907,label:'حائل (افتراضي)'};
let timings=null,locLabel='';
/* ---- الرئيسية الجديدة ---- */
const HERO_ICONS={
 Fajr:'<svg viewBox="0 0 24 24"><path d="M2 19h20" stroke-width="2" stroke-linecap="round"/><path d="M7.2 19a4.8 4.8 0 019.6 0z"/><path d="M12 8.4v2.2M5.6 11l1.6 1.6M18.4 11l-1.6 1.6M2.6 15.6h2M19.4 15.6h2" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>',
 Dhuhr:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke-width="1.8" stroke-linecap="round"/></svg>',
 Asr:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke-width="1.8" stroke-linecap="round"/></svg>',
 Maghrib:'<svg viewBox="0 0 24 24"><path d="M12 5c2.6 0 4.4 2 4.4 4.4H7.6C7.6 7 9.4 5 12 5z"/><rect x="6.6" y="10.4" width="10.8" height="8.6" rx="1.2"/><path d="M4.4 19V11M19.6 19V11" stroke-width="1.6" stroke-linecap="round"/></svg>',
 Isha:'<svg viewBox="0 0 24 24"><path d="M20.6 13.4A8.7 8.7 0 1110.6 3.4a6.9 6.9 0 0010 10z"/><path d="M19.2 4.6l.85 2 2 .85-2 .85-.85 2-.85-2-2-.85 2-.85z"/></svg>'};
function heroCity(){
 var saved=LS('nour_city');
 if(locLabel&&locLabel.indexOf('حسب موقعك')!==0){
  var n=locLabel.replace(/\s*\(افتراضي\)/,'').split(' ')[0];
  if(n) return n;
 }
 if(saved) return saved;
 return 'حائل';
}
function heroTiles(np){
 const el=document.getElementById('hTiles'); if(!el||!timings) return;
 const list=[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
 el.innerHTML=list.map(function(p){
  return '<div class="nh-tl'+(p[0]===np.k?' on':'')+'"><span class="nh-ti">'+HERO_ICONS[p[0]]+'</span><b>'+p[1]+'</b><i>'+timings[p[0]]+'</i></div>';
 }).join('');
}
function heroQibla(){
 const l=LS('nour_loc')||DEFAULT_LOC;
 const r=x=>x*Math.PI/180,d=x=>x*180/Math.PI;
 const dLon=r(39.8262-l.lon),y=Math.sin(dLon)*Math.cos(r(21.4225));
 const x=Math.cos(r(l.lat))*Math.sin(r(21.4225))-Math.sin(r(l.lat))*Math.cos(r(21.4225))*Math.cos(dLon);
 const b=Math.round((d(Math.atan2(y,x))+360)%360);
 const el=document.getElementById('hQibla'); if(el) el.textContent=b+'\u00b0';
 const nd=document.getElementById('hNeedle'); if(nd) nd.style.transform='rotate('+b+'deg)';
}
function heroFit(){
 const h=document.getElementById('nhHero'),w=document.getElementById('nhWrap');
 if(!h||!w) return;
 const pw=w.clientWidth||window.innerWidth, s=Math.min(pw/390,1.6);
 const nv=document.getElementById('bottomnav'), sd=document.querySelector('.zsadaqa');
 const nh=nv?nv.getBoundingClientRect().height:56, sh=sd?sd.getBoundingClientRect().height:0;
 const ub=document.getElementById('nourUpd'), uh=ub?(ub.getBoundingClientRect().height+24):0;
 const avail=Math.max(490,(window.innerHeight||720)-nh-sh-18-uh);
 const H=Math.round(avail/s);
 h.style.height=H+'px';
 const bg=h.querySelector('.nh-bg'); if(bg) bg.style.height=Math.round(H*1.29)+'px';
 h.style.position='absolute'; h.style.top='0'; h.style.left='50%'; h.style.margin='0 0 0 -195px';
 h.style.transformOrigin='top center';
 h.style.transform='scale('+s+')';
 w.style.height=(H*s)+'px';
}
window.addEventListener('resize',heroFit);
async function loadTimes(forceGeo){
 const _hs=document.getElementById('hState');
 if(_hs)_hs.textContent=forceGeo?'جارٍ تحديد موقعك…':'';
 let loc=LS('nour_loc')||DEFAULT_LOC;
 if(forceGeo&&navigator.geolocation){
 $('#timesLoc').textContent='جارٍ تحديد الموقع…';
 try{
 const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{timeout:8000}));
 loc={lat:+pos.coords.latitude.toFixed(3),lon:+pos.coords.longitude.toFixed(3),label:'حسب موقعك الحالي'};
 LS('nour_loc',loc);
 }catch(e){ if(_hs)_hs.textContent='تعذّر تحديد الموقع — أوقات حائل';}
 }
 locLabel=loc.label;
 const today=new Date();
 const ds=String(today.getDate()).padStart(2,'0')+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+today.getFullYear();
 const cacheKey='nour_times_'+ds+'_'+loc.lat+'_'+loc.lon;
 let data=LS(cacheKey);
 if(!data){
 try{
 const r=await fetch('https://api.aladhan.com/v1/timings/'+ds+'?latitude='+loc.lat+'&longitude='+loc.lon+'&method=4');
 data=(await r.json()).data;
 LS(cacheKey,data);
 }catch(e){
 $('#timesLoc').textContent=locLabel;
 $('#timesHijri').textContent='';
 $('#timesList').innerHTML='<div class="sr-more">تعذر جلب المواقيت — تحقق من الاتصال</div>';
 return;
 }
 }
 timings=data.timings;
 if(_hs)_hs.textContent='';
 $('#timesLoc').textContent=locLabel+' — طريقة أم القرى';
 const h=data.date.hijri;
 $('#timesHijri').textContent=h.weekday.ar+'، '+arNum(h.day)+' '+h.month.ar+' '+arNum(h.year)+' هـ — '+gregStr(data.date.gregorian);
 renderTimes();
}
function toDate(t){
 const [h,m]=t.split(':').map(Number);
 const d=new Date();d.setHours(h,m,0,0);return d;
}
function nextPrayer(){
 const now=new Date();
 for(const [k,nm] of PRAYERS){
 if(k==='Sunrise')continue;
 const d=toDate(timings[k]);
 if(d>now)return{k,nm,at:d};
 }
 const d=toDate(timings.Fajr);d.setDate(d.getDate()+1);
 return{k:'Fajr',nm:'الفجر',at:d};
}
function renderTimes(){
 if(!timings)return;
 const np=nextPrayer();
 $('#timesList').innerHTML=PRAYERS.map(([k,nm])=>
 '<div class="time-row'+(k===np.k?' next':'')+'">'+
 '<span class="t-name">'+nm+'</span>'+
 '<span class="t-time">'+timings[k]+'</span>'+
 '</div>').join('');
 renderNext(np);
 heroTiles(np); heroQibla(); heroFit();
}
function renderNext(np){
 np=np||nextPrayer();
 $('#npName').textContent=np.nm;
 $('#hName').textContent=np.nm;
 const _ha=document.getElementById('hAdhan');
 if(_ha)_ha.textContent='الأذان '+timings[np.k]+' — بتوقيت '+heroCity();
 $('#npSub').textContent='الساعة '+np.at.toLocaleTimeString('ar-SA',{hour:'numeric',minute:'2-digit'})+(locLabel?' — '+locLabel:'');
 tick(np);
}
let tickTimer=null;
function tick(np){
 clearInterval(tickTimer);
 const upd=()=>{
 let diff=np.at-new Date();
 if(diff<0){renderTimes();return;}
 const h=Math.floor(diff/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 $('#npCount').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
 const _hc=document.getElementById('hCount'); if(_hc)_hc.textContent=$('#npCount').textContent;
 };
 upd();tickTimer=setInterval(upd,1000);
}
$('#locBtn').onclick=()=>loadTimes(true);
$('#nextPrayerCard').onclick=()=>show('times');

/* ---------- الصلوات الخمس ---------- */
let salatData=null;
async function renderSalat(){
 try{
 if(!salatData) salatData=await (await fetch('data/salat.json')).json();
 if(!timings) await loadTimes();
 const h=LS('nour_times_'+String(new Date().getDate()).padStart(2,'0')+'-'+String(new Date().getMonth()+1).padStart(2,'0')+'-'+new Date().getFullYear()+'_'+(LS('nour_loc')||DEFAULT_LOC).lat+'_'+(LS('nour_loc')||DEFAULT_LOC).lon);
 if(h&&h.date&&h.date.hijri) $('#salatHijri').textContent=h.date.hijri.weekday.ar+'، '+arNum(h.date.hijri.day)+' '+h.date.hijri.month.ar+' '+arNum(h.date.hijri.year)+' هـ — '+gregStr(h.date.gregorian);
 $('#salatList').innerHTML=salatData.map(p=>{
 const t=timings?timings[p.key]:'—';
 let sn=[];
 if(p.sunnahBefore) sn.push(arNum(p.sunnahBefore)+' قبلها');
 if(p.sunnahAfter) sn.push(arNum(p.sunnahAfter)+' بعدها');
 return '<div class="salat-card">'+
 '<div class="salat-head"><span class="salat-name">'+p.name+'</span><span class="salat-time">'+t+'</span></div>'+
 '<div class="salat-rk">الفرض: '+arNum(p.fard)+' ركعات'+(sn.length?' — السنة: '+sn.join(' و'):'')+'</div>'+
 '<div class="salat-note">'+esc(p.note)+'</div></div>';
 }).join('');
 }catch(e){
 $('#salatList').innerHTML='<div class="sr-more">تعذر التحميل — تحقق من الاتصال</div>';
 }
}

/* ---------- قصص الأنبياء ---------- */
let qisasData=null;
async function renderQisas(){
 try{
 if(!qisasData) qisasData=await (await fetch('data/qisas.json')).json();
 $('#qisasList').innerHTML=qisasData.map((q,i)=>
 '<div class="azkar-cat" data-i="'+i+'">'+
 '<span class="ic"></span>'+
 '<span class="nm">'+esc(q.name)+'<div class="qisas-sub">'+esc(q.title)+'</div></span>'+
 '</div>').join('');
 $$('#qisasList .azkar-cat').forEach(el=>el.onclick=()=>openQisas(+el.dataset.i));
 }catch(e){
 $('#qisasList').innerHTML='<div class="sr-more">تعذر التحميل</div>';
 }
}
function openQisas(i){
 const q=qisasData[i];
 $('#qisasName').textContent=q.name;
 $('#qisasTitle').textContent=q.title;
 $('#qisasText').textContent=q.story;
 $('#qisasListWrap').style.display='none';
 $('#qisasStory').style.display='';
 window.scrollTo(0,0);
}
$('#qisasBack').onclick=()=>{
 $('#qisasStory').style.display='none';
 $('#qisasListWrap').style.display='';
};
$('#goSalat').onclick=()=>show('salat');
$('#goQisas').onclick=()=>show('qisas');

/* ---------- الأذكار ---------- */
const AZKAR_FILES=[
 {f:'1_athkar.json',type:'cats'},
 {f:'3_sunnah_ad3yah.json',type:'flat',name:'أدعية نبوية',ic:''},
 {f:'2_quraan_ad3yah.json',type:'flat',name:'أدعية قرآنية',ic:''},
 {f:'4_ruqiya.json',type:'flat',name:'الرقية الشرعية',ic:''},
 {f:'6_allah_names.json',type:'names',name:'أسماء الله الحسنى',ic:''}
];
const AZKAR_ICONS={'أذكار الصباح':'','أذكار المساء':''};
async function buildAzkar(){
 const box=$('#azkarCats');
 box.innerHTML='<div class="azkar-loading">جارٍ التحميل…</div>';
 const cats=[];
 for(const def of AZKAR_FILES){
 const data=await (await fetch('data/azkar/'+def.f)).json();
 if(def.type==='cats'){
 for(const k of Object.keys(data)) cats.push({name:k,ic:AZKAR_ICONS[k]||'',items:data[k],kind:'count'});
 }else if(def.type==='flat'){
 cats.push({name:def.name,ic:def.ic,items:data.map(x=>({text:x.text,counter:1,info:x.info||''})),kind:'count'});
 }else{
 cats.push({name:def.name,ic:def.ic,items:data,kind:'names'});
 }
 }
 box.innerHTML=cats.map((c,i)=>{
 const n=Array.isArray(c.items)?c.items.length:0;
 return '<div class="azkar-cat" data-i="'+i+'">'+
 '<span class="ic">'+c.ic+'</span>'+
 '<span class="nm">'+c.name+'</span>'+
 '<span class="ct">'+arNum(n)+(c.kind==='names'?' اسمًا':'')+'</span></div>';
 }).join('');
 $$('#azkarCats .azkar-cat').forEach(el=>el.onclick=()=>openAzkarCat(cats[+el.dataset.i]));
}
function openAzkarCat(cat){
 $('#azkarCats').style.display='none';
 $('#azkarItems').style.display='';
 $('#azkarTitle').textContent=cat.name;
 const list=$('#azkarList');
 if(cat.kind==='names'){
 list.innerHTML=cat.items.map((x,i)=>{
 const nm=x.name||x.text||'';
 return '<div class="dhikr-card"><div class="dhikr-text" style="text-align:center;font-size:24px;color:var(--gold2)">'+esc(nm)+'</div>'+
 (x.text&&x.name?'<div class="dhikr-info">'+esc(x.text)+'</div>':'')+'</div>';
 }).join('');
 window.scrollTo(0,0);return;
 }
 list.innerHTML=cat.items.map((x,i)=>{
 const c=+x.counter||1;
 return '<div class="dhikr-card" data-i="'+i+'">'+
 '<div class="dhikr-text">'+esc(x.text)+'</div>'+
 (x.info?'<div class="dhikr-info">'+esc(x.info)+'</div>':'')+
 '<div class="dhikr-foot">'+
 '<button class="dhikr-count" data-i="'+i+'" data-left="'+c+'">'+arNum(c)+'</button>'+
 '<div class="dhikr-prog"><i style="width:0%"></i></div>'+
 '</div></div>';
 }).join('');
 $$('#azkarList .dhikr-count').forEach(btn=>{
 btn.dataset.full=btn.dataset.left;
 btn.onclick=()=>{
 let left=+btn.dataset.left;
 if(left<=0)return;
 left--;btn.dataset.left=left;
 btn.textContent=left>0?arNum(left):'تم ';
 const full=+btn.dataset.full||1;
 btn.closest('.dhikr-card').querySelector('.dhikr-prog i').style.width=Math.min(100,100*(1-left/full))+'%';
 if(left===0)btn.classList.add('done');
 if(navigator.vibrate)navigator.vibrate(15);
 };
 });
 window.scrollTo(0,0);
}
$('#azkarBack').onclick=()=>{
 $('#azkarItems').style.display='none';
 $('#azkarCats').style.display='';
};

/* ---------- المنصات ---------- */
async function buildPlatforms(){
 const list=await (await fetch('data/platforms.json')).json();
 const ICONS={facebook:'',tiktok:'',youtube:'▶',snapchat:''};
 $('#platList').innerHTML=list.length?list.map(p=>
 '<a class="plat-item" href="'+p.url+'" target="_blank" rel="noopener">'+
 '<span class="ic">'+(ICONS[p.id]||'')+'</span>'+
 '<span class="nm">'+p.name+'</span>'+
 '<span class="hd">'+esc(p.handle)+'</span></a>').join('')
 :'<div class="plat-empty">ستُضاف الروابط قريبًا</div>';
}

/* ---------- بدء ---------- */
todayLine();
try{hdrClockStart();}catch(e){}
try{hdrDhikrStart();hdrCityLine();}catch(e){}
buildSurahList();
buildAzkar();
buildPlatforms();
ayahOfDay();
showContinue();
loadTimes(false);

/* ---------- القبلة ---------- */
const KAABA={lat:21.422477,lon:39.825183};
let qiblaBearing=null,qiblaListening=false;
function qiblaCalc(lat1,lon1){
 const la1=lat1*Math.PI/180,la2=KAABA.lat*Math.PI/180,dL=(KAABA.lon-lon1)*Math.PI/180;
 const y=Math.sin(dL),x=Math.cos(la1)*Math.tan(la2)-Math.sin(la1)*Math.cos(dL);
 return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function renderQibla(){
 const loc=LS('nour_loc')||DEFAULT_LOC;
 qiblaBearing=qiblaCalc(loc.lat,loc.lon);
 $('#qiblaDeg').textContent='زاوية القبلة من الشمال: '+arNum(Math.round(qiblaBearing))+'° باتجاه عقارب الساعة';
 $('#qiblaMsg').textContent='المكان: '+loc.label;
 $('#qiblaArrow').style.transform='rotate('+qiblaBearing+'deg)';
}
function qiblaHead(e){
 let h=null;
 if(e.webkitCompassHeading!==undefined)h=e.webkitCompassHeading;
 else if(e.alpha!==null)h=360-e.alpha;
 if(h===null)return;
 $('#qiblaDial').style.transform='rotate('+(-h)+'deg)';
 $('#qiblaMsg').textContent='بوصلة حية — وجّه الموبايل حتى يصبح السهم لأعلى';
}
$('#qiblaStart').onclick=async()=>{
 if(qiblaListening)return;
 try{
 if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission){
 const p=await DeviceOrientationEvent.requestPermission();
 if(p!=='granted'){$('#qiblaMsg').textContent='لم يُسمح بالوصول للمستشعر — استخدم الزاوية المكتوبة';return;}
 }
 }catch(e){}
 window.addEventListener('deviceorientationabsolute',qiblaHead,true);
 window.addEventListener('deviceorientation',qiblaHead,true);
 qiblaListening=true;
 $('#qiblaStart').textContent='البوصلة تعمل ';
 setTimeout(()=>{if(!qiblaListening)return;$('#qiblaMsg').textContent='إن لم تتحرك البوصلة فجهازك بلا مستشعر — استخدم الزاوية المكتوبة'},3000);
};

/* ---------- المؤذن ---------- */
const MUADHINS=[
 {id:'mulla',name:'الشيخ علي أحمد ملا',desc:'الحرم المكي',file:'audio/adhan/makkah-mulla.mp3'},
 {id:'khuj-dhuhr',name:'الشيخ توفيق خوج',desc:'الحرم المكي — أذان الظهر',file:'audio/adhan/makkah-khuj-dhuhr.mp3'},
 {id:'khuj-maghrib',name:'الشيخ توفيق خوج',desc:'الحرم المكي — أذان المغرب',file:'audio/adhan/makkah-khuj-maghrib.mp3'},
 {id:'bukhari',name:'الشيخ سعود بخاري',desc:'المسجد النبوي — أذان الفجر',file:'audio/adhan/madinah-bukhari-fajr.mp3'},
 {id:'husary',name:'الشيخ محمود خليل الحصري',desc:'مصر',file:'audio/adhan/egypt-husary.mp3'},
 {id:'ali-mahmoud',name:'الشيخ علي محمود',desc:'مصر',file:'audio/adhan/egypt-ali-mahmoud.mp3'},
 {id:'afasy',name:'الشيخ مشاري راشد العفاسي',desc:'الكويت',file:'audio/adhan/famous-afasy.mp3'},
 {id:'afasy-fajr',name:'الشيخ مشاري راشد العفاسي',desc:'الكويت — أذان الفجر',file:'audio/adhan/famous-afasy-fajr.mp3'},
 {id:'emadi',name:'الشيخ أحمد العمادي',desc:'قطر',file:'audio/adhan/famous-emadi.mp3'},
 {id:'yusuf-islam',name:'يوسف إسلام',desc:'أذان بالإنجليزية',file:'audio/adhan/famous-yusuf-islam.mp3'}
];
let adhanAudio=null,playingId=null;
function renderAdhan(){
 const sel=LS('nour_adhan_voice')||'mulla';
 $('#adhanList').innerHTML=MUADHINS.map(m=>
 '<div class="mu-row'+(m.id===sel?' sel':'')+'" data-id="'+m.id+'">'+
 '<div class="mu-info"><div class="mu-name">'+m.name+'</div><div class="mu-desc">'+m.desc+'</div></div>'+
 '<button class="btn ghost mu-play" data-id="'+m.id+'">'+(playingId===m.id?' إيقاف':'▶ استماع')+'</button>'+
 '<button class="btn ghost mu-pick" data-id="'+m.id+'">'+(m.id===sel?' المختار':'اختيار')+'</button>'+
 '</div>').join('');
 $$('#adhanList .mu-play').forEach(b=>b.onclick=e=>{e.stopPropagation();playAdhan(b.dataset.id);});
 $$('#adhanList .mu-pick').forEach(b=>b.onclick=e=>{e.stopPropagation();LS('nour_adhan_voice',b.dataset.id);renderAdhan();});
 const al=LS('nour_adhan_alert')===true;
 $('#adhanAlert').checked=al;
}
function playAdhan(id){
 if(playingId===id){stopAdhan();renderAdhan();return;}
 stopAdhan();
 const m=MUADHINS.find(x=>x.id===id);
 adhanAudio=new Audio(m.file);
 adhanAudio.play().catch(()=>{});
 adhanAudio.onended=()=>{playingId=null;if(currentView==='adhan')renderAdhan();};
 playingId=id;
 if(currentView==='adhan')renderAdhan();
}
function stopAdhan(){if(adhanAudio){adhanAudio.pause();adhanAudio.currentTime=0;adhanAudio=null;}playingId=null;}
$('#adhanAlert').onchange=e=>{LS('nour_adhan_alert',e.target.checked);};
let lastAdhanKey='';
function checkAdhanAlert(){
 if(LS('nour_adhan_alert')!==true||!timings)return;
 const now=new Date();
 for(const [k] of PRAYERS){
 if(k==='Sunrise')continue;
 const d=toDate(timings[k]);
 const diff=now-d;
 const key=k+'_'+d.toDateString();
 if(diff>=0&&diff<60000&&lastAdhanKey!==key){
 lastAdhanKey=key;
 playAdhan(LS('nour_adhan_voice')||'mulla');
 if(navigator.vibrate)navigator.vibrate([200,100,200]);
 break;
 }
 }
}
setInterval(checkAdhanAlert,15000);

/* ---------- الزكاة ---------- */
function numVal(id){const v=parseFloat(($('#'+id).value||'').replace(/[٠-٩]/g,d=>AR_D.indexOf(d)));return isNaN(v)?0:v;}
$('#zkCalc').onclick=()=>{
 const cash=numVal('zkCash'),gold=numVal('zkGold'),silver=numVal('zkSilver'),trade=numVal('zkTrade'),stocks=numVal('zkStocks'),debt=numVal('zkDebt'),gp=numVal('zkGoldPrice');
 if(gp<=0){$('#zkResult').style.display='';$('#zkVerdict').textContent='أدخل سعر جرام الذهب اليوم لحساب النصاب';$('#zkTotal').textContent='';$('#zkNisab').textContent='';$('#zkAmount').textContent='';return;}
 const sp=numVal('zkSilverPrice');const goldVal=gold*gp,silverVal=silver*sp,total=cash+goldVal+silverVal+trade+stocks-debt;
 const nisab=85*gp;
 const fmt=n=>arNum(Math.round(n).toLocaleString('en-US'))+' ريال';
 $('#zkResult').style.display='';
 $('#zkTotal').textContent='إجمالي المال الزكوي (بعد خصم الديون): '+fmt(Math.max(total,0));
 $('#zkNisab').textContent='النصاب (٨٥ جرام ذهب × '+arNum(gp)+'): '+fmt(nisab);
 if(total>=nisab){
 $('#zkVerdict').textContent='بلغ مالك النصاب — تجب الزكاة إذا حال عليه الحول';
 $('#zkAmount').textContent='الزكاة المستحقة: '+fmt(total*0.025);
 }else{
 $('#zkVerdict').textContent='لم يبلغ مالك النصاب — لا زكاة عليك';
 $('#zkAmount').textContent='';
 }
};

/* ---------- دعم البرنامج ---------- */
$('#supportShare').onclick=async()=>{
 const data={title:'نور الله',text:'تطبيق نور الله: قرآن كريم كامل بالتفسير، مواقيت الصلاة، أذكار، قصص أنبياء، تحفيظ أطفال، قبلة وزكاة — مجاني بالكامل',url:'https://elsayed1334.github.io/nour-allah/'};
 try{
 if(navigator.share){await navigator.share(data);$('#supportMsg').textContent='جزاك الله خيرًا على النشر';}
 else{
 await navigator.clipboard.writeText(data.text+' '+data.url);
 $('#supportMsg').textContent='تم نسخ الرسالة — الصقها في أي مكان وانشرها';
 }
 }catch(e){}
};

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

/* ---------- تحفيظ الأطفال ---------- */
let tahfeezData=null,tahSurah=null,tahIdx=0,tahAudio=null;
const tahProg=k=>{try{return JSON.parse(localStorage.getItem('nour_tahfeez')||'{}')}catch(e){return{}}};
const tahSave=p=>localStorage.setItem('nour_tahfeez',JSON.stringify(p));
const pad3=n=>String(n).padStart(3,'0');

async function renderTahfeez(){
 try{
 if(!tahfeezData) tahfeezData=await (await fetch('data/tahfeez.json')).json();
 const p=tahProg();
 const done=Object.keys(p).length;
 $('#tahProgTxt').textContent=done?('أتممت '+arNum(done)+' من '+arNum(tahfeezData.length)+' سورة'):'ابدأ رحلة الحفظ — اختر سورة';
 $('#tahProgBar').style.width=Math.round(done/tahfeezData.length*100)+'%';
 $('#tahfeezList').innerHTML=tahfeezData.map((s,i)=>
 '<div class="azkar-cat tah-item" data-i="'+i+'">'+
 '<span class="ic">'+(p[s.n]?'':'')+'</span>'+
 '<span class="nm">'+esc(s.name.replace(/^سُورَةُ /,''))+'<div class="qisas-sub">'+arNum(s.ayahs)+' آيات</div></span>'+
 (p[s.n]?'<span class="tah-star-done">أتمها </span>':'')+
 '</div>').join('');
 $$('#tahfeezList .tah-item').forEach(el=>el.onclick=()=>openTahfeez(+el.dataset.i));
 }catch(e){$('#tahfeezList').innerHTML='<div class="sr-more">تعذر التحميل — تحقق من الاتصال</div>'}
}

async function openTahfeez(i){
 const meta=tahfeezData[i];
 try{
 tahSurah=await (await fetch('data/surah/'+meta.n+'.json')).json();
 }catch(e){return}
 tahIdx=0;
 $('#tahfeezListWrap').style.display='none';
 $('#tahfeezDone').style.display='none';
 $('#tahfeezReader').style.display='';
 $('#tahSurahName').textContent=tahSurah.name;
 renderTahAyah();
}

function renderTahAyah(){
 stopTahAudio();
 const a=tahSurah.ayahs[tahIdx];
 $('#tahAyah').textContent=a.text;
 $('#tahCount').textContent=arNum(tahIdx+1)+' / '+arNum(tahSurah.ayahs.length);
 $('#tahPrev').disabled=tahIdx===0;
 $('#tahNext').textContent=tahIdx===tahSurah.ayahs.length-1?'أنهيت ':'التالي ›';
 $('#tahDots').innerHTML=tahSurah.ayahs.map((x,j)=>'<span class="tah-dot'+(j<tahIdx?' past':'')+(j===tahIdx?' cur':'')+'"></span>').join('');
 $('#tahDots').querySelectorAll('.tah-dot').forEach((d,j)=>d.onclick=()=>{tahIdx=j;renderTahAyah()});
 $('#tahAyah').scrollIntoView({block:'nearest'});
}

function stopTahAudio(){if(tahAudio){tahAudio.pause();tahAudio=null}$('#tahPlay').innerHTML='▶ استمع'}

function playTahAyah(){
 if(tahAudio){stopTahAudio();return}
 const s=tahSurah.n,a=tahSurah.ayahs[tahIdx].n;
 tahAudio=new Audio('https://everyayah.com/data/Alafasy_64kbps/'+pad3(s)+pad3(a)+'.mp3');
 $('#tahPlay').innerHTML=' إيقاف';
 tahAudio.onended=()=>{tahAudio=null;$('#tahPlay').innerHTML='▶ استمع'};
 tahAudio.onerror=()=>{stopTahAudio();$('#tahPlay').innerHTML=' تعذر الصوت'};
 tahAudio.play().catch(()=>{stopTahAudio()});
}

function finishTahSurah(){
 stopTahAudio();
 const p=tahProg();p[tahSurah.n]={done:true,at:Date.now()};tahSave(p);
 $('#tahfeezReader').style.display='none';
 $('#tahfeezDone').style.display='';
 $('#tahDoneName').textContent=tahSurah.name;
}

$('#goTahfeez').onclick=()=>show('tahfeez');
$('#goQibla').onclick=()=>show('qibla');
$('#goAdhan').onclick=()=>show('adhan');
$('#goZakat').onclick=()=>show('zakat');
$('#goSupport').onclick=()=>show('support');
$('#goManasik').onclick=()=>{show('manasik');loadManasik();};
$('#goAhadith').onclick=()=>{show('ahadith');loadAhadith();};
$('#goTasbih').onclick=()=>{show('tasbih');renderTasbih();};
$('#goKhatma').onclick=()=>{show('khatma');renderKhatma();};
$$('.bank-cp').forEach(b=>b.onclick=async()=>{
 try{await navigator.clipboard.writeText(b.dataset.v);b.textContent='تم ';setTimeout(()=>b.textContent='نسخ',1600);}catch(e){}
});
$('#goPhrases').onclick=()=>{show('phrases');loadPhrases();};
$('#goHabits').onclick=()=>{show('habits');renderHabits();};

// ===== العبارات =====
let phrasesData=null, phraseCat=0;
async function loadPhrases(){
 if(!phrasesData) phrasesData=await (await fetch('data/phrases.json')).json();
 renderPhrases();
}
function renderPhrases(){
 const chips=$('#phraseChips');chips.innerHTML='';
 phrasesData.cats.forEach((c,i)=>{
 const b=document.createElement('button');
 b.className='dhikr-chip'+(i===phraseCat?' active':'');
 b.textContent=c.name;
 b.onclick=()=>{phraseCat=i;renderPhrases();};
 chips.appendChild(b);
 });
 const box=$('#phraseList');box.innerHTML='';
 phrasesData.cats[phraseCat].items.forEach(t=>{
 const el=document.createElement('div');el.className='phrase-card';
 el.innerHTML='<p class="phrase-text">'+t+'</p><div class="phrase-actions"><button class="phrase-btn ph-copy">نسخ</button><button class="phrase-btn ph-share">مشاركة</button></div>';
 el.querySelector('.ph-copy').onclick=async ev=>{
 try{await navigator.clipboard.writeText(t);ev.target.textContent='تم النسخ ';setTimeout(()=>ev.target.textContent='نسخ',1500);}catch(e){}
 };
 el.querySelector('.ph-share').onclick=()=>{
 if(navigator.share){navigator.share({text:t+'\n\n— من تطبيق نور الله'}).catch(()=>{});}
 else{navigator.clipboard&&navigator.clipboard.writeText(t);}
 };
 box.appendChild(el);
 });
}

// ===== عاداتي =====
const DEFAULT_HABITS=['الصلوات الخمس في وقتها','ورد القرآن اليومي','أذكار الصباح','أذكار المساء','الصلاة على النبي','صدقة اليوم'];
let habits=null;
try{habits=JSON.parse(localStorage.getItem('nour_habits')||'null');}catch(e){}
if(!habits||!Array.isArray(habits.list)) habits={list:DEFAULT_HABITS.map(n=>({name:n,days:{}}))};
function saveHabits(){localStorage.setItem('nour_habits',JSON.stringify(habits));}
function dayKey(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function habitStreak(hb){
 let s=0;const d=new Date();
 if(!hb.days[dayKey(d)]) d.setDate(d.getDate()-1);
 while(hb.days[dayKey(d)]){s++;d.setDate(d.getDate()-1);}
 return s;
}
function renderHabits(){
 const box=$('#habitList');box.innerHTML='';
 const today=dayKey(new Date());
 habits.list.forEach((hb,i)=>{
 const done=!!hb.days[today], st=habitStreak(hb);
 const el=document.createElement('div');el.className='habit-row'+(done?' done':'');
 el.innerHTML='<button class="habit-check">'+(done?'':'')+'</button><div class="habit-name">'+hb.name+'</div><div class="habit-streak">'+(st>0?(' '+st):'')+'</div><button class="habit-del"></button>';
 el.querySelector('.habit-check').onclick=()=>{if(hb.days[today])delete hb.days[today];else hb.days[today]=1;saveHabits();renderHabits();};
 el.querySelector('.habit-del').onclick=()=>{habits.list.splice(i,1);saveHabits();renderHabits();};
 box.appendChild(el);
 });
}
function addHabit(){
 const inp=$('#habitNew'), n=inp.value.trim();
 if(!n)return;
 habits.list.push({name:n,days:{}});inp.value='';
 saveHabits();renderHabits();
}
$('#habitAddBtn').onclick=addHabit;
$('#habitNew').addEventListener('keydown',e=>{if(e.key==='Enter')addHabit();});

// ===== السبحة =====
const DHIKR_LIST=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','سبحان الله وبحمده','لا حول ولا قوة إلا بالله','اللهم صلِّ على محمد'];
let tsb={dhikr:0,count:0,goal:100,total:0};
try{const s=JSON.parse(localStorage.getItem('nour_tsb')||'null');if(s)tsb=s;}catch(e){}
function saveTsb(){localStorage.setItem('nour_tsb',JSON.stringify(tsb));}
function renderTasbih(){
 const chips=$('#dhikrChips');chips.innerHTML='';
 DHIKR_LIST.forEach((d,i)=>{
 const b=document.createElement('button');
 b.className='dhikr-chip'+(i===tsb.dhikr?' active':'');
 b.textContent=d;
 b.onclick=()=>{tsb.dhikr=i;tsb.count=0;saveTsb();renderTasbih();};
 chips.appendChild(b);
 });
 $$('.tsb-goal').forEach(b=>b.classList.toggle('active',+b.dataset.g===tsb.goal));
 $('#tsbCount').textContent=tsb.count;
 $('#tsbDhikr').textContent=DHIKR_LIST[tsb.dhikr];
 $('#tsbProgress').textContent=tsb.count+' / '+tsb.goal;
 $('#tsbTotal').textContent=tsb.total>0?('مجموع تسبيحاتك: '+tsb.total):'';
 $('#tsbFill').style.width=Math.min(100,tsb.count/tsb.goal*100)+'%';
}
$$('.tsb-goal').forEach(b=>b.onclick=()=>{tsb.goal=+b.dataset.g;saveTsb();renderTasbih();});
function tsbTapGo(){
 tsb.count++;tsb.total++;
 if(tsb.count===tsb.goal){if(navigator.vibrate)navigator.vibrate([120,60,120]);}
 else if(navigator.vibrate)navigator.vibrate(10);
 saveTsb();renderTasbih();
}
$('#tsbTap').addEventListener('click',tsbTapGo);
$('#tsbTap').addEventListener('touchend',e=>{e.preventDefault();tsbTapGo();});
$('#tsbReset').onclick=()=>{tsb.count=0;saveTsb();renderTasbih();};

// ===== الختمة =====
let khatma=null;
try{khatma=JSON.parse(localStorage.getItem('nour_khatma')||'null');}catch(e){}
function saveKhatma(){localStorage.setItem('nour_khatma',JSON.stringify(khatma));}
function renderKhatma(){
 if(!khatma){$('#khResult').style.display='none';return;}
 const page=Math.min(604,Math.max(1,khatma.page));
 $('#khPage').value=page;$('#khDays').value=khatma.days;
 const pct=Math.round(page/604*100);
 $('#khPct').textContent=pct+'%';
 $('#khJuz').textContent=Math.ceil(page/604*30);
 const remain=Math.max(0,604-page);
 $('#khDaily').textContent=page>=604?'تمت الختمة ':Math.ceil(remain/khatma.days);
 $('#khFill').style.width=pct+'%';
 $('#khResult').style.display='';
}
$('#khSave').onclick=()=>{
 const p=+$('#khPage').value||1, d=+$('#khDays').value||30;
 khatma={page:Math.min(604,Math.max(1,p)),days:Math.max(1,d)};
 saveKhatma();renderKhatma();
};
$('#khPlus1').onclick=()=>{if(!khatma)return;khatma.page=Math.min(604,khatma.page+1);saveKhatma();renderKhatma();};
$('#khPlusJuz').onclick=()=>{
 if(!khatma)return;
 const curJuz=Math.min(30,Math.max(1,Math.ceil(khatma.page/604*30)));
 khatma.page=curJuz>=30?604:Math.round(curJuz*604/30)+1;
 saveKhatma();renderKhatma();
};
$('#khRestart').onclick=()=>{khatma={page:1,days:khatma?khatma.days:30};saveKhatma();renderKhatma();};

// ===== المناسك =====
let manasikData=null, mkTab='umrah';
async function loadManasik(){
 if(!manasikData) manasikData=await (await fetch('data/manasik.json')).json();
 renderManasik();
}
function renderManasik(){
 const sec=manasikData[mkTab];
 $('#mkIntro').textContent=sec.intro||'';
 const box=$('#mkList');box.innerHTML='';
 sec.steps.forEach(s=>{
 const el=document.createElement('div');el.className='mk-step';
 let inner='<div class="mk-title">'+s.t+'</div><p class="mk-desc">'+s.d+'</p>';
 if(s.dua) inner+='<div class="mk-dua">'+s.dua+'</div>';
 el.innerHTML=inner;
 box.appendChild(el);
 });
}
$('#mkTabUmrah').onclick=()=>{mkTab='umrah';$('#mkTabUmrah').classList.add('active');$('#mkTabHajj').classList.remove('active');renderManasik();};
$('#mkTabHajj').onclick=()=>{mkTab='hajj';$('#mkTabHajj').classList.add('active');$('#mkTabUmrah').classList.remove('active');renderManasik();};

// ===== الأحاديث =====
let ahadithData=null;
async function loadAhadith(){
 if(!ahadithData) ahadithData=await (await fetch('data/ahadith.json')).json();
 const box=$('#ahList');box.innerHTML='';
 ahadithData.forEach(h=>{
 const el=document.createElement('div');el.className='ah-item';
 el.innerHTML='<span class="ah-badge">'+h.n+'</span><span class="ah-snippet">'+h.t.slice(0,55)+'…</span>';
 el.onclick=()=>openHadith(h.n);
 box.appendChild(el);
 });
}
function openHadith(n){
 const h=ahadithData.find(x=>x.n===n);
 $('#ahNum').textContent='الحديث '+h.n+' — عن '+h.r;
 $('#ahText').textContent=h.t;
 $('#ahMeta').textContent=h.src;
 $('#ahListCard').style.display='none';$('#ahReaderCard').style.display='';
 $('#view-ahadith').scrollTop=0;
}
$('#ahBack').onclick=()=>{$('#ahReaderCard').style.display='none';$('#ahListCard').style.display='';};
$('#tahBack').onclick=()=>{stopTahAudio();$('#tahfeezReader').style.display='none';$('#tahfeezListWrap').style.display='';renderTahfeez()};
$('#tahDoneBack').onclick=()=>{$('#tahfeezDone').style.display='none';$('#tahfeezListWrap').style.display='';renderTahfeez()};
$('#tahAgain').onclick=()=>{tahIdx=0;$('#tahfeezDone').style.display='none';$('#tahfeezReader').style.display='';renderTahAyah()};
$('#tahPlay').onclick=playTahAyah;
$('#tahRepeat').onclick=()=>{stopTahAudio();playTahAyah()};
$('#tahPrev').onclick=()=>{if(tahIdx>0){tahIdx--;renderTahAyah()}};
$('#tahNext').onclick=()=>{if(tahIdx<tahSurah.ayahs.length-1){tahIdx++;renderTahAyah()}else finishTahSurah()};

try{document.body.classList.toggle('home-active',!currentView||currentView==='home');}catch(e){}
