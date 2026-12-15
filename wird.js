/* نور الله — «مجموعة الورد» (wird groups) — ar/en, invite-only, no PII.
   Data: a small Apps Script web app (see /downloads/wird/appsscript-Code.gs).
   The published endpoint is not a key; if it is missing the app runs in local mode. */
'use strict';
(function () {
  const $ = s => document.querySelector(s);
  const LS = 'nour_wird_v1';
  const LANG_KEY = 'nour_wird_lang';

  const T = {
    ar: {
      title: '👥 مجموعة الورد', sub: 'مجموعة بالدعوة: ورد يومي، نقاط، ترتيب، وختمة جماعية.',
      create: 'أنشئ مجموعة', join: 'انضم بكود', gname: 'اسم المجموعة', pages: 'وردك اليومي (صفحات)',
      total: 'عدد صفحات المصحف', createBtn: 'إنشاء', code: 'كود الدعوة', joinBtn: 'انضم',
      copy: 'انسخ الكود', share: 'شارك اللينك', myWird: 'وردي النهاردة', done: 'أنهيت وردي ✓',
      doneToday: 'خلصت ورد النهاردة 🤍', rank: 'ترتيب المجموعة', points: 'نقطة',
      khatma: 'الختمة الجماعية', read: 'اتقرأ', left: 'الباقي', dayLeft: 'يتبقى على نهاية اليوم',
      est: 'تقدير الختمة', share2: 'نصيب كل عضو', members: 'الأعضاء', leave: 'اخرج من المجموعة',
      rename: 'غيّر اسمك', save: 'حفظ', local: 'المزامنة بين الأعضاء مش متاحة دلوقتي — كل حاجة بتتسجل على جهازك.',
      err: 'الكود مش صح', need: 'اكتب الاسم الأول', hi: 'أهلاً', you: 'أنت',
      privacy: 'المجموعة بالدعوة بس، ومفيش أرقام أو إيميلات بتظهر لحد.', lang: 'EN',
      pagesLeft: 'صفحة', of: 'من', todayIs: 'النهاردة', invite: 'لينك الدعوة',
      doneToast: 'اتسجل وردك ✓', noGroup: 'مفيش مجموعة لسه', name: 'اسمك (اللي هيظهر للأعضاء)',
      offline: 'المزامنة مش متاحة دلوقتي. اتأكد من الإنترنت وحدّث الصفحة — المجموعات بتتسجل على السيرفر مش على الجهاز.',
      alias: '💡 اكتب اسم مستعار لو مش عايز اسمك الحقيقي يظهر لأعضاء المجموعة — مفيش أرقام ولا إيميلات بتظهر أصلًا.'
    },
    en: {
      title: '👥 Wird Group', sub: 'Invite-only group: daily portion, points, ranking, shared khatma.',
      create: 'Create a group', join: 'Join with code', gname: 'Group name', pages: 'Your daily portion (pages)',
      total: 'Quran pages', createBtn: 'Create', code: 'Invite code', joinBtn: 'Join',
      copy: 'Copy code', share: 'Share link', myWird: 'My portion today', done: 'I finished ✓',
      doneToday: 'Finished today 🤍', rank: 'Group ranking', points: 'pts',
      khatma: 'Shared khatma', read: 'read', left: 'left', dayLeft: 'Time left today',
      est: 'Estimated finish', share2: 'Per member', members: 'Members', leave: 'Leave group',
      rename: 'Change my name', save: 'Save', local: 'Member sync is off right now — everything is saved on this device.',
      err: 'Wrong code', need: 'Enter your name', hi: 'Hi', you: 'you',
      privacy: 'Invite-only. No phone numbers or emails are shown.', lang: 'ع',
      pagesLeft: 'pages', of: 'of', todayIs: 'today', invite: 'Invite link',
      doneToast: 'Recorded ✓', noGroup: 'No group yet', name: 'Your name (shown to members)',
      offline: 'Sync is unavailable right now. Check your connection and reload — groups live on the server, not on this device.',
      alias: '💡 Use a nickname if you would rather not show your real name to the group — no phone numbers or emails are shown anyway.'
    }
  };
  let lang = localStorage.getItem(LANG_KEY) || 'ar';
  const t = k => (T[lang][k] || k);
  const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const num = n => (lang === 'ar' ? arNum(n) : String(n));

  let CFG = { url: '', p: null };
  let S = { code: '', memberId: '', name: '', token: '', data: null, busy: false };

  function save() {
    localStorage.setItem(LS, JSON.stringify({ code: S.code, memberId: S.memberId, name: S.name, token: S.token, lang }));
  }
  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(LS) || '{}');
      S.code = v.code || ''; S.memberId = v.memberId || ''; S.name = v.name || ''; S.token = v.token || '';
    } catch (e) {}
    if (!S.memberId) S.memberId = 'm' + Math.random().toString(36).slice(2, 10);
  }

  /* ---------- local fallback store ---------- */
  const LKEY = c => 'nour_wird_group_' + c;
  function localGroup(code) { try { return JSON.parse(localStorage.getItem(LKEY(code)) || 'null'); } catch (e) { return null; } }
  function localSave(g) { localStorage.setItem(LKEY(g.group.code), JSON.stringify(g)); }
  function localState(code) {
    const g = localGroup(code); if (!g) return { ok: false, error: 'group_not_found' };
    return g;
  }
  function localHandle(p) {
    const today = new Date().toISOString().slice(0, 10);
    if (p.action === 'create') {
      const code = Math.random().toString(36).slice(2, 8).toUpperCase();
      const g = { ok: true, group: { code, name: p.name, pagesPerDay: +p.pagesPerDay || 1, totalPages: +p.totalPages || 604 },
        members: [{ id: p.memberId, name: p.memberName, points: 0, todayPages: 0, doneToday: false }],
        todayTotal: 0, totalPagesRead: 0, remaining: +p.totalPages || 604, dailyShare: +p.totalPages || 604,
        msToDayEnd: msToDayEnd(), today, estFinish: null };
      localSave(g); return g;
    }
    const g = localGroup(String(p.code || '').toUpperCase());
    if (!g) return { ok: false, error: 'group_not_found' };
    if (p.action === 'join') {
      if (!g.members.some(m => m.id === p.memberId)) g.members.push({ id: p.memberId, name: p.memberName, points: 0, todayPages: 0, doneToday: false });
      g.dailyShare = Math.ceil(g.group.totalPages / g.members.length);
      localSave(g); return g;
    }
    if (p.action === 'done') {
      const m = g.members.find(x => x.id === p.memberId);
      if (m) { m.points += +p.pages || g.group.pagesPerDay; m.todayPages += +p.pages || g.group.pagesPerDay; m.doneToday = m.todayPages >= g.group.pagesPerDay; }
      g.totalPagesRead = g.members.reduce((s, x) => s + x.points, 0);
      g.todayTotal = g.members.reduce((s, x) => s + x.todayPages, 0);
      g.remaining = Math.max(0, g.group.totalPages - g.totalPagesRead);
      localSave(g); return g;
    }
    if (p.action === 'leave') {
      g.members = g.members.filter(x => x.id !== p.memberId);
      if (!g.members.length) localStorage.removeItem(LKEY(g.group.code));
      else { g.dailyShare = Math.ceil(g.group.totalPages / g.members.length); localSave(g); }
      return { ok: true, left: true };
    }
    if (p.action === 'rename') {
      const m = g.members.find(x => x.id === p.memberId); if (m) m.name = p.name;
      localSave(g); return g;
    }
    return { ok: false, error: 'unknown_action' };
  }
  function msToDayEnd() {
    const now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999);
    return end - now;
  }

  async function api(p) {
    if (CFG.p) { try { await CFG.p; } catch (e) {} }
    if (!CFG.url) throw new Error('sync_offline');
    const r = await fetch(CFG.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) });
    return r.json();
  }

  function fmtLeft(ms) {
    const h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000);
    return num(h) + ':' + String(m).padStart(2, '0');
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function inviteLink() {
    const base = location.href.split('#')[0].split('?')[0];
    return base + '?wird=' + S.code;
  }

  function render() {
    const box = $('#wirdBox'); if (!box) return;
    const d = S.data;
    if (!d || !d.ok) {
      if (!CFG.url) {
        box.innerHTML = `<div class="wd-lang"><button class="wd-lbtn" id="wdLang">${t('lang')}</button></div>
          <div class="wd-note" style="color:#a33">${t('offline')}</div>`;
        $('#wdLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LANG_KEY, lang); render(); };
        return;
      }
      box.innerHTML = `
        <div class="wd-lang"><button class="wd-lbtn" id="wdLang">${t('lang')}</button></div>
        <div class="wd-sub">${t('sub')}</div>
        <div class="wd-card">
          <div class="wd-h">${t('create')}</div>
          <label class="wd-f">${t('name')}<input id="wdMyName" value="${esc(S.name)}" maxlength="24"></label>
          <div class="wd-note" style="margin:-4px 0 8px">${t('alias')}</div>
          <label class="wd-f">${t('gname')}<input id="wdGName" maxlength="30" placeholder="مجموعة المسجد"></label>
          <div class="wd-row2">
            <label class="wd-f">${t('pages')}<input id="wdPages" type="number" min="1" max="60" value="1"></label>
            <label class="wd-f">${t('total')}<input id="wdTotal" type="number" min="1" max="604" value="604"></label>
          </div>
          <button class="btn wd-go" id="wdCreate">${t('createBtn')}</button>
        </div>
        <div class="wd-card">
          <div class="wd-h">${t('join')}</div>
          <label class="wd-f">${t('code')}<input id="wdCode" maxlength="8" style="text-transform:uppercase"></label>
          <button class="btn wd-go" id="wdJoin">${t('joinBtn')}</button>
        </div>
        ${CFG.url ? '' : `<div class="wd-note">${t('local')}</div>`}
        <div class="wd-note">${t('privacy')}</div>`;
      $('#wdLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LANG_KEY, lang); render(); };
      $('#wdCreate').onclick = () => doCreate();
      $('#wdJoin').onclick = () => doJoin();
      return;
    }

    const me = d.members.find(m => m.id === S.memberId) || { name: S.name, points: 0, todayPages: 0, doneToday: false };
    const pct = Math.min(100, Math.round(d.totalPagesRead / d.group.totalPages * 100));
    const top = d.members.slice(0, 3);
    box.innerHTML = `
      <div class="wd-top">
        <div><div class="wd-gname">${esc(d.group.name)}</div><div class="wd-code">${t('code')}: <b>${esc(d.group.code)}</b></div></div>
        <button class="wd-lbtn" id="wdLang">${t('lang')}</button>
      </div>
      <div class="wd-actions">
        <button class="wd-chip" id="wdCopy">${t('copy')}</button>
        <button class="wd-chip" id="wdShare">${t('share')}</button>
      </div>
      <div class="wd-card wd-me">
        <div class="wd-h">${t('myWird')} · ${num(d.group.pagesPerDay)} ${t('pagesLeft')}</div>
        <div class="wd-me-row"><b>${num(me.todayPages)}</b> ${t('of')} ${num(d.group.pagesPerDay)}</div>
        ${me.doneToday ? `<div class="wd-ok">${t('doneToday')}</div>` : `<button class="btn wd-go" id="wdDone">${t('done')}</button>`}
        <div class="wd-timer">${t('dayLeft')}: <b id="wdTimer">${fmtLeft(d.msToDayEnd || msToDayEnd())}</b></div>
      </div>
      <div class="wd-card">
        <div class="wd-h">${t('khatma')}</div>
        <div class="wd-bar"><i style="width:${pct}%"></i></div>
        <div class="wd-kr"><span>${t('read')}: <b>${num(d.totalPagesRead)}</b></span><span>${t('left')}: <b>${num(d.remaining)}</b></span><span>${pct}%</span></div>
        <div class="wd-kr"><span>${t('share2')}: <b>${num(d.dailyShare)}</b></span><span>${t('est')}: <b>${d.estFinish || '—'}</b></span></div>
      </div>
      <div class="wd-card">
        <div class="wd-h">${t('rank')} · ${num(d.members.length)} ${t('members')}</div>
        <div class="wd-podium">${top.map((m, i) => `<div class="wd-pod p${i + 1}"><div class="wd-medal">${['🥇', '🥈', '🥉'][i]}</div><div class="wd-pname">${esc(m.name)}${m.id === S.memberId ? ' <small>(' + t('you') + ')</small>' : ''}</div><div class="wd-pp">${num(m.points)} ${t('points')}</div></div>`).join('')}</div>
        <div class="wd-list">${d.members.slice(3).map((m, i) => `<div class="wd-li"><span>${num(i + 4)}. ${esc(m.name)}</span><b>${num(m.points)}</b></div>`).join('')}</div>
      </div>
      <div class="wd-foot">
        <button class="wd-chip" id="wdRename">${t('rename')}</button>
        <button class="wd-chip wd-danger" id="wdLeave">${t('leave')}</button>
      </div>
      <div class="wd-note">${t('privacy')}</div>`;
    $('#wdLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LANG_KEY, lang); render(); };
    const done = $('#wdDone'); if (done) done.onclick = () => doDone();
    $('#wdCopy').onclick = () => navigator.clipboard.writeText(S.code).then(() => toast(t('copy') + ' ✓')).catch(() => alert(S.code));
    $('#wdShare').onclick = () => {
      const url = inviteLink();
      if (navigator.share) navigator.share({ title: d.group.name, text: t('invite') + ': ' + S.code, url }).catch(() => {});
      else navigator.clipboard.writeText(url).then(() => toast(t('share') + ' ✓')).catch(() => alert(url));
    };
    $('#wdRename').onclick = () => { const n = prompt(t('rename'), S.name); if (n) doRename(n); };
    $('#wdLeave').onclick = () => { if (confirm(t('leave') + '?')) doLeave(); };
    startTimer();
  }

  let timerId = null;
  function startTimer() {
    clearInterval(timerId);
    timerId = setInterval(() => {
      const el = $('#wdTimer'); if (!el) return clearInterval(timerId);
      el.textContent = fmtLeft(msToDayEnd());
    }, 30000);
  }

  async function doCreate() {
    const name = ($('#wdMyName').value || '').trim();
    const gname = ($('#wdGName').value || '').trim() || 'مجموعة الورد';
    if (!name) return toast(t('need'));
    S.name = name; save();
    setBusy(true);
    try {
      const r = await api({ action: 'create', name: gname, pagesPerDay: +$('#wdPages').value || 1, totalPages: +$('#wdTotal').value || 604, memberId: S.memberId, memberName: name });
      if (r && r.ok) { S.code = r.group.code; if (r.token) S.token = r.token; save(); S.data = r; render(); } else toast(r && r.error ? r.error : 'error');
    } catch (e) { toast(String(e)); }
    setBusy(false);
  }
  async function doJoin() {
    const name = ($('#wdMyName') ? $('#wdMyName').value : S.name || '').trim();
    if (!name) return toast(t('need'));
    const code = ($('#wdCode').value || '').trim().toUpperCase();
    if (!code) return toast(t('err'));
    S.name = name; save();
    setBusy(true);
    try {
      const r = await api({ action: 'join', code, memberId: S.memberId, memberName: name });
      if (r && r.ok) { S.code = r.group.code; if (r.token) S.token = r.token; save(); S.data = r; render(); } else toast(t('err'));
    } catch (e) { toast(String(e)); }
    setBusy(false);
  }
  async function doDone() {
    setBusy(true);
    try {
      const r = await api({ action: 'done', code: S.code, memberId: S.memberId, token: S.token, pages: S.data.group.pagesPerDay });
      if (r && r.ok) { S.data = r; render(); toast(t('doneToast')); }
    } catch (e) { toast(String(e)); }
    setBusy(false);
  }
  async function doRename(name) {
    S.name = name; save();
    const r = await api({ action: 'rename', code: S.code, memberId: S.memberId, token: S.token, name });
    if (r && r.ok) { S.data = r; render(); }
  }
  async function doLeave() {
    await api({ action: 'leave', code: S.code, memberId: S.memberId, token: S.token });
    S.code = ''; S.data = null; S.token = ''; save(); render();
  }
  async function refresh() {
    if (!S.code) return render();
    try { const r = await api({ action: 'state', code: S.code }); if (r && r.ok) { S.data = r; render(); } else { S.code = ''; S.data = null; save(); render(); } }
    catch (e) { render(); }
  }
  function setBusy(b) { S.busy = b; const el = $('#wirdBox'); if (el) el.style.opacity = b ? .6 : 1; }
  function toast(m) { if (window.toast) return window.toast(m); const el = document.createElement('div'); el.className = 'wd-toast'; el.textContent = m; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }

  function openView() {
    if (window.show) window.show('wird'); else { document.querySelectorAll('.view').forEach(v => v.classList.remove('active')); $('#view-wird').classList.add('active'); }
    refresh();
  }
  window.NOUR_WIRD = { open: openView, refresh };

  document.addEventListener('DOMContentLoaded', () => {
    load();
    const tile = document.querySelector('#moreTiles [data-view="wird"]');
    if (tile) tile.addEventListener('click', () => refresh());
    const q = new URLSearchParams(location.search).get('wird');
    if (q) { S.code = q.toUpperCase(); save(); }
    const orig = window.show;
    if (typeof orig === 'function') window.show = function (v) { orig(v); if (v === 'wird') refresh(); };
    CFG.p = fetch('wird-config.json?t=' + Date.now()).then(r => r.ok ? r.json() : null).then(j => { if (j && j.url) CFG.url = j.url; }).catch(() => {});
    CFG.p.then(refresh);
  });
})();
