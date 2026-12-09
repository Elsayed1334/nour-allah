/* 🖼️ خلفيات إسلامية — تتولد على الجهاز وتنزل بجودة الموبايل */
(function(){
const $=s=>document.querySelector(s);
const THEMES=[
 {n:'ليل هادي',bg:['#0b1220','#1b2a4a'],fg:'#e9d8a6'},
 {n:'ذهبي ملكي',bg:['#1a1408','#3d2f10'],fg:'#f0d48a'},
 {n:'أخضر مسجد',bg:['#06231c','#0f4a38'],fg:'#d9f2e6'},
 {n:'بنفسجي',bg:['#1b1030','#3b2260'],fg:'#efe0ff'},
 {n:'أزرق فاتح',bg:['#0e2a43','#1c5b8a'],fg:'#e6f4ff'},
 {n:'ترابي',bg:['#2a1c14','#5a3d2b'],fg:'#ffe8d1'},
 {n:'رمادي أنيق',bg:['#111318','#2c313a'],fg:'#e8eaee'},
 {n:'أحمر داكن',bg:['#210a0e','#4d1520'],fg:'#ffd9df'}
];
const TEXTS=[
 {t:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',s:'الرعد ٢٨'},
 {t:'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',s:'الطلاق ٣'},
 {t:'إِنَّ مَعَ الْعُسْرِ يُسْرًا',s:'الشرح ٦'},
 {t:'رَبِّ زِدْنِي عِلْمًا',s:'طه ١١٤'},
 {t:'حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيل',s:'ذكر'},
 {t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',s:'ذكر'},
 {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّد',s:'صلاة'}
];
let theme=0, text=0;
function preview(){
  const c=$('#wpCanvas'); if(!c) return;
  const W=540,H=960; c.width=W; c.height=H;
  const g=c.getContext('2d'); const th=THEMES[theme];
  const grd=g.createLinearGradient(0,0,W,H); grd.addColorStop(0,th.bg[0]); grd.addColorStop(1,th.bg[1]);
  g.fillStyle=grd; g.fillRect(0,0,W,H);
  /* زخرفة: دوائر خفيفة */
  g.globalAlpha=.08; g.strokeStyle=th.fg; g.lineWidth=1.5;
  for(let i=0;i<7;i++){ g.beginPath(); g.arc(W/2,H*0.42,(i+1)*W*0.11,0,Math.PI*2); g.stroke(); }
  g.globalAlpha=1;
  g.textAlign='center'; g.fillStyle=th.fg;
  g.font='bold 30px "Amiri Quran", "Cairo", serif';
  const words=TEXTS[text].t.split(' '); const lines=[]; let line='';
  words.forEach(w=>{ const test=line?line+' '+w:w; if(g.measureText(test).width>W-90){ lines.push(line); line=w; } else line=test; });
  if(line) lines.push(line);
  const startY=H*0.40-(lines.length-1)*24;
  lines.forEach((l,i)=>{ g.fillText(l,W/2,startY+i*56); });
  g.font='20px "Cairo", sans-serif'; g.globalAlpha=.8;
  g.fillText('﴿ '+TEXTS[text].s+' ﴾',W/2,startY+lines.length*56+18);
  g.globalAlpha=.55; g.font='16px "Cairo", sans-serif';
  g.fillText('نور الله',W/2,H-70);
}
function render(){
  const box=$('#wpBox'); if(!box) return;
  box.innerHTML='<div class="radio-sub" style="margin-bottom:8px">اختار التصميم والآية، ونزّلها بجودة عالية</div>'+
    '<canvas id="wpCanvas" style="width:100%;max-width:300px;display:block;margin:0 auto 12px;border-radius:14px"></canvas>'+
    '<div class="chips" id="wpThemes" style="margin-bottom:8px"></div>'+
    '<div class="chips" id="wpTexts" style="margin-bottom:12px"></div>'+
    '<button class="btn gold" id="wpDl" style="width:100%">⬇ نزّل الخلفية</button>';
  $('#wpThemes').innerHTML=THEMES.map((t,i)=>'<button class="chip'+(i===theme?' on':'')+'" data-i="'+i+'">'+t.n+'</button>').join('');
  $('#wpTexts').innerHTML=TEXTS.map((t,i)=>'<button class="chip'+(i===text?' on':'')+'" data-t="'+i+'">'+t.s+'</button>').join('');
  box.querySelectorAll('#wpThemes .chip').forEach(ch=>{ ch.onclick=()=>{ theme=+ch.dataset.i; render(); }; });
  box.querySelectorAll('#wpTexts .chip').forEach(ch=>{ ch.onclick=()=>{ text=+ch.dataset.t; render(); }; });
  $('#wpDl').onclick=download;
  preview();
}
function download(){
  const src=$('#wpCanvas'); if(!src) return;
  const W=1080,H=1920; const c=document.createElement('canvas'); c.width=W; c.height=H;
  c.getContext('2d').drawImage(src,0,0,W,H);
  c.toBlob(b=>{
    const a=document.createElement('a'); a.href=URL.createObjectURL(b);
    a.download='nour-allah-wallpaper-'+Date.now()+'.png'; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },800);
    const btn=$('#wpDl'); if(btn){ btn.textContent='✅ اتنزلت — جرّب تصميم تاني'; setTimeout(()=>{ btn.textContent='⬇ نزّل الخلفية'; },2500); }
  },'image/png');
}
const _show=window.show;
window.show=function(v){ _show(v); if(v==='wallpapers') render(); };
})();
