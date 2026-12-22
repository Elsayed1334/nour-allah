import io, os

CSS = r'''
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#04120d}
.scr{position:relative;width:390px;height:693px;overflow:hidden;background-repeat:no-repeat;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><path d='M3 88V26C3 13 13 3 26 3h62' fill='none' stroke='%23c9a13f' stroke-width='2.6'/><path d='M12 88V32c0-11 9-20 20-20h56' fill='none' stroke='%23f0cf82' stroke-width='1.6'/><path d='M26 26c8 0 14 6 14 14' fill='none' stroke='%23ffe9a8' stroke-width='1.4'/><circle cx='26' cy='26' r='3' fill='%23ffe9a8'/><path d='M40 3c0 6 4 10 10 10' fill='none' stroke='%23f0cf82' stroke-width='1.2'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><path d='M3 88V26C3 13 13 3 26 3h62' fill='none' stroke='%23c9a13f' stroke-width='2.6'/><path d='M12 88V32c0-11 9-20 20-20h56' fill='none' stroke='%23f0cf82' stroke-width='1.6'/><path d='M26 26c8 0 14 6 14 14' fill='none' stroke='%23ffe9a8' stroke-width='1.4'/><circle cx='26' cy='26' r='3' fill='%23ffe9a8'/><path d='M40 3c0 6 4 10 10 10' fill='none' stroke='%23f0cf82' stroke-width='1.2'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><path d='M3 88V26C3 13 13 3 26 3h62' fill='none' stroke='%23c9a13f' stroke-width='2.6'/><path d='M12 88V32c0-11 9-20 20-20h56' fill='none' stroke='%23f0cf82' stroke-width='1.6'/><path d='M26 26c8 0 14 6 14 14' fill='none' stroke='%23ffe9a8' stroke-width='1.4'/><circle cx='26' cy='26' r='3' fill='%23ffe9a8'/><path d='M40 3c0 6 4 10 10 10' fill='none' stroke='%23f0cf82' stroke-width='1.2'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><path d='M3 88V26C3 13 13 3 26 3h62' fill='none' stroke='%23c9a13f' stroke-width='2.6'/><path d='M12 88V32c0-11 9-20 20-20h56' fill='none' stroke='%23f0cf82' stroke-width='1.6'/><path d='M26 26c8 0 14 6 14 14' fill='none' stroke='%23ffe9a8' stroke-width='1.4'/><circle cx='26' cy='26' r='3' fill='%23ffe9a8'/><path d='M40 3c0 6 4 10 10 10' fill='none' stroke='%23f0cf82' stroke-width='1.2'/></svg>");
  background-position:top 3px left 3px,top 3px right 3px,bottom 3px left 3px,bottom 3px right 3px;
  background-size:52px 52px;
     font-family:'Tajawal','Cairo',system-ui,sans-serif;direction:rtl}
.scr div,.scr p,.scr span,.scr b,.scr img{position:absolute}
.tiles>.tl,.tl b,.tl span,.tl svg{position:relative}
.bg{left:0;top:0;width:390px;height:693px;background-size:100% 100%;background-repeat:no-repeat}
.gd{background:linear-gradient(180deg,#fffbe6,#f2d585 28%,#d9b64a 60%,#9a7718);-webkit-background-clip:text;background-clip:text;color:transparent}
.glow{filter:drop-shadow(0 0 12px rgba(217,182,74,.65)) drop-shadow(0 2px 5px rgba(0,0,0,.95))}

/* ===== شاشة الرئيسية (العدّاد) ===== */
.topgear{left:26px;top:28px;width:44px;height:44px}
.topmoon{left:82px;top:28px;width:44px;height:44px}
.hijchip{left:212px;top:28px;width:150px;height:58px;border-radius:14px;
  background:rgba(6,46,26,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  border:1.2px solid rgba(219,182,74,.8);box-shadow:inset 0 0 0 1px rgba(255,245,200,.16),0 6px 14px rgba(0,0,0,.45)}
.hijchip .t{left:0;right:0;top:7px;text-align:center;font-size:9.5px;color:#cfe6d8;text-shadow:0 1px 5px rgba(0,0,0,.9)}
.hijchip .v{left:0;right:0;top:24px;text-align:center;font-size:12px;font-weight:900;color:#f7e6ae;text-shadow:0 1px 6px rgba(0,0,0,.9)}
.fullbtn{left:240px;top:90px;width:122px;height:26px;border-radius:14px;
  background:linear-gradient(180deg,rgba(255,251,230,.92),rgba(217,182,74,.92));border:1px solid #fffbe6;
  box-shadow:0 4px 10px rgba(0,0,0,.45)}
.fullbtn span{left:0;right:0;top:4px;text-align:center;font-size:10.5px;font-weight:900;color:#20180a}
.logochip{left:20px;top:84px;width:96px;height:46px;border-radius:12px;
  background:rgba(6,46,26,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  border:1.2px solid rgba(219,182,74,.75);box-shadow:0 5px 12px rgba(0,0,0,.45)}
.logochip b{right:8px;top:9px;font-size:12.5px;font-weight:900;color:#f7e6ae;text-shadow:0 1px 5px rgba(0,0,0,.9)}
.logochip span{right:8px;top:26px;font-size:8px;color:#cfe6d8}
.logochip img{left:6px;top:7px;width:32px;height:32px}

.cdn{left:0;top:104px;width:390px;height:140px;text-align:center;background:none}
.cdn .p{left:0;right:0;top:4px;font-size:21px;font-weight:900;color:#f7e6ae;
  text-shadow:0 0 26px rgba(0,0,0,1),0 0 12px rgba(0,0,0,1),0 3px 10px rgba(0,0,0,1),0 0 42px rgba(217,182,74,.6)}
.cdn .s{left:0;right:0;top:36px;font-size:9.5px;color:#e6f1e8;text-shadow:0 1px 7px rgba(0,0,0,.95)}
.cdn .big{left:0;right:0;top:44px;font-size:47px;font-weight:900;letter-spacing:5px;line-height:1.2;color:#ffe9a8;
  font-variant-numeric:tabular-nums;text-shadow:0 0 30px rgba(0,0,0,1),0 0 14px rgba(0,0,0,1),0 4px 12px rgba(0,0,0,1),0 0 46px rgba(217,182,74,.45)}
.cdn .f{left:0;right:0;top:96px;font-size:10px;color:#f0e3bb;text-shadow:0 1px 7px rgba(0,0,0,.95)}

.tiles{left:5px;top:362px;width:380px;height:63px;display:grid;grid-template-columns:repeat(5,1fr);gap:5px;direction:rtl}
.tl{border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  background:linear-gradient(165deg,rgba(12,58,42,.86),rgba(4,24,17,.92));
  border:1.2px solid rgba(219,182,74,.8);box-shadow:inset 0 0 0 1px rgba(255,245,200,.14),0 4px 12px rgba(0,0,0,.45)}
.tl.on{background:linear-gradient(165deg,#fffbe6,#f2d585 42%,#d9b64a 80%,#a8801d);border-color:#fffbe6;
  box-shadow:0 4px 16px rgba(217,182,74,.5)}
.tl svg{width:16px;height:16px;position:static}
.tl b{position:static;font-size:10.5px;font-weight:800;color:#f4ecd6;text-shadow:0 1px 5px rgba(0,0,0,.9)}
.tl span{position:static;font-size:11.5px;font-weight:900;color:#f7e6ae;font-variant-numeric:tabular-nums;text-shadow:0 1px 5px rgba(0,0,0,.9)}
.tl.on b,.tl.on span{color:#20180a;text-shadow:none}

.card{border-radius:16px;background-color:rgba(6,46,26,.62);
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M2.5 22V9C2.5 5 5 2.5 9 2.5h13' fill='none' stroke='%23e8c877' stroke-width='1.7'/><path d='M6.5 22V11c0-2.5 2-4.5 4.5-4.5h11' fill='none' stroke='%23f2d585' stroke-width='1'/><circle cx='9' cy='9' r='1.6' fill='%23ffe9a8'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M2.5 22V9C2.5 5 5 2.5 9 2.5h13' fill='none' stroke='%23e8c877' stroke-width='1.7'/><path d='M6.5 22V11c0-2.5 2-4.5 4.5-4.5h11' fill='none' stroke='%23f2d585' stroke-width='1'/><circle cx='9' cy='9' r='1.6' fill='%23ffe9a8'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M2.5 22V9C2.5 5 5 2.5 9 2.5h13' fill='none' stroke='%23e8c877' stroke-width='1.7'/><path d='M6.5 22V11c0-2.5 2-4.5 4.5-4.5h11' fill='none' stroke='%23f2d585' stroke-width='1'/><circle cx='9' cy='9' r='1.6' fill='%23ffe9a8'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M2.5 22V9C2.5 5 5 2.5 9 2.5h13' fill='none' stroke='%23e8c877' stroke-width='1.7'/><path d='M6.5 22V11c0-2.5 2-4.5 4.5-4.5h11' fill='none' stroke='%23f2d585' stroke-width='1'/><circle cx='9' cy='9' r='1.6' fill='%23ffe9a8'/></svg>");
  background-repeat:no-repeat;
  background-position:top 4px left 4px,top 4px right 4px,bottom 4px left 4px,bottom 4px right 4px;
  background-size:15px 15px;-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);
  border:1.4px solid rgba(219,182,74,.92);
  box-shadow:inset 0 0 0 1px rgba(255,245,200,.2),0 8px 18px rgba(0,0,0,.5)}
.card:before{content:"";position:absolute;inset:3px;border:1px solid rgba(217,182,74,.5);border-radius:13px}
.card .img{position:absolute;left:0;top:0;height:100%;border-radius:15px 0 0 15px;opacity:.95;
  -webkit-mask-image:linear-gradient(90deg,#000 50%,transparent 100%);mask-image:linear-gradient(90deg,#000 50%,transparent 100%)}
.card .t{left:0;right:8px;font-size:9.5px;color:#cfe6d8;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.95)}
.card .d{left:0;right:8px;font-size:26px;font-weight:900;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,.9)}
.card .m{left:0;right:8px;font-size:8.5px;color:#f0e3bb;text-align:center;line-height:1.45;text-shadow:0 1px 6px rgba(0,0,0,.95)}
.hj{left:5px;top:428px;width:187px;height:78px;padding-left:56px}
.hj .t{top:5px}.hj .d{top:18px;font-size:22px}.hj .m{top:46px;font-size:8px}
.qb{left:198px;top:428px;width:187px;height:78px}
.qb .t{top:6px;right:8px;left:48px}.qb .d{top:20px;right:8px;left:48px}.qb .m{top:56px;right:8px;left:48px}
.comp{left:8px;top:24px;width:38px;height:38px;border-radius:50%;
  background:radial-gradient(circle at 50% 40%,#0f3f2e,#051d15 70%);
  border:1.4px solid rgba(219,182,74,.9);box-shadow:inset 0 0 10px rgba(0,0,0,.6)}
.comp i{position:absolute;left:50%;top:50%;width:2px;height:14px;margin:-14px 0 0 -1px;
  background:linear-gradient(180deg,#fffbe6,#d9b64a);transform-origin:50% 100%;border-radius:1px}
.comp u{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:#d9b64a}
.ay{left:5px;top:508px;width:380px;height:46px;padding-left:72px;padding-right:44px}
.ay .img{width:66px}
.hj .img{width:50px}
.ay p{left:74px;right:44px;top:8px;font-size:10.5px;color:#f4ecd6;text-align:center;text-shadow:0 1px 7px rgba(0,0,0,.95)}
.ay span{left:74px;right:44px;top:30px;font-size:8px;color:#c9b06a;text-align:center}
.pb{width:26px;height:26px;border-radius:50%;right:8px;bottom:11px;
  background:linear-gradient(160deg,#fffbe6,#f2d585 40%,#d9b64a 78%,#a8801d);box-shadow:0 3px 10px rgba(0,0,0,.55)}
.pb:after{content:"";position:absolute;left:9px;top:7px;width:0;height:0;border-left:8px solid #20180a;
  border-top:5px solid transparent;border-bottom:5px solid transparent}
.nm2{left:5px;top:560px;width:187px;height:70px;padding-left:50px}
.nm2 .img{width:48px}
.nm2 .t{top:5px}.nm2 .a{top:16px;font-size:12.5px;font-weight:900;text-align:center;left:0;right:8px;text-shadow:0 2px 7px rgba(0,0,0,.9)}
.nm2 .b{top:44px;font-size:8px}
.az{left:198px;top:560px;width:187px;height:70px;padding-left:0}
.az .t{top:5px}.az .a{top:15px;font-size:8.8px;font-weight:800;text-align:center;left:8px;right:8px;line-height:1.45;color:#f7e6ae;text-shadow:0 2px 7px rgba(0,0,0,.9)}
.az .b{top:46px;font-size:8px}
.az .pb{right:6px;bottom:6px;width:22px;height:22px}
.az .pb:after{left:8px;top:6px;border-left:7px solid #20180a;border-top:4px solid transparent;border-bottom:4px solid transparent}


.cres{left:148px;top:16px;width:82px;height:82px;margin-left:-41px}
.nav{left:0;bottom:0;width:390px;height:60px;display:grid;grid-template-columns:repeat(5,1fr);
  background:linear-gradient(180deg,rgba(9,44,30,.96),rgba(3,18,12,.99));
  border-top:1.4px solid rgba(219,182,74,.9);box-shadow:0 -8px 20px rgba(0,0,0,.6)}
.nav>div{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.nav svg{position:relative;width:19px;height:19px}
.nav b{position:relative;font-size:9px;font-weight:800;color:#cfe6d8}
.nav .on b{color:#ffe9a8}
.nav .on:before{content:"";position:absolute;left:14%;right:14%;top:0;height:2.4px;border-radius:2px;
  background:linear-gradient(90deg,transparent,#ffe9a8,transparent)}


.lant{width:44px;height:126px;top:0;opacity:.95;filter:drop-shadow(0 0 14px rgba(255,214,120,.55))}
.lant.l{left:2px} .lant.r{right:2px}
.lant svg{position:relative;width:44px;height:126px}

/* ===== شاشة الأقسام ===== */
.hdrcover{left:0;top:0;width:390px;height:52px;background:linear-gradient(180deg,#04180f 0 80%,rgba(4,24,15,.95) 90%,rgba(4,24,15,0) 100%)}
'''

