/* ===== Study Hub · Docs view =====
 * Hash routes (chỉ đổi nội dung vùng giữa, giữ header + sidebar):
 *   #/docs                 → tổng quan Docs
 *   #/docs/viu1[/uN]       → Vocabulary In Use - 01 (file gốc + link Practice UI)
 *   #/docs/viu2[/uN]       → Vocabulary In Use - 02 (Pre-intermediate, 100 unit)
 *   #/docs/vocab-100[/d/N] → Từ vựng chuyên sâu 100 ngày (hub-vocab100.js)
 *   #/docs/a1-a2           → checklist A1 - A2 (lộ trình 14 ngày)
 *   #/docs/a1-a2/notes     → Lưu ý học (Writing Checklist, Word Family…)
 *   #/docs/improve[/l1|l2|cards] → Introduce Yourself · Writing giới thiệu bản thân + flashcard (hub-improve.js)
 *   #/talk[/<file>]        → Talk · Conversation: trang bìa + mở bài full màn hình (hub-conversation.js)
 * Dữ liệu checklist: /data/a1-a2-checklist.json
 * Tiến độ: localStorage 'a1a2-checklist-progress-v1' (dùng chung với trang Angular /a1-a2).
 */
(function () {
  'use strict';
  var DATA_URL = '/data/a1-a2-checklist.json';
  var KEY = 'a1a2-checklist-progress-v1';
  var TYPE = { theory: 'Lý thuyết', practice: 'Bài tập', writing: 'Writing', test: 'Test', review: 'Review' };
  var TAG = { new: 'Bổ sung mới', merged: 'Gộp / sắp xếp lại', review: 'Kiểm tra' };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vHome = $('#vHome'), vDocs = $('#vDocs'), tocHome = $('#tocHome'), tocDocs = $('#tocDocs');
  if (!vHome || !vDocs) return;

  var data = null, loadErr = '', loading = null;
  var filter = 'all', msg = '', msgTimer = null;
  var P = loadP();

  // ---------- progress ----------
  function emptyP() { return { done: {}, notes: {}, start: null, writing: {}, checkedSentences: 0 }; }
  function norm(o) {
    var r = emptyP();
    if (!o || typeof o !== 'object') return r;
    if (o.done && typeof o.done === 'object') Object.keys(o.done).forEach(function (k) { if (o.done[k]) r.done[k] = typeof o.done[k] === 'string' ? o.done[k] : new Date().toISOString(); });
    if (o.notes && typeof o.notes === 'object') Object.keys(o.notes).forEach(function (k) { if (typeof o.notes[k] === 'string' && o.notes[k].trim()) r.notes[k] = o.notes[k]; });
    if (typeof o.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.start)) r.start = o.start;
    if (o.writing && typeof o.writing === 'object') Object.keys(o.writing).forEach(function (k) { if (o.writing[k]) r.writing[k] = true; });
    if (isFinite(o.checkedSentences)) r.checkedSentences = Math.max(0, Number(o.checkedSentences));
    return r;
  }
  function loadP() { try { return norm(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return emptyP(); } }
  function saveP() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage full / blocked */ } updateCounts(); }

  // ---------- data ----------
  function ensureData() {
    if (data || loadErr) return Promise.resolve();
    if (!loading) {
      loading = fetch(DATA_URL, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { data = j; })
        .catch(function (e) { loadErr = 'Không tải được ' + DATA_URL + ' (' + e.message + ').'; });
    }
    return loading;
  }
  function days() { return data ? data.weeks.reduce(function (a, w) { return a.concat(w.days); }, []) : []; }
  function dDone(d) { return d.items.filter(function (i) { return P.done[i.id]; }).length; }
  function isDayDone(d) { return d.items.length > 0 && dDone(d) === d.items.length; }
  function totals() {
    var t = 0, c = 0, dd = 0;
    days().forEach(function (d) { t += d.items.length; c += dDone(d); if (isDayDone(d)) dd++; });
    return { total: t, done: c, days: dd, pct: t ? Math.round(c / t * 100) : 0 };
  }
  function wItems() { return data && data.notes ? data.notes.writingChecklist.items : []; }
  function wDone() { return wItems().filter(function (i) { return P.writing[i.id]; }).length; }
  function todayDay() {
    if (!P.start) return null;
    var p = P.start.split('-').map(Number), s = new Date(p[0], p[1] - 1, p[2]), n = new Date();
    var t = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    var x = Math.round((t - s) / 864e5) + 1;
    return x >= 1 && x <= days().length ? x : null;
  }
  function nextDay() { var a = days(); for (var i = 0; i < a.length; i++) if (!isDayDone(a[i])) return a[i]; return null; }
  function fmt(iso) { var d = new Date(iso); if (isNaN(d)) return ''; var p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }

  function updateCounts() {
    if (!data) return;
    var t = totals();
    $$('[data-a1="plan"]').forEach(function (el) { el.textContent = t.done + '/' + t.total; });
    $$('[data-a1="notes"]').forEach(function (el) { el.textContent = wDone() + '/' + wItems().length; });
  }

  // ---------- sidebar: thu gọn / mở từng nhóm (English Hub, Cisco, Docs, Talk) ----------
  // Lưu các nhóm đang mở trong localStorage; lần đầu chỉ mở nhóm của trang hiện tại.
  var NAV_KEY = 'hub-nav-open';
  function grpKey(g) { var h = g.querySelector('.ix-gh'); return h ? h.getAttribute('href') || '' : ''; }
  function navOpenKeys() { try { var v = JSON.parse(localStorage.getItem(NAV_KEY)); return Array.isArray(v) ? v : null; } catch (e) { return null; } }
  function navSave() {
    try { localStorage.setItem(NAV_KEY, JSON.stringify($$('#ixNav .ix-grp:not(.ix-shut)').map(grpKey))); } catch (e) { /* ignore */ }
  }
  function navInit() {
    var keys = navOpenKeys();
    $$('#ixNav .ix-grp').forEach(function (g) {
      var name = (g.querySelector('.ix-gh span:not(.sx-logo):not(.ix-c)') || {}).textContent || '';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ix-tg'; b.setAttribute('aria-label', 'Thu gọn / mở ' + name);
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
      b.addEventListener('click', function () { g.classList.toggle('ix-shut'); b.setAttribute('aria-expanded', String(!g.classList.contains('ix-shut'))); navSave(); });
      g.insertBefore(b, g.firstChild);
      var open = keys ? keys.indexOf(grpKey(g)) >= 0 : false;
      g.classList.toggle('ix-shut', !open);
      b.setAttribute('aria-expanded', String(open));
    });
  }
  function navOpenActive(r) {
    var act = r.name === 'home' ? '' : r.name === 'conv' ? '/talk' : '/docs';
    var h = act && document.querySelector('#ixNav .ix-gh[data-r="' + act + '"]');
    var g = h && h.closest('.ix-grp');
    if (g && g.classList.contains('ix-shut')) { g.classList.remove('ix-shut'); var b = g.querySelector('.ix-tg'); if (b) b.setAttribute('aria-expanded', 'true'); }
  }

  // ---------- routing ----------
  function route() {
    var h = location.hash || '';
    var p = h.slice(2).replace(/\/+$/, '');
    if (/^conversation(\/|$)/.test(p)) { location.replace('#/talk' + p.slice(12)); return { name: 'conv', path: '/talk', sub: 'talk' }; } // link cũ
    if (/^talk(\/[\w-]+)?$/.test(p)) return { name: 'conv', path: '/' + p, sub: p };
    if (h.indexOf('#/docs') !== 0) return { name: 'home' };
    var mv = /^docs\/viu([12])(?:\/u(\d+))?$/.exec(p);
    if (mv) return { name: 'viu' + mv[1], path: '/docs/viu' + mv[1], unit: mv[2] ? +mv[2] : null };
    if (/^docs\/vocab-100(\/d\/\d+)?$/.test(p)) return { name: 'v100', path: '/docs/vocab-100', sub: p };
    if (/^docs\/improve(\/(l1|l2|cards))?$/.test(p)) return { name: 'improve', path: '/docs/improve', sub: p };
    if (p === 'docs/a1-a2/notes') return { name: 'notes', path: '/docs/a1-a2/notes' };
    if (p === 'docs/a1-a2') return { name: 'plan', path: '/docs/a1-a2' };
    return { name: 'docs', path: '/docs' };
  }

  function setChrome(r) {
    var docs = r.name !== 'home';
    document.body.classList.toggle('ix-docs', docs);
    vHome.hidden = docs; vDocs.hidden = !docs;
    tocHome.hidden = docs; tocDocs.hidden = !docs;
    $$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === (r.name === 'conv' ? 'talk' : docs ? 'docs' : 'home');
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('#ixNav [data-r]').forEach(function (a) {
      var k = a.getAttribute('data-r');
      a.classList.toggle('cur', docs ? k === r.path : k === 'home');
    });
    navOpenActive(r);
    var tt = r.name === 'conv' && window.HubConversation ? window.HubConversation.title(r.sub) : r.name === 'improve' && window.HubImprove ? window.HubImprove.title(r.sub) : r.name === 'v100' && window.HubVocab100 ? window.HubVocab100.title(r.sub) : { docs: 'Docs', viu1: 'Vocabulary In Use - 01', viu2: 'Vocabulary In Use - 02', plan: 'A1 - A2', notes: 'A1 - A2 · Lưu ý học' }[r.name];
    document.title = docs ? (tt + ' · Study Hub') : 'Study Hub · English & Cisco';
  }

  function render(keepScroll) {
    var r = route();
    var wasDocs = document.body.classList.contains('ix-docs');
    setChrome(r);
    if (r.name !== 'conv' && window.HubConversation) window.HubConversation.close();
    if (r.name === 'conv') {
      if (window.HubConversation) window.HubConversation.render(r.sub, vDocs, tocDocs, keepScroll, render);
      else vDocs.innerHTML = '<div class="card dv-hero"><p>Thiếu hub-conversation.js.</p></div>';
      return;
    }
    if (r.name === 'home') {
      // anchor (#ix-en…) bị bỏ qua khi vHome đang ẩn → cuộn lại sau khi hiện
      var tg = wasDocs && location.hash && document.getElementById(location.hash.slice(1));
      if (tg) tg.scrollIntoView(); else if (wasDocs) window.scrollTo(0, 0);
      return;
    }
    if (r.name === 'v100') {
      if (window.HubVocab100) window.HubVocab100.render(r.sub, vDocs, tocDocs, keepScroll, render);
      else vDocs.innerHTML = '<div class="card dv-hero"><p>Thiếu hub-vocab100.js.</p></div>';
      return;
    }
    if (r.name === 'improve') {
      if (window.HubImprove) window.HubImprove.render(r.sub, vDocs, tocDocs, keepScroll, render);
      else vDocs.innerHTML = '<div class="card dv-hero"><p>Thiếu hub-improve.js.</p></div>';
      return;
    }
    var y = window.scrollY;
    if ((r.name === 'plan' || r.name === 'notes' || r.name === 'docs') && !data && !loadErr) {
      vDocs.innerHTML = '<div class="card dv-hero"><p>Đang tải checklist…</p></div>';
      ensureData().then(function () { render(false); updateCounts(); });
      if (r.name !== 'docs') return;
    }
    var html = r.name === 'viu1' || r.name === 'viu2' ? viewViu(r.name === 'viu2' ? 2 : 1, r.unit) : r.name === 'plan' ? viewPlan() : r.name === 'notes' ? viewNotes() : viewDocsHome();
    vDocs.innerHTML = html;
    tocDocs.innerHTML = tocFor(r.name);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  // ---------- views ----------
  function crumb(items) {
    return '<nav class="dv-crumb"><a href="index.html#ix-top">Trang chủ</a>' + items.map(function (x) {
      return '<span>/</span>' + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span style="color:#111">' + esc(x[0]) + '</span>');
    }).join('') + '</nav>';
  }

  function viewDocsHome() {
    return crumb([['Docs']]) +
      '<section class="card dv-hero m-grid-surface"><div class="pill"><i></i><span>Docs · Practice Studio</span></div>' +
      '<h1>Docs · Practice Studio</h1><p>Tài liệu luyện tập kèm UI làm bài: lộ trình từ vựng 100 ngày và bài Writing Introduce Yourself.</p></section>' +
      '<div class="dv-grid">' +
      '<article class="card hov dv-card"><div class="hh" style="margin:0"><span class="sx-logo lg">100</span><span><h2>Từ vựng chuyên sâu · 100 ngày</h2><p style="font-size:12px;color:var(--m-t3)">15 từ/ngày · A1 → B2 · công việc &amp; đời sống</p></span></div>' +
      '<p>Mỗi từ học đủ họ từ, V-s/V-ing/V2/V3, collocation, 8 cấu trúc theo level và nhóm câu đối chiếu; kèm hội thoại + bài viết mỗi ngày.</p>' +
      '<div class="hb"><a class="bp" href="#/docs/vocab-100"><span>Mở lộ trình</span><span>→</span></a></div></article>' +
      '<article class="card hov dv-card"><div class="hh" style="margin:0"><span class="sx-logo lg">B1</span><span><h2>Introduce Yourself</h2><p style="font-size:12px;color:var(--m-t3)">Writing giới thiệu bản thân · Phần 1 · Phần 2 · Phần 3 Flashcard</p></span></div>' +
      '<p>Chấm và nâng cấp bài giới thiệu bản thân từng câu: cụm từ, ngữ pháp, từ nối, cách triển khai ý — kèm nghĩa tiếng Việt và flashcard học nhanh.</p>' +
      '<div class="hb"><a class="bp" href="#/docs/improve"><span>Mở bài</span><span>→</span></a><a class="bs" href="#/docs/improve/cards"><span>Flashcard</span></a></div></article>' +
      '</div>';
  }

  function viewViu(b, unit) {
    var name = 'Vocabulary In Use - 0' + b, file = '/docs/ViU_' + b + '.html', src = file + (unit ? '#u' + unit : '');
    var desc = b === 1
      ? 'File gốc <span class="chip">' + file + '</span> hiển thị ngay bên dưới. Muốn làm quiz / flashcard thì mở Practice UI.'
      : 'Pre-intermediate &amp; Intermediate · 100 Unit. File gốc <span class="chip">' + file + '</span> hiển thị ngay bên dưới. Muốn làm quiz / flashcard thì mở Practice UI.';
    return crumb([['Docs', '#/docs'], [name]]) +
      '<section class="card dv-hero"><h1>' + name + (unit ? ' · Unit ' + unit : '') + '</h1><p>' + desc + '</p>' +
      '<div class="dv-stats" style="margin-top:16px"><div class="dv-acts" style="margin-left:0">' + '<a class="bp sm" href="/docs' + (b === 2 ? '?book=2' : '') + '">Practice UI ↗</a>' +
      '<a class="bs sm" href="' + src + '" target="_blank" rel="noopener">Mở file ở tab mới ↗</a></div></div></section>' +
      '<div class="dv-frame"><iframe src="' + src + '" title="ViU_' + b + '" loading="lazy"></iframe></div>';
  }

  function tabs(cur) {
    var t = totals();
    return '<nav class="dv-tabs"><a href="#/docs/a1-a2"' + (cur === 'plan' ? ' class="on"' : '') + '>Lộ trình 14 ngày <span class="n">' + t.days + '/' + days().length + '</span></a>' +
      '<a href="#/docs/a1-a2/notes"' + (cur === 'notes' ? ' class="on"' : '') + '>Lưu ý học <span class="n">' + wDone() + '/' + wItems().length + '</span></a></nav>';
  }

  function heroA1(sub) {
    var t = totals(), nd = nextDay(), td = todayDay();
    return '<section class="card dv-hero m-grid-surface"><div class="pill"><i></i><span>Docs · Checklist · data: /data/a1-a2-checklist.json</span></div>' +
      '<h1>' + esc(data.title) + '</h1><p>' + esc(sub || data.subtitle) + ' · <b>' + esc(data.dailyTime) + '</b></p>' +
      '<div class="dv-stats"><div class="stat"><b>' + t.days + '/' + days().length + '</b><span>ngày hoàn thành</span></div>' +
      '<div class="stat"><b>' + t.done + '/' + t.total + '</b><span>mục đã check</span></div>' +
      '<div class="stat"><b>' + t.pct + '%</b><span>tổng tiến độ</span></div>' +
      '<label class="dv-date">Ngày bắt đầu<input type="date" data-act="start" value="' + esc(P.start || '') + '"></label>' +
      '<div class="dv-acts"><button type="button" class="bs sm" data-act="export">⬇ Export JSON</button>' +
      '<label class="bs sm">⬆ Import<input type="file" accept="application/json,.json" class="dv-file" data-act="import"></label>' +
      '<button type="button" class="bs sm danger" data-act="reset">↺ Reset</button></div></div>' +
      '<div class="pbar" style="margin-top:16px"><i style="width:' + t.pct + '%"></i></div>' +
      '<div class="dv-next">' +
      (td ? '<span>📅 Hôm nay theo lịch: <a href="#" data-go="d-' + td + '">Ngày ' + td + '</a></span>' : '') +
      (nd ? '<span>▶ Học tiếp: <a href="#" data-go="d-' + nd.day + '">Ngày ' + nd.day + ' · ' + esc(nd.title) + '</a></span>' : '<span style="color:#047857;font-weight:600">🎉 Đã hoàn thành toàn bộ lộ trình A1 - A2!</span>') +
      '</div>' + (msg ? '<div class="dv-msg">' + esc(msg) + '</div>' : '') + '</section>';
  }

  function viewPlan() {
    if (loadErr) return '<div class="card dv-hero"><p>' + esc(loadErr) + '</p></div>';
    var td = todayDay(), a = data.analysis;
    var out = crumb([['Docs', '#/docs'], ['A1 - A2']]) + heroA1() + tabs('plan');
    out += '<details class="card dv-ana"><summary>🔍 Phân tích checklist gốc (30 ngày) &amp; lý do phân bổ lại</summary><div class="dv-ana-g">' +
      '<div><h4 style="color:#047857">✓ Điểm tốt</h4><ul class="dv-ul">' + a.strengths.map(li).join('') + '</ul></div>' +
      '<div><h4 style="color:#B45309">⚠ Còn thiếu / chưa ổn</h4><ul class="dv-ul">' + a.gaps.map(li).join('') + '</ul></div>' +
      '<div><h4>↻ Đã điều chỉnh</h4><ul class="dv-ul">' + a.changes.map(li).join('') + '</ul></div></div></details>';
    out += '<div class="dv-filter">' + [['all', 'Tất cả'], ['pending', 'Chưa xong'], ['done', 'Đã xong']].map(function (f) {
      return '<button type="button" data-act="filter" data-v="' + f[0] + '"' + (filter === f[0] ? ' class="on"' : '') + '>' + f[1] + '</button>';
    }).join('') + '</div>';
    data.weeks.forEach(function (w) {
      var wd = w.days.reduce(function (s, d) { return s + dDone(d); }, 0), wt = w.days.reduce(function (s, d) { return s + d.items.length; }, 0);
      var list = w.days.filter(function (d) { return filter === 'all' || (filter === 'done' ? isDayDone(d) : !isDayDone(d)); });
      out += '<section class="ck-week"><div class="ck-wh"><h2>' + esc(w.title) + '</h2><span class="cnt">' + wd + '/' + wt + '</span></div><p class="ck-goal">🎯 ' + esc(w.goal) + '</p>';
      if (!list.length) out += '<div class="ck-empty">Không có ngày nào khớp bộ lọc.</div>';
      list.forEach(function (d) { out += dayCard(d, td); });
      out += '</section>';
    });
    return out;
  }
  function li(t) { return '<li>' + esc(t) + '</li>'; }

  function dayCard(d, td) {
    var dc = dDone(d), done = isDayDone(d), pct = d.items.length ? Math.round(dc / d.items.length * 100) : 0, note = P.notes[String(d.day)] || '';
    var h = '<article class="card ck-day' + (done ? ' done' : '') + (td === d.day ? ' today' : '') + '" id="d-' + d.day + '">' +
      '<div class="ck-dh"><div><div class="ck-meta"><span class="ck-dn">Ngày ' + d.day + '</span><span class="ck-tag ' + esc(d.tag) + '">' + esc(TAG[d.tag] || d.tag) + '</span>' +
      (td === d.day ? '<span class="ck-tag today">Hôm nay</span>' : '') + '</div><h3>' + esc(d.title) + '</h3></div>' +
      '<div class="ck-dr"><span class="cnt">' + dc + '/' + d.items.length + '</span><button type="button" class="bs sm" data-act="day" data-day="' + d.day + '">' + (done ? 'Bỏ check' : 'Check hết') + '</button></div></div>' +
      '<div class="pbar"><i style="width:' + pct + '%"></i></div>';
    if (d.remark) h += '<div class="ck-rm"><b>Remark:</b> ' + esc(d.remark) + ' <span>· Từ bản gốc: ' + d.origin.map(function (n) { return 'Ngày ' + n; }).join(', ') + '</span></div>';
    h += '<ul class="ck-list">' + d.items.map(function (it) {
      var on = !!P.done[it.id];
      return '<li><label class="ck-row' + (on ? ' on' : '') + '"><input type="checkbox" data-act="item" data-id="' + esc(it.id) + '"' + (on ? ' checked' : '') + '>' +
        '<span class="tx"><span class="ck-type ty-' + esc(it.type) + '">' + esc(TYPE[it.type] || it.type) + '</span><span class="t">' + esc(it.text) + '</span>' +
        (it.remark ? '<small>ℹ ' + esc(it.remark) + '</small>' : '') + '</span>' +
        (on ? '<time>' + fmt(P.done[it.id]) + '</time>' : '') + '</label></li>';
    }).join('') + '</ul>';
    h += '<details class="ck-note"' + (note ? ' open' : '') + '><summary>✎ Ghi chú của bạn' + (note ? '' : ' (lỗi sai, từ mới, link bài tập…)') + '</summary>' +
      '<textarea data-note="' + d.day + '" placeholder="VD: Hay quên thêm s cho he/she/it…">' + esc(note) + '</textarea></details>';
    return h + '</article>';
  }

  function viewNotes() {
    if (loadErr) return '<div class="card dv-hero"><p>' + esc(loadErr) + '</p></div>';
    var n = data.notes;
    if (!n) return crumb([['Docs', '#/docs'], ['A1 - A2', '#/docs/a1-a2'], ['Lưu ý học']]) + tabs('notes') + '<div class="card dv-hero"><p>Chưa có dữ liệu lưu ý học.</p></div>';
    var wi = wItems(), wd = wDone(), all = wi.length && wd === wi.length;
    var out = crumb([['Docs', '#/docs'], ['A1 - A2', '#/docs/a1-a2'], ['Lưu ý học']]) + heroA1('Lưu ý học: kiểm tra câu, kiến thức mở rộng, họ từ, lỗi hay gặp') + tabs('notes') + '<div class="nt-grid">';
    // 1. writing checklist
    out += '<section class="card nt-card" id="nt-1"><div class="nt-head"><h2>1. ' + esc(n.writingChecklist.title) + '</h2><span class="cnt">' + wd + '/' + wi.length + '</span></div>' +
      '<p class="nt-desc">' + esc(n.writingChecklist.description) + '</p>' +
      '<div class="pbar wc-bar' + (all ? ' ok' : '') + '"><i style="width:' + (wi.length ? wd / wi.length * 100 : 0) + '%"></i></div>' +
      '<ul class="ck-list">' + wi.map(function (w, i) {
        var on = !!P.writing[w.id];
        return '<li><label class="ck-row' + (on ? ' on' : '') + '"><input type="checkbox" data-act="writing" data-id="' + esc(w.id) + '"' + (on ? ' checked' : '') + '>' +
          '<span class="tx"><span class="t">' + (i + 1) + '. ' + esc(w.text) + '</span>' + (w.example ? '<small class="ex">' + esc(w.example) + '</small>' : '') + '</span></label></li>';
      }).join('') + '</ul>' +
      (all ? '<div class="ck-rm ok">✓ Câu / bài đã qua đủ ' + wi.length + ' bước kiểm tra — sẵn sàng gửi!</div>' : '') +
      '<div class="wc-acts"><button type="button" class="bp sm" data-act="newcheck">↻ Kiểm tra câu mới</button>' +
      '<button type="button" class="bs sm" data-act="copy">⧉ Sao chép checklist</button>' +
      '<span class="cnt">Đã kiểm tra: ' + P.checkedSentences + ' câu/bài</span></div></section>';
    // 2. extended topics
    var et = n.extendedTopics;
    out += '<section class="card nt-card" id="nt-2"><h2>2. ' + esc(et.title) + '</h2><p class="nt-desc">' + esc(et.description) + '</p><div class="nt-wrap"><table class="nt-table">' +
      '<thead><tr><th>Chủ đề</th><th>Ví dụ</th><th>Giai đoạn</th><th>Trong lộ trình</th></tr></thead><tbody>' +
      et.rows.map(function (r) {
        return '<tr><td class="b">' + esc(r.topic) + '</td><td><i>' + esc(r.example) + '</i></td><td><span class="lv lv-' + esc(r.level.slice(0, 2).toLowerCase()) + '">' + esc(r.level) + '</span></td>' +
          '<td>' + (r.day ? '<a href="#" data-goday="' + r.day + '">Ngày ' + r.day + ' →</a>' : '<span style="color:var(--m-zinc4);font-size:12px">Sau lộ trình</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
    // 3. word family
    var wf = n.wordFamily;
    out += '<section class="card nt-card" id="nt-3"><h2>3. ' + esc(wf.title) + '</h2><p class="nt-desc">' + esc(wf.description) + '</p><div class="nt-wrap"><table class="nt-table">' +
      '<thead><tr><th>Verb</th><th>Noun</th><th>Adjective</th><th>Adverb</th></tr></thead><tbody>' +
      wf.rows.map(function (r) { return '<tr><td class="wf-v">' + esc(r.verb) + '</td><td class="wf-n">' + esc(r.noun) + '</td><td class="wf-a">' + esc(r.adjective) + '</td><td class="wf-d">' + esc(r.adverb) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' + (wf.footnote ? '<p class="nt-foot">' + esc(wf.footnote) + '</p>' : '') +
      '<div class="ck-rm"><b>Mẹo nhận diện bằng hậu tố</b><ul class="dv-ul" style="margin-top:4px">' + wf.suffixTips.map(li).join('') + '</ul></div></section>';
    // 4. common mistakes
    var cm = n.commonMistakes;
    out += '<section class="card nt-card" id="nt-4"><h2>4. ' + esc(cm.title) + '</h2><p class="nt-desc">' + esc(cm.description) + '</p><div class="nt-wrap"><table class="nt-table">' +
      '<thead><tr><th>✗ Sai</th><th>✓ Đúng</th><th>Vì sao</th></tr></thead><tbody>' +
      cm.rows.map(function (r) { return '<tr><td class="wrong">' + esc(r.wrong) + '</td><td class="right">' + esc(r.right) + '</td><td>' + esc(r.why) + '</td></tr>'; }).join('') +
      '</tbody></table></div></section>';
    // 5. IT vocab
    var iv = n.itVocab;
    out += '<section class="card nt-card" id="nt-5"><h2>5. ' + esc(iv.title) + '</h2><p class="nt-desc">' + esc(iv.description) + '</p><div class="nt-chips">' +
      iv.groups.map(function (g) { return '<div><h4>' + esc(g.name) + '</h4><div>' + g.items.map(function (x) { return '<span class="nt-chip">' + esc(x) + '</span>'; }).join('') + '</div></div>'; }).join('') +
      '</div></section>';
    // 6. tips
    out += '<section class="card nt-card" id="nt-6"><h2>6. ' + esc(n.studyTips.title) + '</h2><ul class="dv-ul">' + n.studyTips.items.map(li).join('') + '</ul></section>';
    return out + '</div>';
  }

  function tocFor(name) {
    var box = '';
    if (data && (name === 'plan' || name === 'notes')) {
      var t = totals();
      box = '<div class="tbox"><b>Tiến độ A1 - A2</b><br>' + t.done + '/' + t.total + ' mục đã check<div class="pbar" style="margin-top:8px"><i style="width:' + t.pct + '%"></i></div>' +
        '<div class="row"><span>Ngày ' + t.days + '/' + days().length + '</span><span>' + t.pct + '%</span></div></div>';
    }
    if (name === 'plan' && data) {
      return '<div class="toc-hd">Trên trang này</div><div class="toc">' + days().map(function (d) {
        return '<a data-go="d-' + d.day + '"' + (isDayDone(d) ? ' class="ok"' : '') + '>Ngày ' + d.day + ' · ' + esc(d.title) + '</a>';
      }).join('') + '</div>' + box;
    }
    if (name === 'notes' && data && data.notes) {
      var n = data.notes;
      return '<div class="toc-hd">Trên trang này</div><div class="toc">' + [n.writingChecklist, n.extendedTopics, n.wordFamily, n.commonMistakes, n.itVocab, n.studyTips].map(function (s, i) {
        return '<a data-go="nt-' + (i + 1) + '">' + (i + 1) + '. ' + esc(s.title) + '</a>';
      }).join('') + '</div>' + box;
    }
    return '<div class="toc-hd">Docs</div><div class="toc"><a href="#/docs/vocab-100">Từ vựng 100 ngày</a><a href="#/docs/improve">Introduce Yourself</a></div>';
  }

  // ---------- actions ----------
  function flash(t) { msg = t; clearTimeout(msgTimer); msgTimer = setTimeout(function () { msg = ''; render(true); }, 3500); render(true); }
  function go(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g && (vDocs.contains(g) || tocDocs.contains(g))) {
      e.preventDefault();
      var id = g.getAttribute('data-go');
      if (!document.getElementById(id) && filter !== 'all') { filter = 'all'; render(true); }
      go(id); return;
    }
    var gd = e.target.closest('[data-goday]');
    if (gd) { e.preventDefault(); filter = 'all'; location.hash = '#/docs/a1-a2'; var n = gd.getAttribute('data-goday'); setTimeout(function () { go('d-' + n); }, 30); return; }
    var b = e.target.closest('button[data-act]');
    if (!b || !vDocs.contains(b)) return;
    var act = b.getAttribute('data-act');
    if (act === 'filter') { filter = b.getAttribute('data-v'); render(true); }
    else if (act === 'day') {
      var d = days().filter(function (x) { return String(x.day) === b.getAttribute('data-day'); })[0]; if (!d) return;
      var mark = !isDayDone(d), now = new Date().toISOString();
      d.items.forEach(function (i) { if (mark) { if (!P.done[i.id]) P.done[i.id] = now; } else delete P.done[i.id]; });
      saveP(); render(true);
    }
    else if (act === 'export') exportP();
    else if (act === 'reset') {
      if (!confirm('Xoá toàn bộ tiến độ, ghi chú và Writing Checklist của A1 - A2? (Nên Export JSON trước để backup)')) return;
      P = emptyP(); saveP(); render(true);
    }
    else if (act === 'newcheck') {
      if (wItems().length && wDone() === wItems().length) P.checkedSentences++;
      P.writing = {}; saveP(); render(true);
    }
    else if (act === 'copy') {
      var txt = [data.notes.writingChecklist.title].concat(wItems().map(function (i) { return '[ ] ' + i.text; })).join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
        .then(function () { flash('Đã sao chép Writing Checklist!'); }, function () { flash('Trình duyệt không cho phép sao chép.'); });
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target; if (!vDocs.contains(el)) return;
    var act = el.getAttribute('data-act');
    if (act === 'item') { var id = el.getAttribute('data-id'); if (el.checked) P.done[id] = new Date().toISOString(); else delete P.done[id]; saveP(); render(true); }
    else if (act === 'writing') { var wid = el.getAttribute('data-id'); if (el.checked) P.writing[wid] = true; else delete P.writing[wid]; saveP(); render(true); }
    else if (act === 'start') { P.start = el.value || null; saveP(); render(true); }
    else if (act === 'import') importP(el);
  });

  document.addEventListener('input', function (e) {
    var el = e.target; if (!vDocs.contains(el) || !el.hasAttribute('data-note')) return;
    var k = el.getAttribute('data-note');
    if (el.value.trim()) P.notes[k] = el.value; else delete P.notes[k];
    saveP();
  });

  function exportP() {
    var payload = Object.assign({ checklist: (data && data.id) || 'a1-a2', version: (data && data.version) || 1, exportedAt: new Date().toISOString() }, P);
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    var a = document.createElement('a'); a.href = url; a.download = 'a1-a2-progress-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function importP(input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var j = JSON.parse(String(rd.result));
        if (j && j.checklist && j.checklist !== 'a1-a2') throw new Error('File không phải của checklist A1 - A2');
        P = norm(j); saveP(); flash('Đã import ' + Object.keys(P.done).length + ' mục hoàn thành.');
      } catch (err) { flash('Import lỗi: ' + err.message); }
    };
    rd.readAsText(f);
  }

  window.addEventListener('hashchange', function () { render(false); });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { P = loadP(); if (route().name !== 'home') render(true); else updateCounts(); } });
  ensureData().then(updateCounts);
  navInit();
  render(false);
})();
