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
.bgfade{left:0;top:336px;width:390px;height:100px;background:linear-gradient(180deg,rgba(7,26,16,0) 0%,rgba(7,26,16,.35) 42%,rgba(7,26,16,.82) 72%,#071a10 100%);pointer-events:none}
.bg{left:0;top:0;width:390px;height:693px;background-size:100% 100%;background-repeat:no-repeat}
.gd{background:linear-gradient(180deg,#fffbe6,#f2d585 28%,#d9b64a 60%,#9a7718);-webkit-background-clip:text;background-clip:text;color:transparent}
.glow{filter:drop-shadow(0 0 12px rgba(217,182,74,.65)) drop-shadow(0 2px 5px rgba(0,0,0,.95))}

/* ===== شاشة الرئيسية (العدّاد) ===== */
.topgear{left:26px;top:28px;width:44px;height:44px}
.topmoon{left:82px;top:28px;width:44px;height:44px}
.hijchip{left:auto;right:132px;top:108px;width:172px;height:48px;background:none!important;border:none!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-radius:0;
  background:rgba(6,46,26,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  border:1.2px solid rgba(219,182,74,.8);box-shadow:inset 0 0 0 1px rgba(255,245,200,.16),0 6px 14px rgba(0,0,0,.45)}
.hijchip:before{content:"";position:absolute;left:-26px;top:-10px;right:-26px;bottom:-10px;border-radius:50%;background:radial-gradient(ellipse at 50% 50%,rgba(3,14,9,.66),rgba(3,14,9,.4) 55%,rgba(3,14,9,0) 80%);pointer-events:none}
.hijchip .t{left:0;right:0;top:0;text-align:right;font-size:12.5px;font-weight:800;color:#ffeec2;-webkit-text-stroke:0.5px #000;text-shadow:0 2px 4px rgba(0,0,0,1),0 0 9px rgba(0,0,0,1),0 0 16px rgba(0,0,0,.95)}
.hijchip .v{left:0;right:0;top:24px;text-align:right;font-size:11px;font-weight:900;color:#fff6d8;-webkit-text-stroke:0.55px #000;text-shadow:0 3px 6px rgba(0,0,0,1),0 0 10px rgba(0,0,0,1),0 0 20px rgba(0,0,0,.98),0 0 28px rgba(0,0,0,.9)}
.fullbtn{left:14px;top:28px;width:122px;height:26px;border-radius:14px;
  background:linear-gradient(180deg,rgba(255,251,230,.92),rgba(217,182,74,.92));border:1px solid #fffbe6;
  box-shadow:0 4px 10px rgba(0,0,0,.45)}
.fullbtn span{left:0;right:0;top:4px;text-align:center;font-size:10.5px;font-weight:900;color:#20180a}
.logochip{left:auto;right:14px;top:26px;width:114px;height:46px;border-radius:12px;
  background:rgba(14,96,52,.90);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  border:1.2px solid rgba(219,182,74,.75);box-shadow:0 5px 12px rgba(0,0,0,.45)}
.logochip b{right:46px;left:6px;top:9px;text-align:center;font-size:12.5px;font-weight:900;color:#f7e6ae;text-shadow:0 1px 5px rgba(0,0,0,.9)}
.logochip span{right:46px;left:6px;top:27px;text-align:center;font-size:8px;color:#cfe6d8}
.logochip img{left:auto;right:6px;top:6px;width:34px;height:34px;border-radius:9px}

.cdn{left:0;top:146px;width:390px;height:146px;text-align:center;background:none}
.cdn .p{left:0;right:0;top:4px;font-size:21px;font-weight:900;color:#ffeec2;-webkit-text-stroke:0.7px #000;
  text-shadow:0 2px 3px rgba(0,0,0,1),0 0 7px rgba(0,0,0,.95),0 1px 1px rgba(0,0,0,1)}
.cdn .s{left:0;right:0;top:47px;font-size:11px;font-weight:700;color:#ffffff;-webkit-text-stroke:0.45px #000;text-shadow:0 2px 3px rgba(0,0,0,1),0 0 6px rgba(0,0,0,.95)}
.cdn .big{left:0;right:0;top:54px;font-size:38px;font-weight:900;letter-spacing:3px;line-height:1.2;color:#ffe9a8;filter:none;
  font-variant-numeric:tabular-nums;text-shadow:0 3px 4px rgba(0,0,0,1),0 0 8px rgba(0,0,0,.95),0 1px 2px rgba(0,0,0,1)}
.cdn .f{left:0;right:0;top:104px;font-size:10.5px;font-weight:700;color:#ffe9a8;opacity:.95;text-shadow:0 2px 4px rgba(0,0,0,1),0 0 8px rgba(0,0,0,1),0 0 14px rgba(0,0,0,.85)}

.tiles{left:5px;top:400px;width:380px;height:66px}
.tiles>.tl{position:absolute!important;top:0;width:72px;height:66px}
.tiles>.tl:nth-of-type(1){left:313px}.tiles>.tl:nth-of-type(2){left:236px}.tiles>.tl:nth-of-type(3){left:159px}.tiles>.tl:nth-of-type(4){left:82px}.tiles>.tl:nth-of-type(5){left:5px}
.tl{border-radius:14px;display:flex!important;box-sizing:border-box;flex-direction:column;align-items:center;justify-content:center;gap:0;
  border:3px solid transparent;
  background-image:linear-gradient(165deg,rgba(20,107,58,.96),rgba(11,70,40,.97)),linear-gradient(135deg,#8a5a12,#ffd85e,#f7c53b,#fff3b0,#e0a92c,#8a5a12);
  background-origin:padding-box,border-box;background-clip:padding-box,border-box;
  background-repeat:no-repeat,no-repeat;
  box-shadow:inset 0 0 0 1px rgba(255,243,176,.8),0 5px 14px rgba(0,0,0,.5),0 0 14px rgba(255,200,90,.35)}
.tl:after{content:"";position:absolute;inset:1px;border-radius:10px;pointer-events:none;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><path d='M.8 9.6V3.2A2.4 2.4 0 013.2.8h6.4' fill='none' stroke='%23ffe9a8' stroke-width='1.5'/><circle cx='3.2' cy='3.2' r='1.1' fill='%23fffbe6'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><path d='M.8 9.6V3.2A2.4 2.4 0 013.2.8h6.4' fill='none' stroke='%23ffe9a8' stroke-width='1.5'/><circle cx='3.2' cy='3.2' r='1.1' fill='%23fffbe6'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><path d='M.8 9.6V3.2A2.4 2.4 0 013.2.8h6.4' fill='none' stroke='%23ffe9a8' stroke-width='1.5'/><circle cx='3.2' cy='3.2' r='1.1' fill='%23fffbe6'/></svg>"),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><path d='M.8 9.6V3.2A2.4 2.4 0 013.2.8h6.4' fill='none' stroke='%23ffe9a8' stroke-width='1.5'/><circle cx='3.2' cy='3.2' r='1.1' fill='%23fffbe6'/></svg>");background-repeat:no-repeat;
  background-position:top 0 left 0,top 0 right 0,bottom 0 left 0,bottom 0 right 0;background-size:9px 9px}
.tl.on{background-image:linear-gradient(165deg,#fffbe6,#f2d585 42%,#d9b64a 80%,#a8801d),linear-gradient(135deg,#8a5a12,#ffd85e,#f7c53b,#fff3b0,#e0a92c,#8a5a12);box-shadow:0 4px 16px rgba(217,182,74,.5),0 0 18px rgba(255,214,120,.55)}
  box-shadow:0 4px 16px rgba(217,182,74,.5)}
.tl svg{width:16px;height:16px;position:static}
.tl b{position:static;font-size:11.5px;font-weight:900;color:#f7efd8;text-shadow:0 1px 5px rgba(0,0,0,.9);line-height:1.15}
.tl span{position:static;font-size:13px;font-weight:900;color:#ffe9a8;font-variant-numeric:tabular-nums;text-shadow:0 1px 5px rgba(0,0,0,.9);line-height:1.15}
.tl.on b,.tl.on span{color:#123a26;text-shadow:none}.tl.on svg *{fill:#123a26!important;stroke:#123a26!important}

.card{border-radius:18px;border:8px solid transparent;
  background-image:linear-gradient(160deg,rgba(18,104,56,.96),rgba(9,62,36,.97)),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'><g fill='none' stroke='%23ffe9a8' stroke-width='.7' opacity='.62'><path d='M4 .5 7.5 4 4 7.5 .5 4z'/><path d='M1.3 1.3h5.4v5.4H1.3z'/><path d='M0 0l8 8M8 0L0 8' opacity='.4'/></g></svg>"),linear-gradient(135deg,#8a5a12,#ffd85e,#f7c53b,#fff3b0,#e0a92c,#8a5a12);
  background-origin:padding-box,border-box,border-box;
  background-clip:padding-box,border-box,border-box;
  background-repeat:no-repeat,repeat,no-repeat;
  background-size:auto,8px 8px,auto;
  -webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);
  box-shadow:inset 0 0 0 1.2px rgba(255,243,176,.92),inset 0 0 24px rgba(0,0,0,.4),0 8px 18px rgba(0,0,0,.55),0 0 18px rgba(255,200,90,.35)}
.card:before{content:"";position:absolute;inset:1px;border:1.2px solid rgba(255,243,176,.55);border-radius:11px}
.card .img{position:absolute;left:0;top:0;height:100%;border-radius:15px 0 0 15px;opacity:1;filter:brightness(1.42) saturate(1.12) contrast(1.04);
  -webkit-mask-image:linear-gradient(90deg,#000 68%,transparent 100%);mask-image:linear-gradient(90deg,#000 68%,transparent 100%)}
.card .t{left:0;right:20px;font-size:9.5px;color:#cfe6d8;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.95)}
.card .d{left:0;right:20px;font-size:26px;font-weight:900;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,.9)}
.card .m{left:0;right:20px;font-size:8.5px;color:#f0e3bb;text-align:center;line-height:1.45;text-shadow:0 1px 6px rgba(0,0,0,.95)}
.hj{left:5px;top:431px;width:187px;height:76px;padding-left:0}
.hj .t{display:none}.hj .d{top:9px;font-size:12.5px;white-space:nowrap;right:8px;left:60px;text-align:center}.hj .m{top:30px;font-size:7.6px;line-height:1.3;right:8px;left:60px;text-align:center}
.qb{left:198px;top:534px;width:187px;height:70px}
.qb .t{top:2px;right:20px;left:48px}.qb .d{top:14px;font-size:20px;right:20px;left:48px}.qb .m{top:38px;font-size:8px;right:20px;left:48px}
.comp{left:6px;top:13px;width:34px;height:34px;border-radius:50%;
  background:radial-gradient(circle at 50% 40%,#0f3f2e,#051d15 70%);
  border:1.4px solid rgba(219,182,74,.9);box-shadow:inset 0 0 10px rgba(0,0,0,.6)}
.comp i{position:absolute;left:50%;top:50%;width:2px;height:12px;margin:-12px 0 0 -1px;
  background:linear-gradient(180deg,#fffbe6,#d9b64a);transform-origin:50% 100%;border-radius:1px}
.comp u{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:#d9b64a}
.ay{left:5px;top:471px;width:380px;height:58px;padding-left:0;padding-right:0}
.ay .img{width:54px}
.hj .img{width:52px}
.ay p{left:56px;right:56px;top:4px;font-size:14px;font-weight:900;line-height:1.35;color:#fffbe8;text-align:center;text-shadow:0 1px 7px rgba(0,0,0,.95)}
.ay span{display:none}
.pb{width:22px;height:22px;border-radius:50%;right:8px;bottom:4px;
  background:linear-gradient(160deg,#fffbe6,#f2d585 40%,#d9b64a 78%,#a8801d);box-shadow:0 3px 10px rgba(0,0,0,.55)}
.pb:after{content:"";position:absolute;left:9px;top:7px;width:0;height:0;border-left:8px solid #20180a;
  border-top:5px solid transparent;border-bottom:5px solid transparent}
.nm2{left:5px;top:551px;width:187px;height:58px;padding-left:0}
.nm2 .img{width:38%;-webkit-mask-image:linear-gradient(90deg,#000 62%,transparent 100%);mask-image:linear-gradient(90deg,#000 62%,transparent 100%)}
.nm2 .t{top:6px;left:80px;right:10px}.nm2 .a{top:13px;font-size:12.5px;font-weight:900;text-align:center;left:80px;right:10px;color:#ffe9a8;text-shadow:0 2px 7px rgba(0,0,0,.9)}
.nm2 .b{top:28px;font-size:8.5px;color:#ffe9a8;opacity:.9;right:10px;left:80px;text-align:center}
.az{left:5px;top:534px;width:187px;height:70px;padding-left:0}
.az .t{top:4px;left:20px;right:20px}.az .a{top:14px;font-size:7.6px;font-weight:800;text-align:center;left:20px;right:34px;line-height:1.35;color:#f7e6ae;text-shadow:0 2px 7px rgba(0,0,0,.9);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-height:22px}
.az .b{top:36px;font-size:8.5px;color:#ffe9a8;opacity:.85;left:20px;right:40px}
.az .pb{right:6px;bottom:6px;width:22px;height:22px}
.az .pb:after{left:8px;top:6px;border-left:7px solid #20180a;border-top:4px solid transparent;border-bottom:4px solid transparent}


.cres{left:148px;top:16px;width:82px;height:82px;margin-left:-41px}
.nav{left:6px;bottom:6px;width:378px;height:58px;display:grid;grid-template-columns:repeat(5,1fr);
  border-radius:26px;border:8px solid transparent;
  background-image:linear-gradient(160deg,rgba(20,110,60,.93),rgba(9,62,36,.95)),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'><g fill='none' stroke='%23ffe9a8' stroke-width='.7' opacity='.62'><path d='M4 .5 7.5 4 4 7.5 .5 4z'/><path d='M1.3 1.3h5.4v5.4H1.3z'/><path d='M0 0l8 8M8 0L0 8' opacity='.4'/></g></svg>"),linear-gradient(135deg,#8a5a12,#ffd85e,#f7c53b,#fff3b0,#e0a92c,#8a5a12);
  background-origin:padding-box,border-box,border-box;
  background-clip:padding-box,border-box,border-box;
  background-repeat:no-repeat,repeat,no-repeat;
  background-size:auto,8px 8px,auto;
  -webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);
  box-shadow:inset 0 0 0 1.2px rgba(255,243,176,.9),inset 0 0 22px rgba(0,0,0,.5),0 -2px 18px rgba(0,0,0,.5),0 0 22px rgba(255,200,90,.35)}
.nav .nz{display:none}
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='26' height='9' viewBox='0 0 26 9'><path d='M0 4.5h26' stroke='%23f0cf82' stroke-width='.7' opacity='.8'/><path d='M13 0.9 17 4.5 13 8.1 9 4.5z' fill='none' stroke='%23ffe9a8' stroke-width='1'/><circle cx='0' cy='4.5' r='1.1' fill='%23f0cf82'/><circle cx='26' cy='4.5' r='1.1' fill='%23f0cf82'/></svg>");
  background-repeat:repeat-x;background-size:26px 9px}
.nav .nz.t{display:none}
.nav .nz.b{display:none}
.nav .co{display:none}
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M2.5 22V9C2.5 5 5 2.5 9 2.5h13' fill='none' stroke='%23f2d585' stroke-width='1.8'/><circle cx='9' cy='9' r='1.7' fill='%23ffe9a8'/></svg>");
  background-size:contain;background-repeat:no-repeat}
.nav .co.tl{left:7px;top:6px}
.nav .co.tr{right:7px;top:6px;transform:scaleX(-1)}
.nav .co.bl{left:7px;bottom:6px;transform:scaleY(-1)}
.nav .co.br{right:7px;bottom:6px;transform:scale(-1,-1)}
.nav>div{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;z-index:2}
.nav svg{position:relative;width:20px;height:20px}
.nav b{position:relative;font-size:9.5px;font-weight:900;color:#ffe9a8;text-shadow:0 1px 6px rgba(0,0,0,.9)}
.nav>div:after{content:"";position:absolute;left:-2px;top:15px;bottom:15px;width:1px;z-index:1;
  background:linear-gradient(180deg,transparent,rgba(242,213,133,.5) 30%,rgba(242,213,133,.5) 70%,transparent)}
.nav>div:first-of-type:after{display:none}
.nav .on{z-index:3;transform:translateY(-8px)}
.nav .on:before{content:"";position:absolute;left:50%;top:-17px;width:100px;height:70px;margin-left:-50px;border-radius:50%;
  background:radial-gradient(ellipse at 50% 26%,#fffef6,#fff2c8 18%,#ffe08a 34%,#f2d585 48%,#d9b64a 66%,#b0861f 84%,#8a5a12 100%);
  box-shadow:
    inset 0 0 0 1.6px rgba(138,90,18,.9),
    inset 0 0 0 2.8px rgba(255,236,176,.95),
    inset 0 0 0 4px rgba(120,78,12,.75),
    inset 0 -7px 14px rgba(150,104,18,.3),
    0 0 0 1.6px #ffd85e,
    0 0 0 2.8px #8a5a12,
    0 6px 16px rgba(0,0,0,.55),
    0 0 22px rgba(255,214,120,.55)}
.nav .on svg{width:22px;height:22px}
.nav .on svg *{fill:#123a26!important;stroke:#123a26!important}
.nav .on b{color:#123a26;text-shadow:none;font-size:10px}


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
ICO_FAJR = ic('<path d="M2 19h20" stroke="url(#ig)" stroke-width="2" stroke-linecap="round"/><path d="M7.2 19a4.8 4.8 0 019.6 0z" fill="url(#ig)"/><path d="M12 8.4v2.2M5.6 11l1.6 1.6M18.4 11l-1.6 1.6M2.6 15.6h2M19.4 15.6h2" stroke="url(#ig)" stroke-width="1.7" stroke-linecap="round"/>')
ICO_ISHA = ic('<path d="M20.6 13.4A8.7 8.7 0 1110.6 3.4a6.9 6.9 0 0010 10z" fill="url(#ig)"/><path d="M19.2 4.6l.85 2 2 .85-2 .85-.85 2-.85-2-2-.85 2-.85z" fill="url(#ig)"/>')
ICO_HOME = ic('<path d="M12 3.4 2.8 11.1h2.5v9.5h5.3v-5.4h2.8v5.4h5.3v-9.5h2.5z" fill="url(#ig)"/>')
ICO_BOOK = ic('<path d="M12 5c-3-2-7-2-9-1v15c2-1 6-1 9 1 3-2 7-2 9-1V4c-2-1-6-1-9 1z" fill="none" stroke="url(#ig)" stroke-width="1.7"/><path d="M12 6v14" stroke="url(#ig)" stroke-width="1.4"/>')
ICO_BEAD = ic('<circle cx="12" cy="12" r="7.5" fill="none" stroke="url(#ig)" stroke-width="1.6"/><circle cx="12" cy="4.5" r="1.7" fill="url(#ig)"/><circle cx="19" cy="12" r="1.7" fill="url(#ig)"/><circle cx="12" cy="19.5" r="1.7" fill="url(#ig)"/><circle cx="5" cy="12" r="1.7" fill="url(#ig)"/><circle cx="17" cy="7" r="1.7" fill="url(#ig)"/><circle cx="7" cy="17" r="1.7" fill="url(#ig)"/>')
ICO_MORE = ic('<circle cx="6" cy="12" r="2" fill="url(#ig)"/><circle cx="12" cy="12" r="2" fill="url(#ig)"/><circle cx="18" cy="12" r="2" fill="url(#ig)"/>')

HOME = f'''<div class="scr"><div class="bg" style="background-image:url(bg7.jpg)"></div>
  <div class="bgfade"></div>
  <div class="topgear">{GEAR}</div>
  <div class="topmoon">{MOONBIG}</div>
  <div class="hijchip"><div class="t">١٣ رجب ١٤٤٨ هـ</div><div class="v">الثلاثاء ٢٢ ديسمبر ٢٠٢٦</div></div>
  <div class="logochip"><b>نور الله</b><span>تطبيق إسلامي</span><img src="logo_sq.png"></div>



  <div class="cdn">
    <div class="p">الفجر</div>
    <div class="s">باقي على الأذان</div>
    <div class="big gd glow" id="cd">02:38:49</div>
    <div class="f">الأذان ٠٥:٣٤ — بتوقيت بريدة</div>
  </div>

  <div class="tiles">
    <div class="tl on">{ICO_FAJR}<b>الفجر</b><span>05:34</span></div>
    <div class="tl">{ICO_SUN}<b>الظهر</b><span>12:12</span></div>
    <div class="tl">{ICO_SUN}<b>العصر</b><span>15:05</span></div>
    <div class="tl">{ICO_MASJ}<b>المغرب</b><span>17:24</span></div>
    <div class="tl">{ICO_ISHA}<b>العشاء</b><span>18:54</span></div>
  </div>

  <div class="card qb">
    <div class="comp"><i style="transform:rotate(196deg)"></i><u></u></div>
    <div class="t">اتجاه القبلة</div><div class="d gd">196°</div>
    <div class="m">باتجاه مكة المكرمة</div>
  </div>

  <div class="card ay">
    <img class="img" src="ay_img.png">
    <p>إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا</p>
    <div class="pb"></div>
  </div>

  <div class="card az">
    <div class="t">أذكار المساء</div>
    <div class="a">سبحان الله وبحمده، سبحان الله العظيم</div>
    <div class="b">متفق عليه</div>
    <div class="pb"></div>
  </div>
  <div class="nav">
    <i class="nz t"></i><i class="nz b"></i>
    <div>{ICO_HOME}<b>الرئيسية</b></div>
    <div>{ICO_BOOK}<b>القرآن</b></div>
    <div class="on">{ICO_MASJ}<b>المواقيت</b></div>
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
