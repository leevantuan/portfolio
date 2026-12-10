/* ===== Study Hub · Từ vựng chuyên sâu 100 ngày =====
 * Hash routes (được hub-docs.js gọi tới):
 *   #/docs/vocab-100          → tổng quan: phương pháp, 4 giai đoạn A1 → B2, lưới 100 ngày, lịch ôn
 *   #/docs/vocab-100/d/<n>    → chi tiết ngày n: 15 từ, bóc tách từ, 8 cấu trúc, câu đối chiếu, hội thoại, bài viết
 * Dữ liệu: /data/vocab-100.json (meta + outline) + /data/vocab-100/<stage>.json (nội dung từng ngày)
 * Tiến độ: localStorage 'vocab100-progress-v1'
 */
(function () {
  'use strict';
  var META_URL = '/data/vocab-100.json';
  var KEY = 'vocab100-progress-v1';
  var DAY = 864e5;
  var RV = [[1, '+1 ngày'], [7, '+7 ngày'], [30, '+30 ngày']];
  var POS = { v: 'verb', n: 'noun', adj: 'adj', adv: 'adv', phr: 'phrase', prep: 'prep' };

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var meta = null, metaErr = '', metaLoading = null;
  var stageData = {}, stageErr = {}, stageLoading = {};
  var host = null; // { vDocs, tocDocs, rerender }
  var msg = '', msgTimer = null;
  var P = loadP();

  // ---------- progress ----------
  function emptyP() { return { known: {}, done: {}, rev: {}, notes: {}, writing: {}, start: null }; }
  function norm(o) {
    var r = emptyP();
    if (!o || typeof o !== 'object') return r;
    ['known', 'done', 'rev', 'notes', 'writing'].forEach(function (k) {
      if (o[k] && typeof o[k] === 'object') Object.keys(o[k]).forEach(function (x) { if (o[k][x]) r[k][x] = o[k][x]; });
    });
    if (typeof o.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.start)) r.start = o.start;
    return r;
  }
  function loadP() { try { return norm(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return emptyP(); } }
  function saveP() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage blocked */ } updateCounts(); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(); }
  function fmtD(t) { var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getDate()) + '/' + p(d.getMonth() + 1); }

  // ---------- data ----------
  function ensureMeta() {
    if (meta || metaErr) return Promise.resolve();
    if (!metaLoading) {
      metaLoading = fetch(META_URL, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { meta = j; })
        .catch(function (e) { metaErr = 'Không tải được ' + META_URL + ' (' + e.message + ').'; });
    }
    return metaLoading;
  }
  function stageOf(d) { if (!meta) return null; for (var i = 0; i < meta.stages.length; i++) { var s = meta.stages[i]; if (d >= s.from && d <= s.to) return s; } return null; }
  function ensureStage(id) {
    if (stageData[id] || stageErr[id]) return Promise.resolve();
    if (!stageLoading[id]) {
      var url = meta.content[id];
      stageLoading[id] = fetch(url, { cache: 'no-cache' })
        .then(function (r) { if (r.status === 404) return { days: {} }; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { stageData[id] = j && j.days ? j.days : {}; })
        .catch(function (e) { stageErr[id] = 'Không tải được ' + url + ' (' + e.message + ').'; stageData[id] = {}; });
    }
    return stageLoading[id];
  }
  function ensureAllStages() { return Promise.all(meta.stages.map(function (s) { return ensureStage(s.id); })); }
  function outline(d) { var o = meta.outline[d - 1]; return o ? { d: o[0], c: o[1], t: o[2], vi: o[3], src: parseSrc(o[4]), focus: o[5] } : null; }
  function parseSrc(s) { return String(s || '').split(',').filter(Boolean).map(function (x) { var p = x.split(':'); return { b: +p[0], u: +p[1] }; }); }
  function content(d) { var s = stageOf(d); return s && stageData[s.id] ? stageData[s.id][String(d)] || null : null; }
  function kid(d, i) { return d + '-' + i; }
  function dayKnown(d) { var c = content(d); if (!c) return 0; return c.items.filter(function (_, i) { return P.known[kid(d, i)]; }).length; }
  function totals() {
    var days = 0, known = Object.keys(P.known).length, ready = 0;
    for (var d = 1; d <= 100; d++) { if (P.done[d]) days++; if (content(d)) ready++; }
    return { days: days, known: known, ready: ready, pct: Math.round(days) };
  }
  function schedDay() {
    if (!P.start) return null;
    var p = P.start.split('-').map(Number), s = new Date(p[0], p[1] - 1, p[2]).getTime();
    var x = Math.round((today() - s) / DAY) + 1;
    return x >= 1 && x <= 100 ? x : null;
  }
  function nextDay() { for (var d = 1; d <= 100; d++) if (!P.done[d]) return d; return null; }
  function dueList() {
    var out = [];
    Object.keys(P.done).forEach(function (d) {
      RV.forEach(function (r, i) { var t = P.done[d] + r[0] * DAY; if (t <= today() && !P.rev[d + '-' + i]) out.push({ d: +d, i: i, l: r[1], t: t }); });
    });
    return out.sort(function (a, b) { return a.t - b.t; });
  }
  function updateCounts() {
    var t = { days: Object.keys(P.done).length };
    $$('[data-v100="plan"]').forEach(function (el) { el.textContent = t.days + '/100'; });
  }

  // ---------- sentence builder ----------
  function firstSense(s) { return String(s || '').replace(/\(.*?\)/g, '').split(/[,;/]/)[0].trim(); }
  function theForm(o) { return o.replace(/^(a|an)\s+/i, 'the '); }
  var SING_S = /(ss|us|is|news|access|series|species|physics|politics|economics|maths|means|analysis)$/i;
  function isPlural(o) {
    var head = String(o).split(/\s+(of|for|to|in|on|at|with|from|about)\s+/)[0].trim(), w = head.split(/\s+/).pop() || '';
    if (/^(people|children|staff|data|equipment|police|men|women|feet|teeth|mice)$/i.test(w)) return /^(people|children|police|men|women|feet|teeth|mice)$/i.test(w);
    return /s$/i.test(w) && !SING_S.test(w) && !/^(the|a|an|my|your|this|that)$/i.test(w);
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function toYou(s) { return s.replace(/\bmyself\b/g, 'yourself').replace(/\bmy\b/g, 'your'); }
  function toHer(s) { return s.replace(/\bmyself\b/g, 'herself').replace(/\bmy\b/g, 'her'); }
  function fill(tpl, it) {
    var f = it.f || [];
    var o = it.o || '', ov = it.ov || '', vv = it.vv || firstSense(it.vi);
    if (/\b(you|Do you|Did you|Have you)\b/.test(tpl.split('{')[0]) || /^(Do|Did|Have) you/.test(tpl) || /^You /.test(tpl)) o = toYou(o);
    if (/^She said/.test(tpl)) o = toHer(o);
    if (/\{O\} (is|was) /.test(tpl) && isPlural(theForm(o))) tpl = tpl.replace('{O} is ', '{O} are ').replace('{O} was ', '{O} were ');
    var s = tpl.replace(/\{v\}/g, it.w).replace(/\{vs\}/g, f[0] || '').replace(/\{ving\}/g, f[1] || '').replace(/\{v2\}/g, f[2] || '').replace(/\{v3\}/g, f[3] || '')
      .replace(/\{O\}/g, cap(theForm(o))).replace(/\{o\}/g, o).replace(/\{OV\}/g, cap(ov.replace(/^(một|những|các) /i, ''))).replace(/\{ov\}/g, ov).replace(/\{vv\}/g, vv);
    return s.replace(/\s+([.,?!])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  // Động từ trạng thái: thường không dùng ở thì tiếp diễn → bỏ qua câu tiếp diễn (item có thể ép bằng "ns": 1)
  var STATIVE = ['like', 'love', 'hate', 'want', 'need', 'prefer', 'know', 'understand', 'believe', 'remember', 'own', 'belong', 'belong to', 'contain', 'cost', 'afford', 'mean', 'seem', 'agree', 'depend', 'depend on', 'consist of', 'deserve', 'recognise', 'realise', 'suppose', 'doubt', 'fancy', 'mind', 'owe', 'possess', 'include', 'involve', 'matter', 'resemble', 'appreciate'];
  function stative(it) { return it.ns === 1 || STATIVE.indexOf(String(it.w).toLowerCase()) >= 0; }
  var NO_CONT = '— động từ trạng thái, thường không dùng ở thì tiếp diễn';
  function drillRows(it, stage) {
    return stage.drills.map(function (k) {
      var st = meta.structures[k];
      if (!st) return null;
      if (st.passive && (it.np || !it.o)) return [st.label, '— không dùng bị động với cụm này (nội động từ / không có tân ngữ)', '', true];
      if (/\{ving\}/.test(st.en) && /Continuous/.test(st.label) && stative(it)) return [st.label, NO_CONT, '', true];
      return [st.label, fill(st.en, it), fill(st.vi, it)];
    }).filter(Boolean);
  }
  function contrastRows(it) {
    return meta.contrast.map(function (c) {
      if (/\{ving\}/.test(c[0]) && stative(it)) return [NO_CONT, '', true];
      return [fill(c[0], it), fill(c[1], it)];
    });
  }

  // ---------- views ----------
  function crumb(items) {
    return '<nav class="dv-crumb"><a href="index.html#ix-top">Trang chủ</a>' + items.map(function (x) {
      return '<span>/</span>' + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span style="color:#111">' + esc(x[0]) + '</span>');
    }).join('') + '</nav>';
  }
  function srcLinks(src) {
    return src.map(function (s) {
      return '<a class="vx-src" href="#/docs/viu' + s.b + '/u' + s.u + '" title="Mở unit gốc trong Hub">ViU ' + s.b + ' · U' + s.u + '</a>';
    }).join('');
  }
  function ctxBadge(c) { return c === 'w' ? '<span class="vx-ctx w">Công việc</span>' : '<span class="vx-ctx l">Đời sống</span>'; }

  function viewHome() {
    var t = totals(), due = dueList(), sd = schedDay(), nd = nextDay(), m = meta.method;
    var out = crumb([['Docs', '#/docs'], ['Từ vựng 100 ngày']]);
    out += '<section class="card dv-hero m-grid-surface"><div class="pill"><i></i><span>Docs · data: /data/vocab-100.json</span></div>' +
      '<h1>' + esc(meta.title) + '</h1><p>' + esc(meta.subtitle) + ' · <b>' + esc(meta.dailyTime) + '</b></p>' +
      '<div class="dv-stats"><div class="stat"><b>' + t.days + '/100</b><span>ngày đã học</span></div>' +
      '<div class="stat"><b>' + t.known + '</b><span>từ đã thuộc</span></div>' +
      '<div class="stat"><b>' + due.length + '</b><span>lượt ôn đến hạn</span></div>' +
      '<div class="stat"><b>' + t.ready + '/100</b><span>ngày đã có nội dung</span></div>' +
      '<label class="dv-date">Ngày bắt đầu<input type="date" data-vact="start" value="' + esc(P.start || '') + '"></label>' +
      '<div class="dv-acts"><button type="button" class="bs sm" data-vact="export">⬇ Export JSON</button>' +
      '<label class="bs sm">⬆ Import<input type="file" accept="application/json,.json" class="dv-file" data-vact="import"></label>' +
      '<button type="button" class="bs sm danger" data-vact="reset">↺ Reset</button></div></div>' +
      '<div class="pbar" style="margin-top:16px"><i style="width:' + t.days + '%"></i></div>' +
      '<div class="dv-next">' + (sd ? '<span>📅 Hôm nay theo lịch: <a href="#/docs/vocab-100/d/' + sd + '">Ngày ' + sd + '</a></span>' : '') +
      (nd ? '<span>▶ Học tiếp: <a href="#/docs/vocab-100/d/' + nd + '">Ngày ' + nd + ' · ' + esc(outline(nd).vi) + '</a></span>' : '<span style="color:#047857;font-weight:600">🎉 Đã hoàn thành 100 ngày!</span>') +
      '</div>' + (msg ? '<div class="dv-msg">' + esc(msg) + '</div>' : '') + '</section>';

    // method
    var ex = m.example;
    out += '<section class="card nt-card" id="vx-method"><h2>Phương pháp học một từ chuyên sâu</h2><p class="nt-desc">' + esc(m.intro) + '</p>' +
      '<div class="vx-mgrid"><div><h4 class="vx-h4">Ví dụ: ' + esc(ex.word) + ' – ' + esc(ex.vi) + '</h4><div class="nt-wrap"><table class="nt-table"><thead><tr><th>Thành phần</th><th>Nội dung</th></tr></thead><tbody>' +
      ex.family.concat(ex.forms).map(function (r) { return '<tr><td class="b">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
      ex.collocations.map(function (c) { return '<tr><td class="b">Collocation</td><td>' + esc(c) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div><div><h4 class="vx-h4">Quy trình mỗi ngày</h4><ol class="vx-steps">' +
      m.steps.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ol></div></div></section>';

    // reviews
    out += '<section class="card nt-card" id="vx-review"><div class="nt-head"><h2>🔁 Hôm nay cần ôn</h2><span class="cnt">' + due.length + '</span></div>' +
      (due.length ? '<ul class="ck-list">' + due.map(function (x) {
        var o = outline(x.d);
        return '<li><label class="ck-row"><input type="checkbox" data-vact="rev" data-k="' + x.d + '-' + x.i + '"><span class="tx"><span class="ck-type ty-review">' + x.l + '</span>' +
          '<a class="t" href="#/docs/vocab-100/d/' + x.d + '">Ngày ' + x.d + ' · ' + esc(o.vi) + '</a><small>đến hạn ' + fmtD(x.t) + ' · che nghĩa, đọc lại 15 từ + câu đối chiếu</small></span></label></li>';
      }).join('') + '</ul>' : '<p class="nt-desc" style="margin:0">Chưa có lượt ôn nào đến hạn. Khi bấm “Đã học xong ngày”, lịch ôn +1 / +7 / +30 ngày sẽ hiện ở đây.</p>') + '</section>';

    // stages
    var sd2 = sd;
    meta.stages.forEach(function (s) {
      var done = 0; for (var d = s.from; d <= s.to; d++) if (P.done[d]) done++;
      out += '<section class="ck-week" id="vx-' + s.id + '"><div class="ck-wh"><h2><span class="lv lv-' + s.id.toLowerCase() + '">' + s.id + '</span> ' + esc(s.title) + ' · Ngày ' + s.from + '–' + s.to + '</h2><span class="cnt">' + done + '/' + (s.to - s.from + 1) + '</span></div>' +
        '<p class="ck-goal">🎯 ' + esc(s.goal) + '</p><div class="vx-days">';
      for (var d2 = s.from; d2 <= s.to; d2++) {
        var o = outline(d2), c = content(d2), k = c ? dayKnown(d2) : 0;
        out += '<a class="vx-day' + (P.done[d2] ? ' done' : '') + (sd2 === d2 ? ' today' : '') + (c ? '' : ' soon') + '" href="#/docs/vocab-100/d/' + d2 + '">' +
          '<span class="vx-dn">Ngày ' + d2 + ' ' + ctxBadge(o.c) + '</span><b>' + esc(o.vi) + '</b><span class="vx-dm">' + esc(o.focus) + ' · ' + o.src.map(function (x) { return 'V' + x.b + 'U' + x.u; }).join(' ') + '</span>' +
          '<span class="vx-dp">' + (P.done[d2] ? '✓ Đã học' : c ? k + '/' + c.items.length + ' từ' : 'Đang soạn') + '</span></a>';
      }
      out += '</div></section>';
    });
    return out;
  }

  function wordCard(d, i, it, stage) {
    var on = !!P.known[kid(d, i)], isV = it.p === 'v' && it.f;
    var h = '<article class="vx-word' + (on ? ' on' : '') + (i === 0 ? ' focus' : '') + '" id="w-' + i + '">' +
      '<div class="vx-wh"><span class="vx-idx">' + (i + 1) + '</span><span class="vx-en">' + esc(it.w) + '</span><span class="vx-pos">' + esc(POS[it.p] || it.p) + '</span>' +
      (it.ipa ? '<span class="vx-ipa">/' + esc(it.ipa) + '/</span>' : '') +
      '<span class="vx-act"><button type="button" class="vx-ic" data-vsay="' + esc(it.w + '. ' + (it.ex || '')) + '" title="Nghe">🔊</button>' +
      '<button type="button" class="vx-ic kn' + (on ? ' on' : '') + '" data-vact="known" data-k="' + kid(d, i) + '" title="Đã thuộc">✓</button></span></div>' +
      '<div class="vx-vi">' + esc(it.vi) + '</div>';
    if (it.fam && it.fam !== '—') h += '<div class="vx-row"><span class="vx-lb">Họ từ</span><span>' + esc(it.fam) + '</span></div>';
    if (isV) h += '<div class="vx-row"><span class="vx-lb">Dạng</span><span class="vx-forms"><i>V1</i>' + esc(it.w) + '<i>V-s</i>' + esc(it.f[0]) + '<i>V-ing</i>' + esc(it.f[1]) + '<i>V2</i>' + esc(it.f[2]) + '<i>V3</i>' + esc(it.f[3]) + '</span></div>';
    if (it.col && it.col.length) h += '<div class="vx-row"><span class="vx-lb">Collocation</span><span class="vx-cols">' + it.col.map(function (c) { return '<button type="button" class="vx-col" data-vsay="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</span></div>';
    if (it.ex) h += '<div class="vx-ex"><span class="vx-en-t">' + esc(it.ex) + '</span><span class="vx-vi-t">' + esc(it.exv || '') + '</span></div>';
    if (isV && i !== 0) {
      h += '<details class="vx-drill"><summary>Áp dụng 8 cấu trúc ' + esc(stage.id) + ' + 8 câu đối chiếu</summary>' + drillTables(it, stage) + '</details>';
    }
    return h + '</article>';
  }
  function drillTables(it, stage) {
    return '<div class="vx-tables"><div class="nt-wrap"><table class="nt-table vx-tb"><thead><tr><th>Cấu trúc</th><th>Ví dụ</th><th>Nghĩa</th></tr></thead><tbody>' +
      drillRows(it, stage).map(function (r) {
        return '<tr><td class="b">' + esc(r[0]) + '</td>' + (r[3] ? '<td colspan="2" class="vx-na">' + esc(r[1]) + '</td>' : '<td><span class="vx-en-t">' + esc(r[1]) + '</span> <button type="button" class="vx-mini" data-vsay="' + esc(r[1]) + '">🔊</button></td><td class="vx-vi-t">' + esc(r[2]) + '</td>') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="nt-wrap"><table class="nt-table vx-tb"><thead><tr><th>Câu đối chiếu</th><th>Nghĩa</th></tr></thead><tbody>' +
      contrastRows(it).map(function (r) { return r[2] ? '<tr><td colspan="2" class="vx-na">' + esc(r[0]) + '</td></tr>' : '<tr><td><span class="vx-en-t">' + esc(r[0]) + '</span></td><td class="vx-vi-t">' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
  }
  function usedCount(text, items) {
    var t = ' ' + String(text || '').toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
    return items.filter(function (it) {
      var forms = [it.w].concat(it.f || []).join(' / ').split(' / ');
      return forms.some(function (f) { f = f.toLowerCase().replace(/\(.*?\)/g, '').trim(); return f && t.indexOf(' ' + f + ' ') >= 0 || (f && t.indexOf(' ' + f + 's ') >= 0); });
    }).length;
  }

  function viewDay(d) {
    var o = outline(d);
    if (!o) return crumb([['Docs', '#/docs'], ['Từ vựng 100 ngày', '#/docs/vocab-100'], ['Không tìm thấy']]) + '<div class="card dv-hero"><p>Không có ngày ' + esc(d) + '.</p></div>';
    var s = stageOf(d), c = content(d), done = !!P.done[d], sd = schedDay();
    var out = crumb([['Docs', '#/docs'], ['Từ vựng 100 ngày', '#/docs/vocab-100'], ['Ngày ' + d]]);
    out += '<section class="card dv-hero m-grid-surface"><div class="pill"><i></i><span>' + esc(s.title) + ' · Ngày ' + d + '/100</span></div>' +
      '<h1>Ngày ' + d + ' · ' + esc(o.vi) + '</h1><p>' + ctxBadge(o.c) + ' ' + esc(o.t) + ' · Từ trọng tâm: <b>' + esc(o.focus) + '</b>' + (sd === d ? ' · <b>Hôm nay theo lịch</b>' : '') + '</p>' +
      '<div class="vx-srcs"><span>Nguồn:</span>' + srcLinks(o.src) + '</div>';
    if (c) {
      var k = dayKnown(d);
      out += '<div class="dv-stats"><div class="stat"><b>' + k + '/' + c.items.length + '</b><span>từ đã thuộc</span></div>' +
        '<div class="dv-acts"><button type="button" class="bs sm" data-vact="hide" data-v="en">' + (hideEn ? '👁 Hiện tiếng Anh' : '🙈 Che tiếng Anh') + '</button>' +
        '<button type="button" class="bs sm" data-vact="hide" data-v="vi">' + (hideVi ? '👁 Hiện nghĩa' : '🙈 Che nghĩa') + '</button>' +
        '<button type="button" class="bs sm" data-vact="sayall">🔊 Đọc 15 từ</button>' +
        '<button type="button" class="' + (done ? 'bs' : 'bp') + ' sm" data-vact="done">' + (done ? '✓ Đã học xong (' + fmtD(P.done[d]) + ') · Bỏ' : '✓ Đã học xong ngày ' + d) + '</button></div></div>' +
        '<div class="pbar" style="margin-top:14px"><i style="width:' + Math.round(k / c.items.length * 100) + '%"></i></div>';
    }
    out += (msg ? '<div class="dv-msg">' + esc(msg) + '</div>' : '') + '</section>';

    if (!c) {
      out += '<div class="card nt-card"><h2>Nội dung ngày ' + d + ' đang được soạn</h2><p class="nt-desc">Đã có khung: chủ đề <b>' + esc(o.vi) + '</b>, từ trọng tâm <b>' + esc(o.focus) + '</b>, nguồn ' + o.src.map(function (x) { return 'ViU ' + x.b + ' Unit ' + x.u; }).join(', ') +
        '. Trong lúc chờ, mở unit nguồn ở trên để xem trước từ vựng.' + (stageErr[s.id] ? ' (' + esc(stageErr[s.id]) + ')' : '') + '</p></div>' + dayNav(d);
      return wrapHide(out);
    }

    var f = c.items[0];
    if (c.gnote) out += '<div class="ck-rm"><b>Ngữ pháp trọng tâm:</b> ' + esc(c.gnote) + '</div>';
    // focus deep-dive
    out += '<section class="card nt-card" id="vx-focus"><div class="nt-head"><h2>⭐ Từ trọng tâm: ' + esc(f.w) + ' – ' + esc(f.vi) + '</h2><span class="cnt">' + esc(s.id) + '</span></div>' +
      '<p class="nt-desc">Bóc tách từ theo phương pháp: họ từ → dạng động từ → collocation → áp dụng vào 8 cấu trúc của giai đoạn ' + esc(s.id) + ' → nhóm câu đối chiếu.</p>' +
      '<div class="vx-mgrid"><div class="nt-wrap"><table class="nt-table"><thead><tr><th>Thành phần</th><th>Nội dung</th></tr></thead><tbody>' +
      '<tr><td class="b">' + esc(POS[f.p] || f.p) + '</td><td>' + esc(f.w) + ' <span class="vx-ipa">/' + esc(f.ipa) + '/</span></td></tr>' +
      (f.fam && f.fam !== '—' ? '<tr><td class="b">Họ từ</td><td>' + esc(f.fam) + '</td></tr>' : '') +
      (f.f ? [['V1', f.w], ['V-s', f.f[0]], ['V-ing', f.f[1]], ['V2', f.f[2]], ['V3', f.f[3]]].map(function (r) { return '<tr><td class="b">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') : '') +
      (f.col || []).map(function (x) { return '<tr><td class="b">Collocation</td><td>' + esc(x) + '</td></tr>'; }).join('') +
      '</tbody></table></div><div>' + (f.f ? drillTables(f, s) : '') + '</div></div></section>';

    // words
    out += '<section class="vx-words" id="vx-words"><div class="ck-wh"><h2>15 từ / cụm từ của ngày</h2><span class="cnt">' + dayKnown(d) + '/' + c.items.length + '</span></div>' +
      '<p class="ck-goal">Bấm 🔊 để nghe từ + ví dụ, bấm collocation để nghe cụm. Với mỗi động từ, mở “Áp dụng 8 cấu trúc” và đọc to từng câu.</p><div class="vx-wgrid">' +
      c.items.map(function (it, i) { return wordCard(d, i, it, s); }).join('') + '</div></section>';

    // dialogue
    if (c.dlg && c.dlg.length) {
      out += '<section class="card nt-card" id="vx-dlg"><div class="nt-head"><h2>💬 Hội thoại ' + (o.c === 'w' ? 'công việc' : 'đời sống') + '</h2><button type="button" class="bs sm" data-vsay="' + esc(c.dlg.map(function (x) { return x[1]; }).join(' ')) + '">🔊 Nghe cả đoạn</button></div>' +
        '<p class="nt-desc">Đóng vai A và B, sau đó thay thông tin bằng của bạn.</p><div class="vx-dlg">' +
        c.dlg.map(function (x) { return '<div class="vx-line"><span class="vx-sp">' + esc(x[0]) + '</span><div><span class="vx-en-t">' + esc(x[1]) + '</span> <button type="button" class="vx-mini" data-vsay="' + esc(x[1]) + '">🔊</button><small class="vx-vi-t">' + esc(x[2]) + '</small></div></div>'; }).join('') +
        '</div></section>';
    }

    // writing
    var wt = P.writing[d] || '', used = usedCount(wt, c.items);
    out += '<section class="card nt-card" id="vx-write"><div class="nt-head"><h2>✍ Viết áp dụng</h2><span class="cnt" data-vused>' + used + '/15 từ đã dùng</span></div>' +
      '<p class="nt-desc">' + esc(c.task || 'Viết 5–8 câu dùng ít nhất 8/15 từ của ngày.') + ' Kiểm tra lại bằng <a href="#/docs/a1-a2/notes">Writing Checklist</a>.</p>' +
      '<textarea class="vx-ta" data-vwrite="' + d + '" placeholder="Viết câu của bạn ở đây… (tự lưu trên trình duyệt)">' + esc(wt) + '</textarea></section>';

    // review schedule
    if (done) {
      out += '<section class="card nt-card" id="vx-rv"><h2>📅 Lịch ôn ngày ' + d + '</h2><div class="vx-rvs">' + RV.map(function (r, i) {
        var t = P.done[d] + r[0] * DAY, k2 = d + '-' + i, dn = !!P.rev[k2];
        return '<label class="vx-rv' + (dn ? ' done' : '') + (!dn && t <= today() ? ' due' : '') + '"><b>' + r[1] + '</b><span>' + fmtD(t) + '</span><span><input type="checkbox" data-vact="rev" data-k="' + k2 + '"' + (dn ? ' checked' : '') + '> Đã ôn</span></label>';
      }).join('') + '</div></section>';
    }
    // notes
    var note = P.notes[d] || '';
    out += '<details class="ck-note card nt-card"' + (note ? ' open' : '') + '><summary>✎ Ghi chú của bạn (từ hay quên, lỗi sai…)</summary><textarea data-vnote="' + d + '" placeholder="VD: hay nhầm commute / communicate…">' + esc(note) + '</textarea></details>';
    out += dayNav(d);
    return wrapHide(out);
  }
  var hideEn = false, hideVi = false;
  function wrapHide(html) { return '<div class="vx-root' + (hideEn ? ' hide-en' : '') + (hideVi ? ' hide-vi' : '') + '">' + html + '</div>'; }
  function dayNav(d) {
    return '<nav class="vx-nav">' + (d > 1 ? '<a class="bs" href="#/docs/vocab-100/d/' + (d - 1) + '">← Ngày ' + (d - 1) + ' · ' + esc(outline(d - 1).vi) + '</a>' : '<span></span>') +
      (d < 100 ? '<a class="bs" href="#/docs/vocab-100/d/' + (d + 1) + '">Ngày ' + (d + 1) + ' · ' + esc(outline(d + 1).vi) + ' →</a>' : '') + '</nav>';
  }

  function tocFor(sub) {
    var t = totals();
    var box = '<div class="tbox"><b>Từ vựng 100 ngày</b><br>' + t.days + '/100 ngày · ' + t.known + ' từ đã thuộc<div class="pbar" style="margin-top:8px"><i style="width:' + t.days + '%"></i></div></div>';
    if (sub.day) {
      var c = content(sub.day);
      var links = [['vx-focus', '⭐ Từ trọng tâm'], ['vx-words', '15 từ của ngày'], ['vx-dlg', '💬 Hội thoại'], ['vx-write', '✍ Viết áp dụng']];
      if (P.done[sub.day]) links.push(['vx-rv', '📅 Lịch ôn']);
      return '<div class="toc-hd">Ngày ' + sub.day + '</div><div class="toc">' + (c ? links.map(function (l) { return '<a data-vgo="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
        c.items.map(function (it, i) { return '<a data-vgo="w-' + i + '"' + (P.known[kid(sub.day, i)] ? ' class="ok"' : '') + '>' + (i + 1) + '. ' + esc(it.w) + '</a>'; }).join('') : '<a href="#/docs/vocab-100">← Tổng quan</a>') + '</div>' + box;
    }
    return '<div class="toc-hd">Trên trang này</div><div class="toc"><a data-vgo="vx-method">Phương pháp</a><a data-vgo="vx-review">Hôm nay cần ôn</a>' +
      meta.stages.map(function (s) { return '<a data-vgo="vx-' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</div>' + box;
  }

  // ---------- public render ----------
  function parse(path) { var m = /^docs\/vocab-100\/d\/(\d+)$/.exec(path); return m ? { day: +m[1] } : { day: null }; }
  function render(path, vDocs, tocDocs, keepScroll, rerender) {
    host = { vDocs: vDocs, tocDocs: tocDocs, rerender: rerender };
    var sub = parse(path), y = window.scrollY;
    if (!meta && !metaErr) {
      vDocs.innerHTML = '<div class="card dv-hero"><p>Đang tải lộ trình 100 ngày…</p></div>';
      ensureMeta().then(function () { rerender(false); });
      return;
    }
    if (metaErr) { vDocs.innerHTML = '<div class="card dv-hero"><p>' + esc(metaErr) + '</p></div>'; return; }
    var need = sub.day ? (stageOf(sub.day) ? [stageOf(sub.day).id] : []) : meta.stages.map(function (s) { return s.id; });
    var missing = need.filter(function (id) { return !stageData[id] && !stageErr[id]; });
    if (missing.length) {
      vDocs.innerHTML = '<div class="card dv-hero"><p>Đang tải nội dung…</p></div>';
      Promise.all(missing.map(ensureStage)).then(function () { rerender(keepScroll); });
      return;
    }
    vDocs.innerHTML = sub.day ? viewDay(sub.day) : viewHome();
    tocDocs.innerHTML = tocFor(sub);
    window.scrollTo(0, keepScroll ? y : 0);
  }
  function title(path) { var s = parse(path); return s.day ? 'Ngày ' + s.day + ' · Từ vựng 100 ngày' : 'Từ vựng 100 ngày'; }
  function rr(keep) { if (host) host.rerender(keep); }
  function flash(t) { msg = t; clearTimeout(msgTimer); msgTimer = setTimeout(function () { msg = ''; rr(true); }, 3500); rr(true); }

  // ---------- speech ----------
  var voices = [];
  try { speechSynthesis.onvoiceschanged = function () { voices = speechSynthesis.getVoices(); }; } catch (e) { /* no speech */ }
  function speak(t) {
    try {
      var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.9;
      var v = (voices.length ? voices : speechSynthesis.getVoices()).filter(function (x) { return /en-GB/i.test(x.lang); })[0];
      if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* no speech */ }
  }

  // ---------- events ----------
  function inV(el) { return host && host.vDocs.contains(el); }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-vgo]');
    if (g && host && (host.tocDocs.contains(g) || host.vDocs.contains(g))) {
      e.preventDefault(); var el = document.getElementById(g.getAttribute('data-vgo'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
    }
    var sy = e.target.closest('[data-vsay]');
    if (sy && inV(sy)) { e.preventDefault(); speak(sy.getAttribute('data-vsay')); return; }
    var b = e.target.closest('button[data-vact]');
    if (!b || !inV(b)) return;
    var act = b.getAttribute('data-vact'), sub = parse((location.hash || '').slice(2).replace(/\/+$/, ''));
    if (act === 'known') { var k = b.getAttribute('data-k'); if (P.known[k]) delete P.known[k]; else P.known[k] = new Date().toISOString(); saveP(); rr(true); }
    else if (act === 'hide') { if (b.getAttribute('data-v') === 'en') hideEn = !hideEn; else hideVi = !hideVi; rr(true); }
    else if (act === 'sayall' && sub.day) { var c = content(sub.day); if (c) speak(c.items.map(function (x) { return x.w; }).join('. ')); }
    else if (act === 'done' && sub.day) {
      if (P.done[sub.day]) { if (!confirm('Bỏ đánh dấu đã học ngày ' + sub.day + '? Lịch ôn của ngày này cũng bị xoá.')) return; delete P.done[sub.day]; RV.forEach(function (_, i) { delete P.rev[sub.day + '-' + i]; }); }
      else P.done[sub.day] = today();
      saveP(); rr(true);
    }
    else if (act === 'export') exportP();
    else if (act === 'reset') { if (!confirm('Xoá toàn bộ tiến độ, bài viết và ghi chú của lộ trình 100 ngày? (Nên Export JSON trước)')) return; P = emptyP(); saveP(); rr(true); }
  });
  document.addEventListener('change', function (e) {
    var el = e.target; if (!inV(el)) return;
    var act = el.getAttribute('data-vact');
    if (act === 'rev') { var k = el.getAttribute('data-k'); if (el.checked) P.rev[k] = true; else delete P.rev[k]; saveP(); rr(true); }
    else if (act === 'start') { P.start = el.value || null; saveP(); rr(true); }
    else if (act === 'import') importP(el);
  });
  document.addEventListener('input', function (e) {
    var el = e.target; if (!inV(el)) return;
    var nk = el.getAttribute('data-vnote'), wk = el.getAttribute('data-vwrite');
    if (nk) { if (el.value.trim()) P.notes[nk] = el.value; else delete P.notes[nk]; saveP(); }
    if (wk) {
      if (el.value.trim()) P.writing[wk] = el.value; else delete P.writing[wk]; saveP();
      var c = content(+wk), cnt = host.vDocs.querySelector('[data-vused]');
      if (c && cnt) cnt.textContent = usedCount(el.value, c.items) + '/15 từ đã dùng';
    }
  });
  function exportP() {
    var payload = Object.assign({ plan: 'vocab-100', version: 1, exportedAt: new Date().toISOString() }, P);
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    var a = document.createElement('a'); a.href = url; a.download = 'vocab-100-progress-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function importP(input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var j = JSON.parse(String(rd.result));
        if (j && j.plan && j.plan !== 'vocab-100') throw new Error('File không phải của lộ trình 100 ngày');
        P = norm(j); saveP(); flash('Đã import ' + Object.keys(P.done).length + ' ngày đã học, ' + Object.keys(P.known).length + ' từ đã thuộc.');
      } catch (err) { flash('Import lỗi: ' + err.message); }
    };
    rd.readAsText(f);
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY) { P = loadP(); updateCounts(); if (/^#\/docs\/vocab-100/.test(location.hash)) rr(true); } });

  window.HubVocab100 = { render: render, title: title, updateCounts: updateCounts };
  updateCounts();
})();
