/* نور الله — تحميل الصوت وحفظه للعمل أوفلاين */
(function(){
 var DB='nour-dl', ST='files', dbp=null;
 function db(){ if(dbp) return dbp; dbp=new Promise(function(res,rej){ var r=indexedDB.open(DB,1); r.onupgradeneeded=function(){r.result.createObjectStore(ST)}; r.onsuccess=function(){res(r.result)}; r.onerror=function(){rej(r.error)}; }); return dbp; }
 function store(m){ return db().then(function(d){ return d.transaction(ST,m).objectStore(ST); }); }
 function rq(r){ return new Promise(function(res,rej){ r.onsuccess=function(){res(r.result)}; r.onerror=function(){rej(r.error)}; }); }
 function get(k){ return store('readonly').then(function(s){ return rq(s.get(k)); }); }
 function put(k,v){ return store('readwrite').then(function(s){ return rq(s.put(v,k)); }); }
 function del(k){ return store('readwrite').then(function(s){ return rq(s.delete(k)); }); }
 function keys(){ return store('readonly').then(function(s){ return rq(s.getAllKeys()); }); }
 function fmt(n){ if(!n) return ''; return n>=1048576 ? (n/1048576).toFixed(1)+' م.ب' : Math.round(n/1024)+' ك.ب'; }
 function keyOf(u){ return 'f:'+u; }

 function headSize(u){ var ck='nsz:'+u, c=localStorage.getItem(ck); if(c) return Promise.resolve(+c);
 return fetch(u,{method:'HEAD'}).then(function(r){ var n=+r.headers.get('content-length')||0; if(n) localStorage.setItem(ck,n); return n; }).catch(function(){return 0}); }

 function download(url,onProg){
 var k=keyOf(url), pk=k+'.part';
 return get(pk).then(function(part){
 var start=(part&&part.size)||0, h={};
 if(start) h.Range='bytes='+start+'-';
 return fetch(url,{headers:h}).then(function(r){
 if(!r.ok) throw new Error('HTTP '+r.status);
 if(start && r.status===200){ start=0; part=null; }
 var total=start, cr=r.headers.get('content-range'), cl=+r.headers.get('content-length')||0;
 if(cr&&/\/(\d+)/.test(cr)) total=+cr.match(/\/(\d+)/)[1]; else if(cl) total=start+cl;
 var chunks=(start&&part)?[part]:[], got=start, last=start;
 var rd=r.body.getReader();
 function pump(){ return rd.read().then(function(x){
 if(x.done) return;
 chunks.push(x.value); got+=x.value.length;
 if(onProg) onProg(got,total);
 if(got-last>1048576){ last=got; var so=new Blob(chunks); put(pk,so).catch(function(){}); chunks=[so]; }
 return pump();
 }); }
 return pump().then(function(){
 var b=new Blob(chunks,{type:'audio/mpeg'});
 return put(k,b).then(function(){ return del(pk); }).then(function(){ if(onProg) onProg(b.size,b.size); return b.size; });
 });
 });
 });
 }

 function saved(url){ return get(keyOf(url)).then(function(b){ return b?b.size:0; }).catch(function(){return 0}); }
 function used(){ return keys().then(function(ks){ var t=0; return ks.reduce(function(p,k){ return p.then(function(){ return get(k).then(function(b){ if(b&&b.size&&k.indexOf('.part')<0) t+=b.size; }); }); },Promise.resolve()).then(function(){ return t; }); }).catch(function(){return 0}); }
 function clearAll(){ return keys().then(function(ks){ return Promise.all(ks.map(del)); }).catch(function(){}); }

 /* ---- اعتراض الصوت: نعرف الملف اللي شغال، ونفضّل النسخة المحفوظة ---- */
 var OrigAudio=window.Audio;
 window.__curAudio=null;
 window.Audio=function(src){
 var el=new OrigAudio();
 el.__u=src||'';
 if(src){
 el.setAttribute('src',src);
 if(navigator.onLine===false){ saved(src).then(function(n){ if(n){ get(keyOf(src)).then(function(b){ if(b){ try{ el.src=URL.createObjectURL(b); }catch(e){} } }); } }); }
 }
 el.addEventListener('playing',function(){ window.__curAudio={el:el,url:el.__u||el.src}; paintBars(); if(window.__nourSlow) window.__nourSlow(false); });
 /* لو الصوت مبدأش في ٨ ثواني: سطر واحد بزر «جرّب تاني» — مفيش انتظار صامت */
 setTimeout(function(){ try{ if(el.readyState<2 && !el.paused){ window.__nourSlow && window.__nourSlow(true, el); } }catch(e){} }, 8000);
 return el;
 };
 window.Audio.prototype=OrigAudio.prototype;

 /* ---- أزرار التحميل في مشغلات التطبيق ---- */
 function bar(host){
 if(!host || host.querySelector('.dlbtn')) return;
 var b=document.createElement('button');
 b.className='btn ghost dlbtn';
 b.textContent=' تحميل';
 b.style.marginInlineStart='8px';
 b.onclick=function(){
 var c=window.__curAudio;
 if(!c||!c.url){ b.textContent='شغّل الأول'; return; }
 var u=c.url;
 b.disabled=true;
 download(u,function(g,t){ b.textContent = t? (' '+Math.round(g*100/t)+'%') : (' '+fmt(g)); })
 .then(function(n){ b.disabled=false; b.textContent=' محفوظ ('+fmt(n)+')'; })
 .catch(function(){ b.disabled=false; b.textContent=' فشل، جرّب تاني'; });
 };
 host.appendChild(b);
 var sz=document.createElement('span');
 sz.className='dlsz'; sz.style.cssText='font-size:.72rem;opacity:.7;margin-inline-start:6px';
 host.appendChild(sz);
 var c=window.__curAudio;
 if(c&&c.url) saved(c.url).then(function(n){ if(n){ b.textContent=' محفوظ ('+fmt(n)+')'; } else headSize(c.url).then(function(k){ sz.textContent=fmt(k); }); });
 }
 function paintBars(){
 ['#lsPlayBtn','#schPlayer','#seerahAudioPlayer'].forEach(function(sel){
 var host=document.querySelector(sel);
 if(!host) return;
 var parent = sel==='#lsPlayBtn' ? host.parentNode : host;
 bar(parent);
 var b=parent.querySelector('.dlbtn'), sz=parent.querySelector('.dlsz');
 var c=window.__curAudio;
 if(b&&c&&c.url){
 saved(c.url).then(function(n){
 if(n){ b.textContent=' محفوظ ('+fmt(n)+')'; if(sz) sz.textContent=''; }
 else { b.textContent=' تحميل'; headSize(c.url).then(function(k){ if(sz) sz.textContent=fmt(k); }); }
 });
 }
 });
 }

 /* ---- إدارة التحميلات في قسم «المزيد» ---- */
 function mgr(){
 var host=document.querySelector('#view-more');
 if(!host || document.getElementById('dlMgr')) return;
 var d=document.createElement('div');
 d.className='card'; d.id='dlMgr';
 d.innerHTML='<div class="card-title"> التحميلات</div><div class="dlm-row"><span id="dlmSize">…</span><button class="btn ghost" id="dlmClear">مسح التحميلات</button></div><div class="radio-sub" style="opacity:.75">الملفات المحمّلة بتشتغل من غير نت. الحجم بيظهر بعد التحميل.</div>';
 host.appendChild(d);
 document.getElementById('dlmClear').onclick=function(){
 if(!confirm('مسح كل الملفات المحمّلة؟')) return;
 clearAll().then(function(){ refreshMgr(); });
 };
 refreshMgr();
 }
 function refreshMgr(){
 var s=document.getElementById('dlmSize'); if(!s) return;
 used().then(function(t){ s.textContent = t? ('المساحة المستخدمة: '+fmt(t)) : 'مفيش ملفات محمّلة'; });
 }

 setInterval(function(){ mgr(); refreshMgr(); paintBars(); }, 2000);
 document.addEventListener('DOMContentLoaded',function(){ setTimeout(function(){ mgr(); paintBars(); },800); });
 window.NOUR_DL={download:download,saved:saved,used:used,clearAll:clearAll,fmt:fmt};
})();

