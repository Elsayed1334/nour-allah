import io, os

CSS = r'''
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#04120d}
.scr{position:relative;width:390px;height:693px;overflow:hidden;font-family:'Tajawal','Cairo',system-ui,sans-serif;
     background-size:100% 100%;background-repeat:no-repeat}
.scr *{position:absolute}
.gd{background:linear-gradient(180deg,#fffbe6,#f2d585 30%,#d9b64a 62%,#9a7718);-webkit-background-clip:text;background-clip:text;color:transparent}

/* ================= HOME ================= */
.hdrcover{left:0;top:0;width:390px;height:58px;background:linear-gradient(180deg,#04180f 0 78%,rgba(4,24,15,.95) 90%,rgba(4,24,15,0) 100%)}
.hdrr{right:0;top:34px;width:210px;height:70px;background:linear-gradient(180deg,#062016 0 74%,rgba(6,32,22,.95) 88%,rgba(6,32,22,0) 100%)}

/* ================= TIMES ================= */
.tbar{left:0;top:0;width:390px;height:36px;background:#04170f;z-index:6;
  border-bottom:1.4px solid rgba(219,182,74,.55);display:flex;align-items:center;justify-content:center}
.tbar span{position:relative;font-size:13px;font-weight:800;color:#f2d585}

.minihij{left:236px;top:26px;width:150px;height:60px;border-radius:13px;
  background:rgba(6,46,26,.70);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1.1px solid rgba(219,182,74,.75);
  box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,245,200,.18);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.minihij .t{position:relative;font-size:9.5px;color:#bfe0cc;font-weight:700}
.minihij .v{position:relative;font-size:11px;color:#f7e6ae;font-weight:900}

.cd{left:16px;top:130px;width:358px;height:94px;border-radius:20px;padding:7px 10px 9px;text-align:center;
  background:rgba(6,46,26,.70);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1.2px solid rgba(219,182,74,.8);
  box-shadow:0 10px 26px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,245,200,.22),inset 0 0 26px rgba(0,0,0,.45)}
.cd:before{content:"";position:absolute;inset:5px;border:1px solid rgba(217,182,74,.4);border-radius:14px}
.cd .p{position:relative;font-size:15px;font-weight:900;color:#f7e6ae}
.cd .s{position:relative;font-size:9px;color:#bfe0cc}
.cd .big{position:relative;font-size:32px;font-weight:900;letter-spacing:2px;line-height:1.12;font-variant-numeric:tabular-nums}
.cd .f{position:relative;font-size:9px;color:#e8d9a8}

.tiles{left:5px;top:374px;width:380px;height:63px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;direction:rtl}
.tl{position:relative;border-radius:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  background:rgba(6,46,26,.70);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);border:1.1px solid rgba(219,182,74,.7);
  box-shadow:inset 0 0 0 1px rgba(255,245,200,.12),inset 0 0 14px rgba(0,0,0,.45)}
.tl.on{background:linear-gradient(160deg,#fffbe6,#f2d585 40%,#d9b64a 78%,#a8801d);border-color:#fffbe6;
  box-shadow:0 4px 14px rgba(217,182,74,.45)}
.tl b{text-shadow:0 1px 6px rgba(0,0,0,.95);position:relative;font-size:10.5px;font-weight:800;color:#f4ecd6}
.tl span{position:relative;font-size:11px;font-weight:900;color:#f7e6ae;font-variant-numeric:tabular-nums}
.tl.on b,.tl.on span{color:#20180a}
.tl svg{position:relative;width:15px;height:15px}

.card{position:absolute;border-radius:16px;background:rgba(6,46,26,.70);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  border:1.2px solid rgba(219,182,74,.82);
  box-shadow:0 8px 18px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,245,200,.22),inset 0 0 22px rgba(0,0,0,.4)}
.card *{text-shadow:0 1px 7px rgba(0,0,0,.95),0 0 3px rgba(0,0,0,.8)}
.card:before{content:"";position:absolute;inset:4px;border:1px solid rgba(217,182,74,.42);border-radius:11px;pointer-events:none}
.card .cic{position:absolute;width:20px;height:20px;left:7px;top:6px;opacity:.95;filter:drop-shadow(0 2px 4px rgba(0,0,0,.6))}
.card .pb{position:absolute;right:7px;bottom:7px;width:27px;height:27px;border-radius:50%;
  background:linear-gradient(160deg,#fffbe6,#f2d585 40%,#d9b64a 78%,#a8801d);
  box-shadow:0 3px 10px rgba(0,0,0,.55),inset 0 -1px 4px rgba(0,0,0,.3);
  display:flex;align-items:center;justify-content:center}
.card .pb:after{content:"";position:absolute;width:0;height:0;border-left:8px solid #20180a;
  border-top:5px solid transparent;border-bottom:5px solid transparent;margin-right:2px}

.hj{left:5px;top:444px;width:187px;height:82px;padding:6px 8px;text-align:center}
.hj .t{position:relative;font-size:9.5px;color:#bfe0cc;font-weight:700}
.hj .d{position:relative;font-size:25px;font-weight:900;line-height:1.05}
.hj .m{position:relative;font-size:8.5px;color:#e8d9a8;margin-top:2px;line-height:1.4}
.qb{left:198px;top:444px;width:187px;height:82px;padding:6px 8px;text-align:center}
.qb .t{position:relative;font-size:9.5px;color:#bfe0cc;font-weight:700}
.qb .d{position:relative;font-size:25px;font-weight:900;line-height:1.05}
.qb .m{position:relative;font-size:8.5px;color:#e8d9a8;margin-top:1px}
.comp{position:absolute;left:6px;top:26px;width:40px;height:40px;border-radius:50%;
  background:radial-gradient(circle at 50% 40%,#0f3f2e,#051d15 70%);
  border:1.6px solid rgba(219,182,74,.9);box-shadow:inset 0 0 10px rgba(0,0,0,.6)}
.comp i{position:absolute;left:50%;top:50%;width:2px;height:15px;margin:-15px 0 0 -1px;
  background:linear-gradient(180deg,#fffbe6,#d9b64a);transform-origin:50% 100%;border-radius:1px}
.comp u{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:#d9b64a}
.ay{left:5px;top:541px;width:380px;height:50px;padding:5px 46px 5px 44px;text-align:center;
  display:flex;flex-direction:column;justify-content:center}
.ay p{position:relative;font-size:10.5px;color:#f4ecd6;line-height:1.45}
.ay span{position:relative;font-size:8px;color:#c9b06a;margin-top:1px}
.ay .bk{position:absolute;left:8px;top:9px;width:30px;height:30px}
.ay .pb{width:26px;height:26px;right:8px;bottom:11px}
.nm2{left:5px;top:596px;width:187px;height:72px;padding:6px 9px;text-align:center}
.nm2 .t{position:relative;font-size:9px;color:#bfe0cc}
.nm2 .a{position:relative;font-size:14px;font-weight:900;color:#f7e6ae;margin-top:1px}
.nm2 .b{position:relative;font-size:9px;color:#e8d9a8;margin-top:1px;line-height:1.4}
.az{left:198px;top:596px;width:187px;height:72px;padding:6px 9px;text-align:center}
.az .t{position:relative;font-size:9px;color:#bfe0cc}
.az .a{position:relative;font-size:10px;font-weight:800;color:#f7e6ae;margin-top:2px;line-height:1.45}
.az .b{position:relative;font-size:8px;color:#c9b06a;margin-top:1px}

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

HOME = '''<div class="scr" style="background-image:url(home_ref2.jpg)">
  <div class="hdrcover"></div>
