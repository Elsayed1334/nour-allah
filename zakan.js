/* =====================================================================
   نور الله — طبقة واجهة «زكن»: العدّاد الدائري، شريط المواقيت،
   أيقونات 3D، دعاء اليوم، أزرار النسخ/المشاركة/الحفظ.
   الشكل فقط — كل الوظائف الأصلية زي ما هي.
   ===================================================================== */
(function () {
  'use strict';
  var doc = document;
  var LANG = (function () { try { return localStorage.getItem('zakan_lang') || 'ar'; } catch (e) { return 'ar'; } })();

  /* ---------- أدوات ---------- */
  function icon(id, cls) {
    return '<svg viewBox="0 0 48 48" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '><use href="#zi-' + id + '"/></svg>';
  }
  function el(id) { return doc.getElementById(id); }
  function timingsNow() { try { if (typeof timings !== 'undefined' && timings) return timings; } catch (e) {} return null; }
  function nextNow() { try { if (typeof nextPrayer === 'function') return nextPrayer(); } catch (e) {} return null; }
  function toDate(t) { var p = String(t).split(':').map(Number); var d = new Date(); d.setHours(p[0], p[1], 0, 0); return d; }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* ---------- أيقونات بطاقات الرئيسية الحالية ---------- */
  var GO_ICONS = {
    goSalat: 'mosque', goQisas: 'scroll', goTahfeez: 'star', goQibla: 'compass',
    goAdhan: 'speaker', goZakat: 'coins', goManasik: 'kaaba', goAhadith: 'medal',
    goTasbih: 'rosary', goKhatma: 'calcheck', goPhrases: 'card', goHabits: 'check',
    goSupport: 'heart'
  };
  Object.keys(GO_ICONS).forEach(function (id) {
    var box = el(id); if (!box) return;
    var ic = box.querySelector('.hs-ic'); if (ic) ic.innerHTML = icon(GO_ICONS[id]);
  });
  var salatTile = el('goSalat'); if (salatTile) salatTile.classList.add('zhl');

  /* ---------- بطاقات الأقسام الإضافية ---------- */
  var grid = el('homeGrid');
  var PRE = [
    ['quran', 'book', 'القرآن الكريم', 'اقرأ وتدبر'],
    ['azkar', 'rosary', 'الأذكار', 'حصتك اليومية'],
    ['listen', 'headphones', 'الاستماع', 'تلاوات'],
    ['radio', 'radio', 'إذاعة القرآن', 'بث مباشر'],
    ['makkah', 'tv', 'مكة مباشر', 'بث الحرم'],
    ['scholars', 'mic', 'الشعراوي وكشك', 'دروس']
  ];
  var POST = [
    ['seerah', 'film', 'السيرة النبوية', 'صوت وصورة'],
    ['wallpapers', 'image', 'خلفيات إسلامية', 'جديدة'],
    ['miracles', 'sparkle', 'معجزات النبي', 'فيديوهات'],
    ['mosques', 'pin', 'أقرب مسجد', 'حولك'],
    ['imsakiya', 'sunrise', 'الإمساكية', 'رمضان'],
    ['wudu', 'drop', 'دليل الوضوء', 'خطوة خطوة'],
    ['quiz', 'quiz', 'مسابقة', 'اختبر نفسك'],
    ['books', 'library', 'المكتبة', 'كتب'],
    ['kids', 'group', 'قصص أطفال', 'مسموعة'],
    ['nawadir', 'mic', 'نوادر القرآن', 'تلاوات نادرة'],
    ['mawarith', 'scale', 'المواريث', 'حاسبة'],
    ['fadail', 'sparkle', 'فضائل الأعمال', 'ثواب'],
    ['wird', 'group', 'مجموعة الورد', 'معاً'],
    ['hijri', 'moon', 'التقويم الهجري', '١٤٤٨']
  ];
  function tile(view, ic, title, sub) {
    var b = doc.createElement('div');
    b.className = 'home-sec'; b.setAttribute('role', 'button'); b.tabIndex = 0;
    b.innerHTML = '<span class="hs-ic">' + icon(ic) + '</span><div class="hs-t">' + title + '</div>' + (sub ? '<div class="hs-s">' + sub + '</div>' : '');
    b.addEventListener('click', function () { try { window.show(view); } catch (e) {} });
    return b;
  }
  if (grid) {
    var first = grid.firstElementChild;
    PRE.forEach(function (x) { grid.insertBefore(tile(x[0], x[1], x[2], x[3]), first); });
    POST.forEach(function (x) { grid.appendChild(tile(x[0], x[1], x[2], x[3])); });
    var more = tile('more', 'grid', 'كل الأقسام', 'كل حاجة');
    grid.appendChild(more);
  }

  /* ---------- شريط المواقيت + العدّاد الدائري ---------- */
  var STRIP = [
    ['Fajr', 'الفجر', 'p-fajr'], ['Sunrise', 'الشروق', 'p-sunrise'], ['Dhuhr', 'الظهر', 'p-sun'],
    ['Asr', 'العصر', 'p-asr'], ['Maghrib', 'المغرب', 'p-maghrib'], ['Isha', 'العشاء', 'p-isha']
  ];
  var stripBox = el('npTimes');
  var bar = el('zpBar'), dot = el('zpDot');
  var C = 2 * Math.PI * 52;
  if (bar) { bar.style.strokeDasharray = C.toFixed(1); bar.style.strokeDashoffset = C.toFixed(1); }
  var lastKey = null;

  function renderStrip(np) {
    var t = timingsNow(); if (!t || !stripBox) return;
    stripBox.innerHTML = STRIP.map(function (p) {
      var v = String(t[p[0]] || '--:--').slice(0, 5);
      return '<div class="zt' + (np && np.k === p[0] ? ' on' : '') + '" data-k="' + p[0] + '">' +
        icon(p[2]) + '<span>' + tName(p[0], p[1]) + '</span><b>' + v + '</b></div>';
    }).join('');
  }
  function paint() {
    var t = timingsNow(), np = nextNow();
    if (!t) return;
    if (np && np.k !== lastKey) { lastKey = np.k; renderStrip(np); }
    if (!bar || !np) return;
    var order = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    var i = order.indexOf(np.k);
    var prevKey = i > 0 ? order[i - 1] : 'Isha';
    var start = toDate(t[prevKey]);
    if (start >= np.at) start.setDate(start.getDate() - 1);
    var total = np.at - start, done = Date.now() - start;
    var f = Math.max(0, Math.min(1, total > 0 ? done / total : 0));
    bar.style.strokeDashoffset = (C * (1 - f)).toFixed(1);
    if (dot) dot.setAttribute('transform', 'rotate(' + (f * 360).toFixed(1) + ' 60 60)');
  }
  var tries = 0;
  var boot = setInterval(function () {
    tries++;
    var t = timingsNow();
    if (t) { paint(); clearInterval(boot); } else if (tries > 40) clearInterval(boot);
  }, 500);
  setInterval(function () { if (!doc.hidden) paint(); }, 1000);

  var cta = el('npAll');
  if (cta) cta.addEventListener('click', function (e) { e.stopPropagation(); try { window.show('times'); } catch (err) {} });

  /* ---------- أزرار الاختصارات ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('.zq[data-go]'), function (b) {
    b.addEventListener('click', function () { try { window.show(b.dataset.go); } catch (e) {} });
  });

  /* ---------- دعاء اليوم ---------- */
  var duaText = '';
  function setDua() {
    fetch('data/azkar/2_quraan_ad3yah.json').then(function (r) { return r.json(); }).then(function (list) {
      var ok = (list || []).filter(function (x) { return x && x.text && x.info; });
      if (!ok.length) return;
      var day = Math.floor(Date.now() / 86400000);
      var it = ok[day % ok.length];
      var tx = el('dayDuaText'); if (tx) tx.textContent = it.text.trim();
      var rf = el('dayDuaRef'); if (rf) rf.textContent = it.info;
      duaText = it.text.trim() + ' — ' + it.info;
    }).catch(function () {});
  }
  setDua();

  /* ---------- نسخ / مشاركة / حفظ ---------- */
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    return new Promise(function (res, rej) {
      try {
        var ta = doc.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
        doc.body.appendChild(ta); ta.select(); doc.execCommand('copy'); doc.body.removeChild(ta); res();
      } catch (e) { rej(e); }
    });
  }
  function flash(btn, txt) {
    if (!btn) return; var old = btn.innerHTML; btn.textContent = txt;
    setTimeout(function () { btn.innerHTML = old; }, 1500);
  }
  function wire(id, textFn) {
    var b = el(id); if (!b) return;
    b.addEventListener('click', function () {
      copyText(textFn()).then(function () { flash(b, 'تم النسخ ✓'); }).catch(function () { flash(b, 'تعذر النسخ'); });
    });
  }
  wire('dayDuaCopy', function () { return duaText || (el('dayDuaText') ? el('dayDuaText').textContent : ''); });
  wire('dayAyahCopy', function () {
    var t = el('dayAyahText'), r = el('dayAyahRef');
    return ((t ? t.textContent : '') + '\n' + (r ? r.textContent : '')).trim();
  });
  var shareBtn = el('dayDuaShare');
  if (shareBtn) shareBtn.addEventListener('click', function () {
    var txt = duaText || (el('dayDuaText') ? el('dayDuaText').textContent : '');
    if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); }
    else { copyText(txt).then(function () { flash(shareBtn, 'تم النسخ ✓'); }).catch(function () {}); }
  });

  function saveState(id) {
    var k = 'zakan_saves'; var arr = [];
    try { arr = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) {}
    return arr.indexOf(id) >= 0;
  }
  function toggleSave(btn, id) {
    var k = 'zakan_saves'; var arr = [];
    try { arr = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) {}
    var i = arr.indexOf(id);
    if (i >= 0) { arr.splice(i, 1); btn.classList.remove('on'); }
    else { arr.push(id); btn.classList.add('on'); }
    try { localStorage.setItem(k, JSON.stringify(arr)); } catch (e) {}
  }
  [['dayDuaSave', 'dua:' + todayKey()], ['dayAyahSave', 'ayah:' + todayKey()]].forEach(function (p) {
    var b = el(p[0]); if (!b) return;
    if (saveState(p[1])) b.classList.add('on');
    b.addEventListener('click', function () { toggleSave(b, p[1]); });
  });

  /* ---------- أزرار «اقرأ السورة» ---------- */
  var open = el('dayAyahOpen');
  if (open) open.classList.add('zo-link');

  /* إزالة إيموجي الدبوس من نص المدينة (الفتحة فيها أيقونة SVG) */
  var cityEl = el('hdrCity');
  if (cityEl) {
    var fixCity = function () {
      var t = (cityEl.textContent || '');
      var c = t.replace('\u{1F4CD}', '').trim();
      if (c !== t) cityEl.textContent = c;
    };
    try { new MutationObserver(fixCity).observe(cityEl, { childList: true, characterData: true, subtree: true }); } catch (e) {}
    fixCity();
  }

  /* أيقونات أقسام «المزيد» بدل الإيموجي */
  var MORE_ICONS = {listen:'headphones',radio:'radio',hijri:'moon',makkah:'tv',scholars:'mic',
    seerah:'film',quiz:'quiz',mosques:'pin',imsakiya:'sunrise',wudu:'drop',mawarith:'scale',
    books:'library',wird:'group',miracles:'sparkle',nawadir:'mic',wallpapers:'image',
    fadail:'sparkle',kids:'group'};
  Array.prototype.forEach.call(doc.querySelectorAll('#moreTiles .mtile'), function (b) {
    var v = b.getAttribute('data-view'), ic = MORE_ICONS[v]; if (!ic) return;
    var t = (b.textContent || '').replace(/^[^\u0621-\u064A]+/, '').trim();
    b.innerHTML = '<span class="mt-ic">' + icon(ic) + '</span><span class="mt-t">' + t + '</span>';
  });

  /* ============ تبديل اللغة: الواجهة والقوائم فقط (المحتوى يفضل عربي) ============ */
  var EN_NAMES = { Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' };
  function tName(k, ar) { return LANG === 'en' ? (EN_NAMES[k] || ar) : ar; }

  var AR2EN = {
    'الرئيسية': 'Home', 'القرآن': 'Quran', 'المواقيت': 'Prayer times', 'الأذكار': 'Azkar', 'المزيد': 'More',
    'تطبيق إسلامي': 'Islamic app',
    'السلام عليكم': 'As-salamu alaykum', 'ورحمة الله وبركاته': 'wa rahmatullahi wa barakatuh',
    'أهلاً بك في نور الله — خطط ليومك وإحنا معاك': 'Welcome to Nour Allah — plan your day with us',
    'الصلاة القادمة': 'Next prayer', 'متبقي على الأذان': 'Time to adhan',
    'عرض جميع المواقيت': 'All prayer times',
    'كل الأقسام': 'All sections', '٣٣ قسم': '33 sections',
    'مواقيت الصلاة': 'Prayer times', 'حسب موقعك': 'By your location',
    'مجاني دائماً • بدون اشتراكات': 'Always free • no subscriptions',
    'دعمك تطوعي لتطوير التطبيق': 'Optional support for development',
    'دعاء اليوم': 'Dua of the day', 'آية اليوم': 'Verse of the day', 'حديث اليوم': 'Hadith of the day',
    'نسخ': 'Copy', 'مشاركة': 'Share', 'اقرأ السورة كاملة ›': 'Read the full surah ›',
    'متابعة القراءة': 'Continue reading', 'أكمل من حيث توقفت': 'Resume where you stopped',
    'الأقسام': 'Sections',
    'الفجر': 'Fajr', 'الشروق': 'Sunrise', 'الظهر': 'Dhuhr', 'العصر': 'Asr', 'المغرب': 'Maghrib', 'العشاء': 'Isha',
    'الصلوات الخمس': 'Five prayers', 'مواقيت اليوم': "Today's times",
    'قصص الأنبياء': "Prophets' stories", '١٦ قصة': '16 stories',
    'تحفيظ الأطفال': 'Kids memorization', 'جزء عمّ': "Juz' Amma",
    'اتجاه القبلة': 'Qibla direction', 'بوصلة': 'Compass',
    'المؤذن': 'Adhan', 'الأذان': 'Muezzins',
    'حساب الزكاة': 'Zakat calculator', 'مال وذهب': 'Cash & gold',
    'مناسك الحج': 'Hajj & Umrah', 'خطوة خطوة': 'Step by step',
    'أحاديث نبوية': 'Hadith', 'الأربعون': 'Nawawi 40',
    'السبحة': 'Tasbih', 'عدّاد': 'Counter',
    'ختمة القرآن': 'Khatma', 'وردك اليومي': 'Daily wird',
    'عبارات وبطاقات': 'Cards', 'للمشاركة': 'To share',
    'عاداتي': 'Habits', 'سلسلة': 'Streak',
    'دعم البرنامج': 'Support the app', 'تطوعي': 'Optional',
    'القرآن الكريم': 'Holy Quran', 'اقرأ وتدبر': 'Read & reflect',
    'حصتك اليومية': 'Daily portion', 'الاستماع': 'Listen', 'تلاوات': 'Recitations',
    'إذاعة القرآن': 'Quran radio', 'بث مباشر': 'Live',
    'مكة مباشر': 'Makkah live', 'بث الحرم': 'Haram stream',
    'الشعراوي وكشك': "Sha'rawi & Kishk", 'دروس': 'Lessons',
    'السيرة النبوية': 'Seerah', 'صوت وصورة': 'Audio & video',
    'خلفيات إسلامية': 'Wallpapers', 'جديدة': 'New',
    'معجزات النبي': 'Miracles', 'فيديوهات': 'Videos',
    'أقرب مسجد': 'Nearest mosque', 'حولك': 'Around you',
    'الإمساكية': 'Imsakiya', 'رمضان': 'Ramadan',
    'دليل الوضوء': 'Wudu guide', 'مسابقة': 'Quiz', 'اختبر نفسك': 'Test yourself',
    'المكتبة': 'Library', 'كتب': 'Books',
    'قصص أطفال': 'Kids stories', 'مسموعة': 'Audio',
    'نوادر القرآن': 'Rare recitations', 'تلاوات نادرة': 'Archives',
    'المواريث': 'Inheritance', 'حاسبة': 'Calculator',
    'فضائل الأعمال': 'Virtues', 'ثواب': 'Rewards',
    'مجموعة الورد': 'Wird group', 'معاً': 'Together',
    'التقويم الهجري': 'Hijri calendar', '١٤٤٨': '1448', 'كل حاجة': 'Everything',
    'أقسام إضافية': 'More sections', 'منصات نور الله': 'Nour Allah platforms',
    'المصادر': 'Sources', 'عن التطبيق': 'About the app',
    'استمع للقرآن': 'Listen to the Quran', 'إذاعة القرآن المصرية': 'Egyptian Quran radio',
    'مكة المكرمة مباشر': 'Makkah live', 'مسابقة إسلامية': 'Islamic quiz',
    'أقرب المساجد': 'Nearest mosques', 'إمساكية رمضان': 'Ramadan imsakiya',
    'حاسبة المواريث': 'Inheritance calculator', 'مكتبة الكتب': 'Book library',
    'معجزات النبي ﷺ': 'Miracles of the Prophet ﷺ', 'خلفيات إسلامية ': 'Islamic wallpapers'
  };
  var EN2AR = {};
  Object.keys(AR2EN).forEach(function (k) { if (!(AR2EN[k] in EN2AR)) EN2AR[AR2EN[k]] = k; });

  var SKIP = '.ayah-text,.zo-body,.dhikr-text,.qisas-text,.reader-body,#azkarList,.src-list,.tafsir-box,.ah-text,.seerah-p,.mk-desc,.bank-val,#dayDuaText,#dayAyahText,#dayHadithText,#tsbDhikr,.ayah-ref,.qibla-deg,.qibla-msg,#langBtn,#hdrCity,.zhdr-clock';

  function walkTranslate(root, toEn) {
    if (!root) return;
    var tw = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = tw.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var el = node.parentElement;
      if (!el || el.closest(SKIP)) return;
      var t = node.nodeValue, key = t.trim();
      if (!key) return;
      var out = toEn ? AR2EN[key] : EN2AR[key];
      if (out) node.nodeValue = t.replace(key, out);
    });
  }

  function applyLang(l, silent) {
    LANG = (l === 'en') ? 'en' : 'ar';
    try { localStorage.setItem('zakan_lang', LANG); } catch (e) {}
    walkTranslate(doc.body, LANG === 'en');
    doc.documentElement.setAttribute('lang', LANG === 'en' ? 'en' : 'ar');
    var b = el('langBtn'); if (b) b.textContent = LANG === 'en' ? 'ع' : 'EN';
    if (!silent) { lastKey = null; paint(); }
  }
  var langBtn = el('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () { applyLang(LANG === 'en' ? 'ar' : 'en'); });
  if (LANG === 'en') setTimeout(function () { applyLang('en', true); }, 60);

  /* اسم الصلاة القادمة بالإنجليزي وقت التبديل */
  var _paint = paint;
  paint = function () {
    _paint();
    if (LANG === 'en') {
      var nm = el('npName');
      if (nm && AR2EN[nm.textContent.trim()]) nm.textContent = AR2EN[nm.textContent.trim()];
    }
  };

  /* ============ سلوت الإعلان: حاوية محدودة أسفل الهيرو ============ */
  function fitAds() {
    var ads = doc.querySelectorAll('.adsx');
    Array.prototype.forEach.call(ads, function (ad) {
      ad.classList.add('z-ad');
      var box = ad.querySelector('.adsx-slot'); if (!box) return;
      box.style.height = '90px'; box.style.maxHeight = '90px'; box.style.overflow = 'hidden';
      var inner = box.firstElementChild;
      if (!inner || inner.dataset.zfit === '1') return;
      var h = inner.getBoundingClientRect().height || inner.offsetHeight || 0;
      var w = inner.getBoundingClientRect().width || 0;
      if (h > 96 && h > 0) {
        var sc = Math.min(1, 90 / h);
        inner.style.transformOrigin = 'top center';
        inner.style.transform = 'scale(' + sc.toFixed(3) + ')';
        inner.style.width = (w / sc).toFixed(0) + 'px';
        inner.style.height = (h / sc).toFixed(0) + 'px';
        inner.dataset.zfit = '1';
      }
    });
  }
  function placeAds() {
    var anchor = el('nextPrayerCard');
    if (!anchor || !anchor.parentNode) return;
    var ads = doc.querySelectorAll('.adsx');
    Array.prototype.forEach.call(ads, function (ad) {
      if (ad.parentNode === anchor.parentNode && ad.previousElementSibling === anchor) return;
      try { anchor.parentNode.insertBefore(ad, anchor.nextSibling); } catch (e) {}
    });
    fitAds();
  }
  try {
    new MutationObserver(function () { placeAds(); }).observe(doc.body, { childList: true, subtree: true });
  } catch (e) {}
  var _adTries = 0;
  var _adIv = setInterval(function () { placeAds(); if (++_adTries > 45) clearInterval(_adIv); }, 700);
  doc.addEventListener('scroll', function () { if (_adTries < 60) placeAds(); }, { passive: true });
})();