/* ---- «شاهد لاحقًا» لأقسام يوتيوب (محتاجة نت) ---- */
(function(){
 var K='nour:later';
 function list(){ try{ return JSON.parse(localStorage.getItem(K)||'[]'); }catch(e){ return []; } }
 function save(a){ localStorage.setItem(K,JSON.stringify(a)); }
 function add(o){ var a=list().filter(function(x){return x.id!==o.id}); a.unshift(o); save(a); }
 function del(id){ save(list().filter(function(x){return x.id!==id})); }
 function card(){
 var host=document.querySelector('#view-more'); if(!host) return;
 var el=document.getElementById('laterCard');
 if(!el){ el=document.createElement('div'); el.className='card'; el.id='laterCard'; host.appendChild(el); }
 var a=list();
 var h='<div class="card-title"> شاهد لاحقًا</div>';
 if(!a.length){ h+='<div class="radio-sub" style="opacity:.75">مفيش حاجة محفوظة. من «السيرة» ← «شاهد السلسلة» اضغط «حفظ في شاهد لاحقًا». (الفيديوهات محتاجة نت عشان تتفرج.)</div>'; }
 else {
 h+=a.map(function(x){ return '<div class="later-row"><a href="'+x.url+'" target="_blank" rel="noopener">'+x.title+'</a><span class="later-note">محتاج نت</span><button class="btn ghost later-del" data-id="'+x.id+'"></button></div>'; }).join('');
 }
 el.innerHTML=h;
 el.querySelectorAll('.later-del').forEach(function(b){ b.onclick=function(){ del(b.dataset.id); card(); }; });
 }
 function btnInSeerah(){
 var wrap=document.getElementById('seerahYtWrap'); if(!wrap) return;
 var box=document.getElementById('seerahVideo'); if(!box) return;
 if(box.querySelector('#laterAdd')) return;
 var b=document.createElement('button');
 b.className='btn ghost'; b.id='laterAdd'; b.textContent=' حفظ في «شاهد لاحقًا»';
 b.style.marginTop='8px';
 b.onclick=function(){
 var chips=document.querySelectorAll('#seerahVideoSeries .chip');
 var cur=document.querySelector('#seerahVideoSeries .chip.on');
 var name=cur?cur.textContent:'سلسلة السيرة';
 var note=document.getElementById('seerahVideoNote');
 var ifr=wrap.querySelector('iframe');
 var url=ifr?ifr.src.replace('/embed/videoseries?list=','/playlist?list=').replace('youtube-nocookie.com','youtube.com'):'https://www.youtube.com/';
 add({id:'seerah:'+name,title:name,url:url});
 b.textContent=' اتحفظ'; card();
 };
 box.appendChild(b);
 }
 setInterval(function(){ card(); btnInSeerah(); }, 2500);
})();