JS = '''<script>
function tick(){
  var now=new Date(), p=[[5,34],[12,12],[15,5],[17,24],[18,54]], next=null;
  for(var i=0;i<p.length;i++){var d=new Date(now);d.setHours(p[i][0],p[i][1],0,0);if(d>now){next=d;break;}}
  if(!next){next=new Date(now);next.setDate(next.getDate()+1);next.setHours(p[0][0],p[0][1],0,0);}
  var s=Math.floor((next-now)/1000), h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60;
  document.getElementById('cd').textContent=[h,m,x].map(function(v){return String(v).padStart(2,'0')}).join(':');
}
tick();setInterval(tick,1000);
</script>'''

def head(title, body):
    return f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>{body}</body></html>'''

GD = ('<defs><linearGradient id="ig" x1="0" y1="0" x2="0.3" y2="1">'
      '<stop offset="0" stop-color="#fffbe6"/><stop offset=".4" stop-color="#f2d585"/>'
      '<stop offset="1" stop-color="#a8801d"/></linearGradient></defs>')

def ic(inner):
    return '<svg viewBox="0 0 24 24">' + GD + inner + '</svg>'

ICO_MOON = ic('<path d="M16 3a9 9 0 100 18 7 7 0 010-18z" fill="url(#ig)"/>')
ICO_SUN  = ic('<circle cx="12" cy="12" r="5" fill="url(#ig)"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="url(#ig)" stroke-width="1.8" stroke-linecap="round"/>')
ICO_MASJ = ic('<path d="M12 5c2.6 0 4.4 2 4.4 4.4H7.6C7.6 7 9.4 5 12 5z" fill="url(#ig)"/><rect x="6.6" y="10.4" width="10.8" height="8.6" rx="1.2" fill="url(#ig)"/><path d="M4.4 19V11M19.6 19V11" stroke="url(#ig)" stroke-width="1.6" stroke-linecap="round"/><circle cx="4.4" cy="9.6" r="1.5" fill="url(#ig)"/><circle cx="19.6" cy="9.6" r="1.5" fill="url(#ig)"/>')
GEAR = ('<svg viewBox="0 0 48 48">' + GD + '<circle cx="24" cy="24" r="17" fill="none" stroke="url(#ig)" stroke-width="2.2"/>'
        '<circle cx="24" cy="24" r="7" fill="none" stroke="url(#ig)" stroke-width="2.2"/>'
        '<path d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.5 3.5M34.5 34.5L38 38M38 10l-3.5 3.5M13.5 34.5L10 38" stroke="url(#ig)" stroke-width="2.4" stroke-linecap="round"/></svg>')
MOONBIG = ('<svg viewBox="0 0 48 48">' + GD + '<path d="M32 6a18 18 0 100 36 14 14 0 010-36z" fill="url(#ig)"/>'
           '<circle cx="38" cy="14" r="2.2" fill="#fffbe6"/></svg>')
LOGO = ('<svg viewBox="0 0 48 48">' + GD + '<path d="M24 6c5 6 8 10 8 15H16c0-5 3-9 8-15z" fill="url(#ig)"/>'
        '<rect x="12" y="23" width="24" height="17" rx="3" fill="url(#ig)" opacity=".92"/><rect x="20" y="31" width="8" height="9" rx="4" fill="#082018"/>'
        '<circle cx="36" cy="12" r="3" fill="#fffbe6"/></svg>')

LAN = ("<svg viewBox='0 0 60 170'><path d='M30 0v34' stroke='%23d9b64a' stroke-width='2'/><circle cx='30' cy='38' r='4' fill='%23ffe9a8'/><path d='M18 46h24l-4 8H22z' fill='%23f0cf82'/><path d='M16 58h28l4 10v44l-4 10H16l-4-10V68z' fill='%23e0b95c' stroke='%23ffe9a8' stroke-width='1.4'/><path d='M22 66h16v44H22z' fill='%23fff3c4' opacity='.9'/><path d='M16 122h28l-3 8H19z' fill='%23f0cf82'/><circle cx='30' cy='136' r='4' fill='%23ffe9a8'/><path d='M30 140v14' stroke='%23d9b64a' stroke-width='2'/></svg>")
CRESC = ('<svg viewBox="0 0 64 64">' + GD +
         '<circle cx="26" cy="32" r="21" fill="url(#ig)"/><circle cx="37" cy="25" r="19" fill="#04150f"/>'
         '<circle cx="52" cy="14" r="2.8" fill="#fffbe6"/></svg>')
ICO_HOME = ic('<path d="M12 11l-8 7h3v10h10V18h-2v7h-3v-7H8v10H5V18H2z" fill="url(#ig)"/><path d="M4 12L12 5l8 7v2H4z" fill="url(#ig)"/>')
ICO_BOOK = ic('<path d="M12 5c-3-2-7-2-9-1v15c2-1 6-1 9 1 3-2 7-2 9-1V4c-2-1-6-1-9 1z" fill="none" stroke="url(#ig)" stroke-width="1.7"/><path d="M12 6v14" stroke="url(#ig)" stroke-width="1.4"/>')
ICO_BEAD = ic('<circle cx="12" cy="12" r="7.5" fill="none" stroke="url(#ig)" stroke-width="1.6"/><circle cx="12" cy="4.5" r="1.7" fill="url(#ig)"/><circle cx="19" cy="12" r="1.7" fill="url(#ig)"/><circle cx="12" cy="19.5" r="1.7" fill="url(#ig)"/><circle cx="5" cy="12" r="1.7" fill="url(#ig)"/><circle cx="17" cy="7" r="1.7" fill="url(#ig)"/><circle cx="7" cy="17" r="1.7" fill="url(#ig)"/>')
ICO_MORE = ic('<circle cx="6" cy="12" r="2" fill="url(#ig)"/><circle cx="12" cy="12" r="2" fill="url(#ig)"/><circle cx="18" cy="12" r="2" fill="url(#ig)"/>')

HOME = f'''<div class="scr"><div class="bg" style="background-image:url(bg4.jpg)"></div>
  <div class="topgear">{GEAR}</div>
  <div class="topmoon">{MOONBIG}</div>
  <div class="hijchip"><div class="t">التقويم الهجري</div><div class="v">١٣ رجب ١٤٤٨ هـ</div></div>
  <div class="fullbtn"><span>‹ النسخة الكاملة</span></div>
  <div class="logochip"><b>نور الله</b><span>تطبيق إسلامي</span><img src="logo.png"></div>

  <div class="lant l">{LAN}</div>
  <div class="lant r">{LAN}</div>

  <div class="cres">{CRESC}</div>

  <div class="cdn">
    <div class="p">الفجر</div>
    <div class="s">باقي على الأذان</div>
    <div class="big gd glow" id="cd">02:38:49</div>
    <div class="f">الأذان ٠٥:٣٤ — بتوقيت بريدة</div>
  </div>

  <div class="tiles">
    <div class="tl on">{ICO_MOON}<b>الفجر</b><span>05:34</span></div>
    <div class="tl">{ICO_SUN}<b>الظهر</b><span>12:12</span></div>
    <div class="tl">{ICO_SUN}<b>العصر</b><span>15:05</span></div>
    <div class="tl">{ICO_MASJ}<b>المغرب</b><span>17:24</span></div>
    <div class="tl">{ICO_MOON}<b>العشاء</b><span>18:54</span></div>
  </div>

  <div class="card hj">
    <img class="img" src="hj_img.png">
    <div class="t">التقويم الهجري</div><div class="d gd">١٣</div>
    <div class="m">رجب ١٤٤٨ هـ<br>الثلاثاء ٢٢ ديسمبر ٢٠٢٦</div>
  </div>

  <div class="card qb">
    <div class="comp"><i style="transform:rotate(196deg)"></i><u></u></div>
    <div class="t">اتجاه القبلة</div><div class="d gd">196°</div>
    <div class="m">باتجاه مكة المكرمة</div>
  </div>

  <div class="card ay">
    <img class="img" src="ay_img.png">
    <p>إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا</p>
    <span>سورة النساء — ١٠٣</span>
    <div class="pb"></div>
  </div>

  <div class="card nm2">
    <img class="img" src="nm_img.png">
    <div class="t">من أسماء الله الحسنى</div>
    <div class="a">اللطيف</div>
    <div class="b">يا لطيف ألطف بنا</div>
  </div>

  <div class="card az">
    <div class="t">أذكار المساء</div>
    <div class="a">سبحان الله وبحمده، سبحان الله العظيم</div>
    <div class="b">متفق عليه</div>
    <div class="pb"></div>
  </div>
  <div class="nav">
    <div class="on">{ICO_HOME}<b>الرئيسية</b></div>
    <div>{ICO_BOOK}<b>القرآن</b></div>
    <div>{ICO_MASJ}<b>المواقيت</b></div>
    <div>{ICO_BEAD}<b>الأذكار</b></div>
    <div>{ICO_MORE}<b>المزيد</b></div>
  </div>
</div>
''' + JS

SECTIONS = '''<div class="scr" style="background-image:url(sections_clean.jpg)">
  <div class="hdrcover"></div>
</div>'''

open('/tmp/np/index5.html','w',encoding='utf-8').write(head('نور الله — المواقيت', HOME))
open('/tmp/np/sections5.html','w',encoding='utf-8').write(head('نور الله — الأقسام', SECTIONS))
print('written')
