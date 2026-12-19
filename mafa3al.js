/* 💡 ماذا أفعل — دليل عملي للحالات اللي بتقابلك، كل خطوة بتوصل لقسم موجود بالفعل.
   مفيش نص جديد: الآيات بتتقري من ملفات المصحف نفسها، والأدعية من ملفات الأذكار نفسها. */
(function(){
  const esc = window.esc || (s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
  const AR = n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

  /* s: رقم السورة، a: رقم الآية | z: اسم باب الأذكار | d: رقم الدعاء في أدعية نبوية | v: قسم */
  const SIT = [
    {ic:'😔', t:'مهموم أو زعلان', s:'ضيق في الصدر أو همّ لازق فيك',
     verses:[[94,5],[94,6]],
     duas:[4],
     acts:[{z:'دعاء الهم والحزن'},{z:'دعاء الكرب'},{v:'tasbih',t:'السبحة — سبّح شوية'},{surah:94,t:'اقرأ سورة الشرح كاملة'}]},

    {ic:'😨', t:'خايف أو قلقان', s:'خوف من حاجة جاية أو من نتيجة',
     verses:[[3,173]],
     duas:[9],
     acts:[{z:'دعاء الكرب'},{z:'ما يقال عند الفزع'},{z:'دعاء من خاف قوماً'},{v:'azkar',t:'أذكار الصباح والمساء'}]},

    {ic:'🤒', t:'مريض أو فيك وجع', s:'مرض أو ألم في جسمك أو حد عزيز تعبان',
     verses:[[21,83],[26,80]],
     duas:[25],
     acts:[{z:'ما يقول من أحس وجعاً في جسده'},{z:'الرقية الشرعية'},{z:'الدعاء للمريض في عيادته'},{z:'دعاء المريض الذي يئس من حياته'}]},

    {ic:'💸', t:'محتاج رزق أو شغل', s:'ضيق في الرزق أو بلا شغل أو دين عليك',
     verses:[[65,3]],
     duas:[24],
     acts:[{z:'دعاء قضاء الدين'},{z:'الاستغفار والتوبة'},{v:'zakat',t:'الزكاة ببساطة'}]},

    {ic:'🙏', t:'عايز تتوب وترجع', s:'ذنب لازق فيك ونفسك ترجع لربنا',
     verses:[[39,53]],
     duas:[1,2],
     acts:[{z:'الاستغفار والتوبة'},{z:'ما يقول ويفعل من أذنب ذنباً'},{z:'من أنواع الخير والآداب الجامعة'},{v:'wudu',t:'دليل الوضوء والصلاة'}]},

    {ic:'🌙', t:'مش قادر تنام', s:'سهر أو فزع في الليل أو وحشة',
     verses:[[2,255]],
     duas:[12],
     acts:[{z:'أذكار النوم'},{z:'دعاء الفزع في النوم ومن بُلِيَ بالوحشة'},{z:'الدعاء إذا تقلب ليلاً'},{z:'ما يفعل من رأى الرؤيا أو الحلم'}]},

    {ic:'✈️', t:'مسافر', s:'سفر بر أو طيارة أو عمرة',
     verses:[[43,13],[43,14]],
     duas:[20],
     acts:[{z:'دعاء السفر'},{z:'دعاء الركوب'},{z:'الدعاء إذا نزل منزلاً في سفر أو غيره'},{z:'ذكر الرجوع من السفر'},{v:'manasik',t:'مناسك العمرة والحج'}]},

    {ic:'💬', t:'بينك وبين حد خلاف', s:'زعل أو خصام مع حد قريب منك',
     verses:[[49,10]],
     duas:[43],
     acts:[{z:'دعاء الغضب'},{z:'كفارة المجلس'},{z:'إفشاء السلام'},{z:'الدعاء لمن قال إني أحبك في الله'}]},

    {ic:'📝', t:'امتحان أو مقابلة عمل', s:'داخل على اختبار أو مقابلة أو أمر صعب',
     verses:[[20,25],[20,26]],
     duas:[50,23],
     acts:[{z:'دعاء من استصعب عليه أمر'},{z:'دعاء الهم والحزن'},{v:'tasbih',t:'السبحة قبل ما تدخل'}]},

    {ic:'👶', t:'عايز ذرية', s:'تأخر الحمل أو نفسك في ولد صالح',
     verses:[[21,89],[3,38]],
     duas:[40],
     acts:[{z:'الدعاء قبل إتيان الزوجة'},{z:'ما يعوذ به الأولاد'}]},

    {ic:'🕊️', t:'حد مات لك عزيز', s:'عزاء أو دعاء لميت أو زيارة قبر',
     verses:[[2,156]],
     duas:[8],
     acts:[{z:'الدعاء للميت في الصلاة عليه'},{z:'دعاء التعزية'},{z:'دعاء زيارة القبور'},{z:'الدعاء بعد دفن الميت'},{z:'دعاء من أصيب بمصيبة'}]},

    {ic:'🌟', t:'نفسك تشكر ربنا', s:'نعمة وصلتك وعايز تشكر',
     verses:[[14,7]],
     duas:[27],
     acts:[{z:'فضل التسبيح والتحميد، والتهليل، والتكبير'},{v:'tasbih',t:'السبحة — عدّ تسبيحك'},{z:'من أنواع الخير والآداب الجامعة'}]},

    {ic:'💚', t:'نفسك تطمّن قلبك', s:'قلبك مش مطمن وعايز سكينة',
     verses:[[13,28]],
     duas:[42],
     acts:[{z:'الاستغفار والتوبة'},{z:'من أنواع الخير والآداب الجامعة'},{v:'quran',t:'اقرأ في المصحف'},{v:'khatma',t:'ابدأ ختمة'}]},

    {ic:'👁️', t:'خايف من عين أو حسد', s:'حاسس إن حاجة داخلة عليك',
     verses:[[68,51],[68,52]],
     duas:[22],
     acts:[{z:'الرقية الشرعية'},{z:'دعاء من خشي أن يصيب شيئاً بعينه'},{z:'أذكار الصباح'},{z:'أذكار المساء'}]}
  ];

  const box = ()=>document.getElementById('mafList');
  const det = ()=>document.getElementById('mafDetail');
  const surahCache = {};
  const azkarCache = {};

  async function surahFile(n){
    if(!surahCache[n]) surahCache[n] = await (await fetch('data/surah/'+n+'.json')).json();
    return surahCache[n];
  }
  async function azkarFile(f){
    if(!azkarCache[f]) azkarCache[f] = await (await fetch('data/azkar/'+f)).json();
    return azkarCache[f];
  }

  function renderList(){
    const b = box(); if(!b) return;
    b.innerHTML = '<div class="card"><div class="card-title">ماذا أفعل؟</div>'+
      '<div class="radio-sub" style="margin-bottom:10px;opacity:.8">اختار حالتك، وهتلاقي آيات تقراها وأدعية وأقسام جاهزة توصلك على طول.</div>'+
      SIT.map((x,i)=>'<div class="maf-item" data-i="'+i+'"><span class="maf-num">'+AR(i+1)+'</span>'+
        '<span class="maf-tx"><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span><span class="maf-ar">‹</span></div>').join('')+
      '</div>';
    b.querySelectorAll('.maf-item').forEach(el=>el.onclick=()=>open(+el.dataset.i));
  }

  async function open(i){
    const x = SIT[i]; if(!x) return;
    const b = box(), d = det();
    b.style.display='none'; d.style.display='';
    d.innerHTML = '<div class="card"><button class="btn ghost" id="mafBack" style="width:auto;margin-bottom:10px">‹ كل الحالات</button>'+
      '<div class="maf-h"><span class="maf-num big">'+AR(i+1)+'</span><div><div class="card-title" style="margin:0">'+esc(x.t)+'</div>'+
      '<div class="radio-sub" style="opacity:.75">'+esc(x.s)+'</div></div></div>'+
      '<div id="mafVerses" class="maf-verses"><div class="azkar-loading">جارٍ التحميل…</div></div>'+
      '<div id="mafDuas"></div>'+
      '<div class="maf-acts" id="mafActs"></div>'+
      '<p class="src-list" style="margin-top:10px">الآيات من المصحف داخل البرنامج، والأدعية من حصن المسلم. لو حالتك فيها حكم شرعي خاص اسأل أهل العلم.</p></div>';
    document.getElementById('mafBack').onclick=()=>{ d.style.display='none'; b.style.display=''; window.scrollTo(0,0); };

    /* الآيات */
    let vh='';
    for(const [s,a] of (x.verses||[])){
      try{
        const f = await surahFile(s);
        const ay = f.ayahs[a-1];
        if(!ay) continue;
        vh += '<div class="maf-ayah"><div class="maf-ayah-t">'+esc(ay.text)+'</div>'+
              '<div class="maf-ayah-r">سورة '+esc((f.name||'').replace(/^سُورَةُ\s*/,''))+' · الآية '+AR(a)+'</div></div>';
      }catch(e){}
    }
    const vb = document.getElementById('mafVerses');
    if(vb) vb.innerHTML = vh || '';

    /* الأدعية */
    try{
      const du = await azkarFile('3_sunnah_ad3yah.json');
      const pick = (x.duas||[]).map(n=>du[n]).filter(Boolean);
      const db = document.getElementById('mafDuas');
      if(db && pick.length){
        db.innerHTML = '<div class="maf-lbl">ادعي بها</div>' + pick.map(p=>
          '<div class="dhikr-card"><div class="dhikr-text">'+esc(p.text)+'</div>'+
          '<div class="dhikr-info">من أدعية النبي صلى الله عليه وسلم — حصن المسلم</div></div>').join('');
      }
    }catch(e){}

    /* الخطوات */
    const ab = document.getElementById('mafActs');
    if(ab){
      ab.innerHTML = '<div class="maf-lbl">خطوات عملية</div>' + (x.acts||[]).map((a,k)=>{
        const label = a.t || a.z || 'افتح';
        return '<button class="maf-act" data-k="'+k+'"><span>'+esc(label)+'</span><span class="maf-ar">›</span></button>';
      }).join('');
      ab.querySelectorAll('.maf-act').forEach(el=>el.onclick=()=>act(x.acts[+el.dataset.k]));
    }
    window.scrollTo(0,0);
  }

  async function act(a){
    if(!a) return;
    if(a.surah){ if(window.openSurah) window.openSurah(a.surah); return; }
    if(a.v){ if(window.show) window.show(a.v); return; }
    if(a.z){
      if(window.show) window.show('azkar');
      try{
        if(a.z==='الرقية الشرعية'){
          const d = await azkarFile('4_ruqiya.json');
          window.openAzkarCat({name:a.z, ic:'🕋', kind:'count', items:d.map(y=>({text:y.text,counter:1,info:y.info||''}))});
          return;
        }
        const d = await azkarFile('1_athkar.json');
        const items = d[a.z];
        if(items){ window.openAzkarCat({name:a.z, ic:'📿', kind:'count', items}); }
      }catch(e){}
    }
  }

  function boot(){
    const v = document.getElementById('view-mafa3al');
    if(!v) return;
    renderList();
    const tile = document.querySelector('.mtile[data-view="mafa3al"]');
    if(tile) tile.onclick = ()=>{ window.show('mafa3al'); };
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
