/* ⚖️ حاسبة المواريث — محرك الحساب + الواجهة
   المذهب: الجمهور (فروض + عول + رد على طريقة الحنفية/الحنابلة).
   مسألة الجد مع الإخوة: خيار للمستخدم — الحنفية (الجد يحجب الإخوة، وهو الوضع الافتراضي)
   أو الجمهور (الجد لا يحجب الإخوة، ويأخذ الأحظ له من المقاسمة أو ثلث الباقي أو السدس).
   النتائج استرشادية. */
(function(){
'use strict';

/* ---------- كسور ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;}
function F(n,d){ if(d<0){n=-n;d=-d;} const g=gcd(n,d); return {n:n/g,d:d/g}; }
function add(a,b){ return F(a.n*b.d + b.n*a.d, a.d*b.d); }
function sub(a,b){ return F(a.n*b.d - b.n*a.d, a.d*b.d); }
function mul(a,b){ return F(a.n*b.n, a.d*b.d); }
function div(a,b){ return F(a.n*b.d, a.d*b.n); }
function cmp(a,b){ return a.n*b.d - b.n*a.d; }
function lcm(a,b){ return a/gcd(a,b)*b; }

/* ---------- الإدخال ---------- */
const FIELDS=[
  {k:'husband', label:'الزوج', group:'الزوجية', max:1},
  {k:'wives', label:'الزوجات', group:'الزوجية', max:4},
  {k:'father', label:'الأب', group:'الأصول', max:1},
  {k:'mother', label:'الأم', group:'الأصول', max:1},
  {k:'grandfather', label:'الجد (أب الأب)', group:'الأصول', max:1},
  {k:'grandmother', label:'الجدة', group:'الأصول', max:1},
  {k:'sons', label:'الأبناء', group:'الفروع', max:20},
  {k:'daughters', label:'البنات', group:'الفروع', max:20},
  {k:'grandsons', label:'أبناء الابن', group:'الفروع', max:20},
  {k:'granddaughters', label:'بنات الابن', group:'الفروع', max:20},
  {k:'fullBrothers', label:'الإخوة الأشقاء', group:'الإخوة', max:20},
  {k:'fullSisters', label:'الأخوات الشقيقات', group:'الإخوة', max:20},
  {k:'patBrothers', label:'الإخوة لأب', group:'الإخوة', max:20},
  {k:'patSisters', label:'الأخوات لأب', group:'الإخوة', max:20},
  {k:'matBrothers', label:'الإخوة لأم', group:'الإخوة', max:20},
  {k:'matSisters', label:'الأخوات لأم', group:'الإخوة', max:20},
  {k:'uncles', label:'الأعمام', group:'العصبة', max:20}
];

/* ---------- المحرك ---------- */
function calc(inp){
  const out={ rows:[], notes:[], blocked:[], base:1, awl:null, radd:false };
  const sons=inp.sons|0, daughters=inp.daughters|0;
  const grandsons = sons>0 ? 0 : (inp.grandsons|0);
  const granddaughters = sons>0 ? 0 : (inp.granddaughters|0);
  const father=inp.father|0, mother=inp.mother|0;
  const grandfather = father ? 0 : (inp.grandfather|0);
  const grandmother = mother ? 0 : (inp.grandmother|0);
  const husband=inp.husband|0, wives=inp.wives|0;
  const school = inp.school==='jumhur' ? 'jumhur' : 'hanafi';

  const maleDesc = sons>0 || grandsons>0;
  const femaleDesc = daughters>0 || granddaughters>0;
  const anyDesc = sons+daughters+grandsons+granddaughters>0;

  const sibBlocked = maleDesc || father>0 || (grandfather>0 && school!=='jumhur');
  const fullBrothers = sibBlocked?0:(inp.fullBrothers|0);
  const fullSisters  = sibBlocked?0:(inp.fullSisters|0);
  let patBrothers = sibBlocked?0:(inp.patBrothers|0);
  let patSisters  = sibBlocked?0:(inp.patSisters|0);
  if(fullBrothers>0){ patBrothers=0; patSisters=0; }
  const matBlocked = anyDesc || father>0 || grandfather>0;
  const matBrothers = matBlocked?0:(inp.matBrothers|0);
  const matSisters  = matBlocked?0:(inp.matSisters|0);
  const uncles = (maleDesc||father||grandfather||fullBrothers||patBrothers||fullSisters||patSisters)?0:(inp.uncles|0);

  const sibCount = fullBrothers+fullSisters+patBrothers+patSisters;
  const matCount = matBrothers+matSisters;

  if(inp.grandfather>0 && father>0) out.blocked.push('الجد محجوب بالأب');
  if(inp.grandmother>0 && mother>0) out.blocked.push('الجدة محجوبة بالأم');
  if(inp.sons>0 && (inp.grandsons>0||inp.granddaughters>0)) out.blocked.push('أبناء الابن وبناته محجوبون بالابن');
  if((inp.fullBrothers||inp.fullSisters||inp.patBrothers||inp.patSisters) && maleDesc) out.blocked.push('الإخوة والأخوات محجوبون بالفرع الوارث الذكر');
  if((inp.fullBrothers||inp.fullSisters||inp.patBrothers||inp.patSisters) && (father || (inp.grandfather && school!=='jumhur'))) out.blocked.push('الإخوة والأخوات محجوبون بالأب أو الجد');

  if((inp.matBrothers||inp.matSisters) && (anyDesc||father||inp.grandfather)) out.blocked.push('الإخوة لأم محجوبون بالفرع الوارث أو بالأصل الذكر');
  if(inp.fullBrothers>0 && (inp.patBrothers||inp.patSisters)) out.blocked.push('الإخوة لأب محجوبون بالأخ الشقيق');
  if(inp.uncles && (maleDesc||father||inp.grandfather||sibCount)) out.blocked.push('الأعمام محجوبون');

  const fixed=[];   // {key,label,count,frac}
  function put(key,label,count,frac){ if(count>0 && frac.n>0) fixed.push({key,label,count,frac}); }

  /* الزوجية */
  if(husband) put('husband','الزوج',1, anyDesc?F(1,4):F(1,2));
  if(wives)   put('wives','الزوجات',wives, anyDesc?F(1,8):F(1,4));

  /* الأم */
  if(mother){
    let m;
    if(anyDesc || (sibCount+matCount)>=2) m=F(1,6);
    else m=F(1,3);
    /* العمريتان: زوج/زوجة + أب + أم، بدون فرع ولا إخوة */
    if(!anyDesc && (sibCount+matCount)<2 && (husband||wives) && (father||grandfather)){
      const sp = husband?F(1,2):F(1,4);
      m = mul(sub(F(1,1),sp), F(1,3));
      out.notes.push('العمرية: الأم تأخذ ثلث الباقي بعد نصيب الزوج/الزوجة');
    }
    put('mother','الأم',1,m);
  }
  if(grandmother) put('grandmother','الجدة',1,F(1,6));

  /* الأب والجد */
  if(father){
    if(maleDesc) put('father','الأب',1,F(1,6));
    else if(femaleDesc) put('father','الأب',1,F(1,6));
    else put('father','الأب',1,F(1,6)); /* مع الباقي عصبة — التفصيل تحت */
  }
  const jumhurJadd = (school==='jumhur' && grandfather>0 && !father && !maleDesc && (fullBrothers>0 || patBrothers>0));
  if(jumhurJadd) out.notes.push('مذهب الجمهور: الجد لا يحجب الإخوة، ويأخذ الأحظ له من المقاسمة أو ثلث الباقي أو السدس.');
  if(grandfather && !jumhurJadd){
    put('grandfather','الجد',1,F(1,6));
  }

  /* البنات */
  if(daughters>0 && sons===0){
    put('daughters','البنات',daughters, daughters===1?F(1,2):F(2,3));
  }
  /* بنات الابن */
  if(granddaughters>0 && grandsons===0 && sons===0){
    if(daughters===0) put('granddaughters','بنات الابن',granddaughters, granddaughters===1?F(1,2):F(2,3));
    else if(daughters===1) put('granddaughters','بنات الابن',granddaughters,F(1,6));
    else out.blocked.push('بنات الابن محجوبات ببنتين أو أكثر');
  }
  /* الأخوات الشقيقات */
  let sistersAsaba=false, patSistersAsaba=false;
  if(fullSisters>0 && fullBrothers===0){
    if(femaleDesc && sons===0){ sistersAsaba=true; }
    else put('fullSisters','الأخوات الشقيقات',fullSisters, fullSisters===1?F(1,2):F(2,3));
  }
  if(patSisters>0 && patBrothers===0){
    if(fullSisters>0){
      if(fullSisters===1 && !sistersAsaba) put('patSisters','الأخوات لأب',patSisters,F(1,6));
      else out.blocked.push('الأخوات لأب محجوبات باستكمال الثلثين');
    } else if(femaleDesc && sons===0){ patSistersAsaba=true; }
    else put('patSisters','الأخوات لأب',patSisters, patSisters===1?F(1,2):F(2,3));
  }
  /* الإخوة لأم */
  if(matCount>0){
    put('matSiblings','الإخوة لأم',matCount, matCount===1?F(1,6):F(1,3));
  }

  /* ---------- جمع الفروض + العول ---------- */
  let base0=1;
  fixed.forEach(f=>{ base0=lcm(base0,f.frac.d); });
  let sumNum0=0;
  fixed.forEach(f=>{ sumNum0+=Math.round(f.frac.n*base0/f.frac.d); });
  let total=F(0,1);
  fixed.forEach(f=>{ total=add(total,f.frac); });

  if(sumNum0>base0){
    out.awl={from:base0, to:sumNum0};
    fixed.forEach(f=>{ f.frac=mul(f.frac, div(F(1,1),total)); });
    out.notes.push('المسألة عالت من '+base0+' إلى '+sumNum0+' لأن مجموع الفروض زاد على واحد، فاتوزّعت بالنسبة.');
    total=F(1,1);
  }

  /* ---------- الباقي والعصبة ---------- */
  let resid = sub(F(1,1), total);
  const hasResid = cmp(resid,F(0,1))>0;

  function pushRow(key,label,count,frac,kind){
    if(frac.n===0) return;
    out.rows.push({key,label,count,frac,kind:kind||'فرض'});
  }
  fixed.forEach(f=>pushRow(f.key,f.label,f.count,f.frac,'فرض'));

  if(hasResid && jumhurJadd){
    /* ===== مذهب الجمهور: الجد مع الإخوة ===== */
    const brothers = fullBrothers>0 ? fullBrothers : patBrothers;
    const sisters  = fullBrothers>0 ? fullSisters  : patSisters;
    let best=null, bestLabel='';
    if(brothers>0){
      const parts = 2*(brothers+1) + sisters;          /* الجد كأخ ذكر */
      const q = mul(resid, F(2,parts));
      if(!best || cmp(q,best)>0){ best=q; bestLabel='المقاسمة (يعامل كأخ)'; }
    }
    const third = mul(resid, F(1,3));
    if(!best || cmp(third,best)>0){ best=third; bestLabel='ثلث الباقي'; }
    const sixth = F(1,6);
    if(cmp(sixth,best)>0){ best=sixth; bestLabel='السدس'; }
    pushRow('grandfather','الجد (مذهب الجمهور)',1,best,'فرض/تعصيب');
    const rest = sub(resid,best);
    if(cmp(rest,F(0,1))>0 && brothers+sisters>0){
      const parts2 = brothers*2 + sisters;
      const unit = div(rest, F(parts2,1));
      if(brothers>0) pushRow(fullBrothers>0?'fullBrothers':'patBrothers', fullBrothers>0?'الإخوة الأشقاء':'الإخوة لأب', brothers, mul(unit,F(brothers*2,1)),'تعصيب — ضعف الأنثى');
      if(sisters>0)  pushRow(fullBrothers>0?'fullSisters':'patSisters',  fullBrothers>0?'الأخوات الشقيقات':'الأخوات لأب', sisters, mul(unit,F(sisters,1)),'تعصيب');
    }
    out.notes.push('الجد أخذ الأحظ له: '+bestLabel+'.');
    resid=F(0,1);
  } else if(hasResid){
    let asabaKey=null, asabaLabel='', asabaMales=0, asabaFemales=0, asabaMode='ratio';
    if(sons>0){ asabaKey='sons'; asabaLabel='الأبناء والبنات (تعصيب)'; asabaMales=sons; asabaFemales=daughters; }
    else if(grandsons>0){ asabaKey='grandsons'; asabaLabel='أبناء الابن وبناته (تعصيب)'; asabaMales=grandsons; asabaFemales=granddaughters; }
    else if(father){ asabaKey='father'; asabaLabel='الأب (تعصيب)'; asabaMales=1; }
    else if(grandfather){ asabaKey='grandfather'; asabaLabel='الجد (تعصيب)'; asabaMales=1; }
    else if(fullBrothers>0){ asabaKey='fullBrothers'; asabaLabel='الإخوة والأخوات الأشقاء (تعصيب)'; asabaMales=fullBrothers; asabaFemales=fullSisters; }
    else if(fullSisters>0 && sistersAsaba){ asabaKey='fullSistersAsaba'; asabaLabel='الأخوات الشقيقات (عصبة مع الغير)'; asabaFemales=fullSisters; asabaMode='equal'; }
    else if(patBrothers>0){ asabaKey='patBrothers'; asabaLabel='الإخوة والأخوات لأب (تعصيب)'; asabaMales=patBrothers; asabaFemales=patSisters; }
    else if(patSisters>0 && patSistersAsaba){ asabaKey='patSistersAsaba'; asabaLabel='الأخوات لأب (عصبة مع الغير)'; asabaFemales=patSisters; asabaMode='equal'; }
    else if(uncles>0){ asabaKey='uncles'; asabaLabel='الأعمام (تعصيب)'; asabaMales=uncles; }

    if(asabaKey){
      const parts = asabaMode==='equal' ? (asabaFemales||asabaMales) : (asabaMales*2 + asabaFemales);
      const unit = div(resid, F(parts,1));
      const META={
        sons:['sons','الأبناء','daughters','البنات'],
        grandsons:['grandsons','أبناء الابن','granddaughters','بنات الابن'],
        father:['father','الأب',null,null],
        grandfather:['grandfather','الجد',null,null],
        fullBrothers:['fullBrothers','الإخوة الأشقاء','fullSisters','الأخوات الشقيقات'],
        patBrothers:['patBrothers','الإخوة لأب','patSisters','الأخوات لأب'],
        uncles:['uncles','الأعمام',null,null]
      };
      const mt=META[asabaKey]||[asabaKey,asabaLabel,null,null];
      if(asabaMode==='equal'){
        pushRow(mt[0],asabaLabel,parts,resid,'تعصيب');
      } else {
        if(asabaMales>0) pushRow(mt[0],mt[1],asabaMales,mul(unit,F(asabaMales*2,1)),'تعصيب — ضعف الأنثى');
        if(asabaFemales>0 && mt[2]) pushRow(mt[2],mt[3],asabaFemales,mul(unit,F(asabaFemales,1)),'تعصيب');
      }
      resid=F(0,1);
    } else {
      /* الرد: الباقي على أصحاب الفروض غير الزوجين */
      const eligible = fixed.filter(f=>f.key!=='husband'&&f.key!=='wives');
      const sumElig = eligible.reduce((a,f)=>add(a,f.frac),F(0,1));
      if(eligible.length && sumElig.n>0){
        out.radd=true;
        eligible.forEach(f=>{ f.frac=add(f.frac, mul(resid, div(f.frac,sumElig))); });
        out.notes.push('ردّ: الباقي اتوزّع على أصحاب الفروض (غير الزوجين) بنسبة فروضهم.');
        /* تحديث الصفوف */
        out.rows=[];
        fixed.forEach(f=>pushRow(f.key,f.label,f.count,f.frac,'فرض وردّ'));
        resid=F(0,1);
      } else {
        out.notes.push('الباقي مالوش وارث من العصبة — بيروح لذوي الأرحام أو بيت المال.');
      }
    }
  }

  /* دمج الصفوف المتكررة (زي الأب: فرض + تعصيب) */
  const merged=[];
  out.rows.forEach(r=>{
    const m=merged.find(x=>x.key===r.key);
    if(m){ m.frac=add(m.frac,r.frac); if(r.kind.indexOf('تعصيب')>-1) m.kind='فرض + تعصيب'; }
    else merged.push({key:r.key,label:r.label,count:r.count,frac:r.frac,kind:r.kind});
  });
  out.rows=merged.filter(r=>r.frac.n>0);

  /* أصل المسألة النهائي */
  let base=1;
  out.rows.forEach(r=>{ base=lcm(base,r.frac.d); });
  out.base=base;
  out.rows.forEach(r=>{
    r.den=base;
    r.num=Math.round(r.frac.n*base/r.frac.d);
    r.pct=r.frac.n/r.frac.d*100;
  });
  return out;
}

/* ---------- الواجهة ---------- */
const ST={school:'hanafi'};
function money(n){ return n.toLocaleString('en-US',{maximumFractionDigits:2}); }

function renderMawarith(){
  const box=document.getElementById('mwBox'); if(!box) return;
  if(!box.dataset.built){ box.dataset.built='1'; box.innerHTML=shell(); wire(); }
  paint();
}

function shell(){
  let groups={};
  FIELDS.forEach(f=>{ (groups[f.group]=groups[f.group]||[]).push(f); });
  let html='<div class="mw-dis">⚖️ الحساب ده <b>استرشادي</b> ومبني على قواعد الجمهور. القسمة الرسمية بتبقى عن طريق المحكمة أو عالم موثوق.</div>';
  html+='<div class="mw-group"><div class="mw-gtitle">مذهب مسألة الجد مع الإخوة</div>'
    +'<label style="display:flex;gap:8px;align-items:center;padding:7px 2px;font-size:.95rem"><input type="radio" name="mwSchool" value="hanafi" checked> الحنفية — الجد يحجب الإخوة</label>'
    +'<label style="display:flex;gap:8px;align-items:center;padding:7px 2px;font-size:.95rem"><input type="radio" name="mwSchool" value="jumhur"> الجمهور — الجد لا يحجب الإخوة ويقاسمهم</label>'
    +'<div class="mw-dis" style="margin-top:6px">الفرق باختصار: عند الحنفية الجد يحجب الإخوة فيأخذ الباقي لوحده. عند الجمهور الإخوة يرثون معه، والجد يأخذ الأحظ له من ثلاثة: المقاسمة (يعامل كأخ) أو ثلث الباقي أو السدس.</div></div>';
  html+='<div class="mw-amount"><label>قيمة التركة (ريال)</label><input id="mwAmount" type="number" inputmode="numeric" min="0" placeholder="مثال: 100000"></div>';
  Object.keys(groups).forEach(g=>{
    html+='<div class="mw-group"><div class="mw-gtitle">'+g+'</div>';
    groups[g].forEach(f=>{
      html+='<div class="mw-row"><span>'+f.label+'</span><span class="mw-ctl"><button class="mw-b" data-k="'+f.k+'" data-d="-1">−</button><b id="mw_'+f.k+'">0</b><button class="mw-b" data-k="'+f.k+'" data-d="1">+</button></span></div>';
    });
    html+='</div>';
  });
  html+='<button class="btn" id="mwGo" style="width:100%;margin-top:12px">احسب الميراث</button>';
  html+='<div id="mwOut"></div>';
  return html;
}

function wire(){
  document.querySelectorAll('.mw-b').forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.k, d=+b.dataset.d;
      const f=FIELDS.find(x=>x.k===k);
      ST[k]=Math.max(0,Math.min(f.max,(ST[k]|0)+d));
      document.getElementById('mw_'+k).textContent=ST[k];
    };
  });
  document.querySelectorAll('input[name="mwSchool"]').forEach(r=>{
    r.onchange=()=>{ ST.school=r.value; if(document.getElementById('mwOut').innerHTML) paint(true); };
  });
  document.getElementById('mwGo').onclick=()=>{ paint(true); };
}
function paint(show){
  const out=document.getElementById('mwOut'); if(!out) return;
  if(!show){ out.innerHTML=''; return; }
  const inp=Object.assign({},ST);
  if(!FIELDS.some(f=>(inp[f.k]|0)>0)){ out.innerHTML='<div class="mw-empty">حدد الورثة الأول.</div>'; return; }
  const amount=parseFloat(document.getElementById('mwAmount').value||'0')||0;
  const r=calc(inp);
  let h='<div class="mw-res"><div class="mw-rt">النتيجة</div>';
  if(r.awl) h+='<div class="mw-tag">عول: أصل المسألة '+r.awl.from+' ← '+r.awl.to+'</div>';
  if(r.radd) h+='<div class="mw-tag">ردّ: الباقي رجع لأصحاب الفروض</div>';
  r.rows.forEach(x=>{
    const amt=amount? money(amount*x.frac.n/x.frac.d)+' ريال':'';
    h+='<div class="mw-item"><div class="mw-it-name">'+x.label+(x.count>1?' ('+x.count+')':'')+' <span class="mw-kind">'+x.kind+'</span></div>'
      +'<div class="mw-it-val"><b>'+x.num+'/'+x.den+'</b><span>'+x.pct.toFixed(2)+'%</span>'+(amt?'<span>'+amt+'</span>':'')+'</div></div>';
  });
  if(r.blocked.length) h+='<div class="mw-notes"><b>حجب:</b><ul>'+r.blocked.map(b=>'<li>'+b+'</li>').join('')+'</ul></div>';
  if(r.notes.length) h+='<div class="mw-notes"><b>ملاحظات:</b><ul>'+r.notes.map(b=>'<li>'+b+'</li>').join('')+'</ul></div>';
  h+='<div class="mw-dis" style="margin-top:10px">راجع النتيجة مع عالم أو المحكمة قبل التنفيذ — الحالات النادرة (الجد مع الأخوات فقط، المشتركة، الحمل، الخنثى) ليها تفاصيل مش داخلة هنا.</div></div>';
  out.innerHTML=h;
}

window.MAWARITH={calc:calc,render:renderMawarith};

/* ربط الشاشة مع تنقل التطبيق */
document.addEventListener('DOMContentLoaded',()=>{
  const orig=window.show;
  if(typeof orig==='function'){
    window.show=function(v){ orig(v); if(v==='mawarith') renderMawarith(); };
  }
  const tile=document.querySelector('#moreTiles [data-view="mawarith"]');
  if(tile) tile.addEventListener('click',()=>renderMawarith());
});
})();