/* سطر «جرّب تاني» لما الصوت ما يبدأش في ٨ ثواني — مفيش انتظار صامت */
window.__nourSlow=function(show, el){
  var b=document.getElementById('nourSlow');
  if(!show){ if(b&&b.parentNode) b.parentNode.removeChild(b); return; }
  if(b) return;
  b=document.createElement('div'); b.id='nourSlow';
  b.setAttribute('style','position:fixed;left:8px;right:8px;bottom:calc(70px + env(safe-area-inset-bottom,0));z-index:60;background:#123c2e;color:#fff;border:1px solid rgba(212,175,55,.6);border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px;font-size:13px;box-shadow:0 8px 20px rgba(0,0,0,.35)');
  var t=document.createElement('span'); t.textContent='الشبكة بطيئة والملف مش بيبدأ'; t.style.flex='1';
  var btn=document.createElement('button'); btn.textContent='جرّب تاني';
  btn.setAttribute('style','background:#d4af37;color:#123c2e;border:0;border-radius:9px;padding:7px 12px;font-weight:700;font-size:13px');
  btn.onclick=function(){ try{ el.pause(); el.load(); var pr=el.play(); if(pr&&pr.catch)pr.catch(function(){}); }catch(e){} window.__nourSlow(false); };
  b.appendChild(t); b.appendChild(btn); document.body.appendChild(b);
};