</div>'''

# ---- gold icons ----
def svg(inner, vb='0 0 24 24'):
    return ('<svg class="cic" viewBox="' + vb + '"><defs><linearGradient id="ig" x1="0" y1="0" x2="0.3" y2="1">'
            '<stop offset="0" stop-color="#fffbe6"/><stop offset=".4" stop-color="#f2d585"/>'
            '<stop offset="1" stop-color="#a8801d"/></linearGradient></defs>' + inner + '</svg>')

ICO_CAL = svg('<rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="url(#ig)" stroke-width="1.8"/>'
              '<path d="M3 9h18M8 3v4M16 3v4" stroke="url(#ig)" stroke-width="1.8" stroke-linecap="round"/>'
              '<rect x="7" y="12" width="4" height="4" rx="1" fill="url(#ig)"/>')
ICO_STAR = svg('<path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z" fill="url(#ig)"/>')
ICO_BEAD = svg('<circle cx="12" cy="10" r="7" fill="none" stroke="url(#ig)" stroke-width="2.2" stroke-dasharray="3 2.4"/>'
               '<path d="M12 17v4" stroke="url(#ig)" stroke-width="1.8"/><circle cx="12" cy="22" r="2" fill="url(#ig)"/>')
ICO_BOOK = ('<svg class="bk" viewBox="0 0 40 40"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0.4" y2="1">'
            '<stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f2d585"/>'
            '<stop offset="1" stop-color="#9a7718"/></linearGradient></defs>'
            '<path d="M20 9c-4-2.4-9-2.4-13-1v22c4-1.4 9-1.4 13 1 4-2.4 9-2.4 13-1V8c-4-1.4-9-1.4-13 1z" fill="url(#bg1)"/>'
            '<path d="M20 9v22" stroke="#6b5010" stroke-width="1.6"/>'
            '<path d="M11 14h5M11 18h5M24 14h5M24 18h5" stroke="#6b5010" stroke-width="1.3" stroke-linecap="round"/></svg>')

def sun(fill='url(#ig)'):
    return ('<svg viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="0" x2="0.3" y2="1">'
            '<stop offset="0" stop-color="#fffbe6"/><stop offset=".4" stop-color="#f2d585"/>'
            '<stop offset="1" stop-color="#a8801d"/></linearGradient></defs>'
            '<circle cx="12" cy="12" r="5" fill="' + fill + '"/>'
            '<path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="url(#ig)" stroke-width="1.8" stroke-linecap="round"/></svg>')

ICO_MOON = ('<svg viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="0" x2="0.3" y2="1">'
            '<stop offset="0" stop-color="#fffbe6"/><stop offset=".4" stop-color="#f2d585"/>'
            '<stop offset="1" stop-color="#a8801d"/></linearGradient></defs>'
            '<path d="M16 3a9 9 0 100 18 7 7 0 010-18z" fill="url(#ig)"/></svg>')
ICO_SET = ('<svg viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="0" x2="0.3" y2="1">'
           '<stop offset="0" stop-color="#fffbe6"/><stop offset=".4" stop-color="#f2d585"/>'
           '<stop offset="1" stop-color="#a8801d"/></linearGradient></defs>'
           '<path d="M12 5c2.6 0 4.4 2 4.4 4.4H7.6C7.6 7 9.4 5 12 5z" fill="url(#ig)"/>'
           '<rect x="6.6" y="10.4" width="10.8" height="8.6" rx="1.2" fill="url(#ig)"/>'
           '<path d="M12 19v2" stroke="url(#ig)" stroke-width="1.8"/>'
           '<path d="M4.4 19V11M19.6 19V11" stroke="url(#ig)" stroke-width="1.6" stroke-linecap="round"/>'
           '<circle cx="4.4" cy="9.6" r="1.5" fill="url(#ig)"/><circle cx="19.6" cy="9.6" r="1.5" fill="url(#ig)"/></svg>')

TIMES = f'''<div class="scr" style="background-image:url(times_ref.jpg)">
  <div class="tbar"><span>مواقيت الصلاة</span></div>
  <div class="hdrr"></div>

  <div class="cd">
    <div class="p">الفجر</div>
    <div class="s">باقي على الأذان</div>
    <div class="big gd" id="cd">02:38:49</div>
    <div class="f">الأذان ٠٥:٣٤ — بتوقيت بريدة</div>
  </div>

  <div class="tiles">
    <div class="tl on">{ICO_MOON}<b>الفجر</b><span>05:34</span></div>
    <div class="tl">{sun()}<b>الظهر</b><span>12:12</span></div>
    <div class="tl">{sun()}<b>العصر</b><span>15:05</span></div>
    <div class="tl">{ICO_SET}<b>المغرب</b><span>17:24</span></div>
    <div class="tl">{ICO_MOON}<b>العشاء</b><span>18:54</span></div>
  </div>

  <div class="card hj">
    {ICO_CAL}
    <div class="t">التقويم الهجري</div>
    <div class="d gd">١٣</div>
    <div class="m">رجب ١٤٤٨ هـ<br>الثلاثاء ٢٢ ديسمبر ٢٠٢٦</div>
  </div>

  <div class="card qb">
    <div class="comp"><i style="transform:rotate(196deg)"></i><u></u></div>
    <div class="t">اتجاه القبلة</div>
    <div class="d gd">196°</div>
    <div class="m">باتجاه مكة المكرمة</div>
  </div>

  <div class="card ay">
    {ICO_BOOK}
    <p>إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا</p>
    <span>سورة النساء — ١٠٣</span>
    <div class="pb"></div>
  </div>

  <div class="card nm2">
    {ICO_STAR}
    <div class="t">من أسماء الله الحسنى</div>
    <div class="a">اللطيف</div>
    <div class="b">يا لطيف ألطف بنا</div>
  </div>

  <div class="card az">
    {ICO_BEAD}
    <div class="t">أذكار المساء</div>
    <div class="a">سبحان الله وبحمده، سبحان الله العظيم</div>
    <div class="b">متفق عليه</div>
    <div class="pb"></div>
  </div>
</div>
''' + JS

open('/tmp/np/sections3.html','w',encoding='utf-8').write(head('نور الله — الأقسام', HOME))
open('/tmp/np/index3.html','w',encoding='utf-8').write(head('نور الله — المواقيت', TIMES))
print('written')
