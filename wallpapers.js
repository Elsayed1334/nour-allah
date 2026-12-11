/* 🖼️ خلفيات إسلامية — صور حقيقية بجودة عالية (Wikimedia Commons) */
(function(){
'use strict';
const $=s=>document.querySelector(s);

/* كل صورة: مصدرها وترخيصها وصاحبها مسجّلين هنا، ومكتوبين جوه التطبيق */
const WALL=[
 {id:'kaaba-01',t:'بيت الله الحرام',v:'إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا وَهُدًى لِّلْعَالَمِينَ',s:'آل عمران ٩٦',a:'مريم محمد الغلبان',l:'CC0',p:'https://commons.wikimedia.org/wiki/File:Masjid_al-Haram_2022.jpg'},
 {id:'hajj-02',t:'نداء الحج',v:'وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ',s:'الحج ٢٧',a:'Adli Wahid — تعديل: Basile Morin',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg'},
 {id:'tawaf-03',t:'الذكر والشكر',v:'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',s:'البقرة ١٥٢',a:'Basheer Olakara',l:'CC BY 2.0',p:'https://commons.wikimedia.org/wiki/File:Masjid_al-Haram,_Tawaf_20092012_1130PM_(8008466944).jpg'},
 {id:'nabawi-04',t:'بيوت الله',v:'فِي بُيُوتٍ أَذِنَ اللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ',s:'النور ٣٦',a:'Konevi',l:'CC0',p:'https://commons.wikimedia.org/wiki/File:Al-Masjid_An-Nabawi_(Bird%27s_Eye_View).jpg'},
 {id:'nabawi-05',t:'الصلاة على النبي',v:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ',s:'صلاة على النبي ﷺ',a:'Meshari Alawfi',l:'CC BY 4.0',p:'https://commons.wikimedia.org/wiki/File:Al-Masjid_an_Nabawi.jpg'},
 {id:'nabawi-06',t:'قريب مجيب',v:'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',s:'البقرة ١٨٦',a:'Aymanzaid2',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Al_Masjid_an_Nabawi_2.jpg'},
 {id:'aqsa-07',t:'المسجد الأقصى',v:'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى',s:'الإسراء ١',a:'براء',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Alaqsa_mosque_004.jpg'},
 {id:'qubba-08',t:'دعاء الدنيا والآخرة',v:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',s:'البقرة ٢٠١',a:'Godot13',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Jerusalem-2013(2)-Temple_Mount-Dome_of_the_Rock_(SE_exposure).jpg'},
 {id:'noor-09',t:'نور السماوات',v:'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',s:'النور ٣٥',a:'Ank Kumar',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Interior_of_Sultan_Ahmed_Mosque,_Istanbul,_Turkey_(Ank_Kumar)_01.jpg'},
 {id:'dhikr-10',t:'طمأنينة القلب',v:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',s:'الرعد ٢٨',a:'Aizads',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Badshahi_Mosque_in_the_evening.jpg'},
 {id:'yusr-11',t:'مع العسر يسر',v:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',s:'الشرح ٥',a:'Nariman9782',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Jame_Mosque_at_sunset.jpg'},
 {id:'tasbih-12',t:'تسبيح',v:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',s:'ذكر',a:'Bernard Gagnon',l:'CC BY-SA 4.0',p:'https://commons.wikimedia.org/wiki/File:Agha_Bozorg_mosque,_Kashan.jpg'}
];
WALL.forEach(w=>{ w.img='img/wall/'+w.id+'.webp'; w.thumb='img/wall/'+w.id+'-thumb.webp'; });

function toast(m){
  let t=$('#p2toast');
  if(!t){ t=document.createElement('div'); t.id='p2toast'; t.style.cssText='position:fixed;bottom:90px;right:16px;left:16px;background:#0e4636;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;z-index:999;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.4);transition:opacity .3s'; document.body.appendChild(t); }
  t.textContent=m; t.style.opacity='1'; t.style.display='block';
  clearTimeout(t._h); t._h=setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.style.display='none',350)},3200);
}

/* ---------- القسم ---------- */
function render(){
  const box=$('#wpBox'); if(!box) return;
  box.innerHTML=
    '<div class="radio-sub" style="margin-bottom:10px">١٢ خلفية بجودة عالية (١٠٨٠×١٩٢٠) — مساجد وبيوت الله، وعليها آيات وأدعية وأذكار. دوس على أي خلفية تشوفها بحجمها، وتنزّلها أو تشاركها.</div>'+
    '<div class="wp-grid" id="wpGrid">'+WALL.map((w,i)=>
      '<button class="wp-tile" data-i="'+i+'"><img src="'+w.thumb+'" alt="'+w.t+'" loading="lazy"><span class="wp-tile-cap">'+w.t+'</span></button>'
    ).join('')+'</div>'+
    '<details class="wp-credits"><summary>المصادر والحقوق</summary><div class="wp-credits-in">'+
      '<p>كل الصور من Wikimedia Commons بترخيص حر (CC0 أو CC BY أو CC BY-SA). التعديل: إضافة الآية والتنسيق. حقوق كل صورة لصاحبها المذكور:</p>'+
      WALL.map(w=>'<div class="wp-cr-row"><b>'+w.t+'</b> — '+w.a+' — <a href="'+w.p+'" target="_blank" rel="noopener">'+w.l+'</a></div>').join('')+
    '</div></details>';
  box.querySelectorAll('.wp-tile').forEach(b=>{ b.onclick=()=>open(+b.dataset.i); });
}

/* ---------- المعاينة ---------- */
function open(i){
  const w=WALL[i];
  let ov=$('#wpOv');
  if(!ov){ ov=document.createElement('div'); ov.id='wpOv'; ov.className='wp-ov'; document.body.appendChild(ov); }
  ov.innerHTML=
    '<div class="wp-ov-img"><img src="'+w.img+'" alt="'+w.t+'"></div>'+
    '<div class="wp-ov-info">'+
      '<div class="wp-ov-t">'+w.t+' <span class="wp-ov-s">'+w.s+'</span></div>'+
      '<div class="wp-ov-c">صورة: '+w.a+' — '+w.l+' (Wikimedia Commons)</div>'+
    '</div>'+
    '<div class="wp-ov-btns">'+
      '<button class="btn gold" id="wpDl">⬇ نزّلها</button>'+
      '<button class="btn" id="wpSh">📤 شارك</button>'+
      '<button class="btn ghost" id="wpClose">✕ إغلاق</button>'+
    '</div>';
  ov.classList.add('on'); document.body.style.overflow='hidden';
  $('#wpClose').onclick=close;
  $('#wpDl').onclick=()=>save(i);
  $('#wpSh').onclick=()=>share(i);
  ov.onclick=e=>{ if(e.target===ov) close(); };
}
function close(){
  const ov=$('#wpOv'); if(ov){ ov.classList.remove('on'); ov.innerHTML=''; }
  document.body.style.overflow='';
}

/* الصورة كاملة الجودة → JPEG 1080×1920 */
function fullJpeg(w){
  return new Promise((res,rej)=>{
    const im=new Image();
    im.onload=()=>{
      const c=document.createElement('canvas'); c.width=1080; c.height=1920;
      const g=c.getContext('2d');
      g.fillStyle='#000'; g.fillRect(0,0,1080,1920);
      g.drawImage(im,0,0,1080,1920);
      res(c.toDataURL('image/jpeg',0.94));
    };
    im.onerror=rej; im.src=w.img;
  });
}
async function save(i){
  const w=WALL[i]; const btn=$('#wpDl');
  try{
    const url=await fullJpeg(w); const b64=url.split(',')[1];
    const name='nour-allah-'+w.id+'.jpg';
    if(window.Android&&typeof Android.saveFileB64==='function'){
      Android.saveFileB64(name,b64,'image/jpeg');
    }else{
      const a=document.createElement('a'); a.href=url; a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
    }
    if(btn){ btn.textContent='✅ اتحفظت في الصور'; setTimeout(()=>{ btn.textContent='⬇ نزّلها'; },2600); }
    toast('اتحفظت في الاستوديو بجودة كاملة ١٠٨٠×١٩٢٠ ✅');
  }catch(e){ toast('تعذر الحفظ — جرّب تاني'); }
}
async function share(i){
  const w=WALL[i];
  try{
    const url=await fullJpeg(w);
    const blob=await (await fetch(url)).blob();
    const file=new File([blob],'nour-allah-'+w.id+'.jpg',{type:'image/jpeg'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file],title:w.t}); return; }
      catch(e){ if(e&&e.name==='AbortError') return; }
    }
    await save(i);
    toast('اتحفظت في الصور — تقدر تشاركها من الاستوديو');
  }catch(e){ toast('المشاركة مش متاحة هنا — نزّلها وشاركها من الاستوديو'); }
}

const _show=window.show;
window.show=function(v){ _show(v); if(v==='wallpapers') render(); };
})();
