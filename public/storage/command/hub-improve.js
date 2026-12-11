/* ===== Study Hub · Introduce Yourself · Writing giới thiệu bản thân A2+ → B1+ =====
 * Hash routes (được hub-docs.js gọi tới):
 *   #/docs/improve         → tổng quan 2 bài + flashcard
 *   #/docs/improve/l1|l2   → bài đọc song ngữ (EN + nghĩa VI), che EN / che VI để tự kiểm tra
 *   #/docs/improve/cards   → flashcard các cụm từ trong 2 bài (thuộc / ôn lại)
 * Dữ liệu: /data/improve-writing.json
 * Tiến độ: localStorage 'improve-progress-v1' { known, review, checks }
 */
(function () {
  'use strict';
  var DATA_URL = '/data/improve-writing.json';
  var KEY = 'improve-progress-v1';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var data = null, loadErr = '', loading = null, cards = [];
  var host = null; // { vDocs, tocDocs, rerender }
  var hideEn = false, hideVi = false;
  var fc = { deck: 'all', idx: 0, flipped: false, frontVi: false, order: null };
  var P = loadP();

  // ---------- progress ----------
  function emptyP() { return { known: {}, review: {}, checks: {} }; }
  function loadP() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null') || {}, r = emptyP();
      ['known', 'review', 'checks'].forEach(function (k) { if (o[k] && typeof o[k] === 'object') Object.keys(o[k]).forEach(function (x) { if (o[k][x]) r[k][x] = o[k][x]; }); });
      return r;
    } catch (e) { return emptyP(); }
  }
  function saveP() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage blocked */ } updateCounts(); }
  function updateCounts() {
    var n = cards.length ? cards.filter(function (c) { return P.known[c.id]; }).length + '/' + cards.length : '';
    $$('[data-imp="cards"]').forEach(function (el) { if (n) el.textContent = n; });
  }

  // ---------- data ----------
  function ensureData() {
    if (data || loadErr) return Promise.resolve();
    if (!loading) {
      loading = fetch(DATA_URL, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { data = j; cards = buildCards(j); updateCounts(); })
        .catch(function (e) { loadErr = 'Không tải được ' + DATA_URL + ' (' + e.message + ').'; });
    }
    return loading;
  }
  function cid(en) { return String(en).toLowerCase().replace(/[^a-z0-9+]+/g, '-').replace(/^-|-$/g, ''); }
  function buildCards(j) {
    var out = [], seen = {};
    function add(en, vi, ex, lesson, sec) {
      if (!en || !vi) return;
      var id = cid(en); if (seen[id]) return; seen[id] = 1;
      out.push({ id: id, en: en, vi: vi, ex: ex || '', lesson: lesson, sec: sec });
    }
    function fromTable(t, lesson, sec) {
      if (!t || !t.card) return;
      t.rows.forEach(function (r) { add(r[t.card[0]], r[t.card[1]], t.card[2] != null ? r[t.card[2]] : '', lesson, sec); });
    }
    j.lessons.forEach(function (l) {
      l.sections.forEach(function (s) {
        s.blocks.forEach(function (b) {
          if (b.t === 'table') fromTable(b, l.id, s.title);
          if (b.t === 'sent') {
            (b.phrases || []).forEach(function (p) { add(p[0], p[1], '', l.id, s.title); });
            fromTable(b.table, l.id, s.title); fromTable(b.table2, l.id, s.title);
          }
        });
      });
    });
    return out;
  }
  function lesson(id) { return data.lessons.filter(function (l) { return l.id === id; })[0]; }

  // ---------- small renderers ----------
  function say(en) { return '<button type="button" class="vx-mini" data-isay="' + esc(en) + '" title="Đọc">🔊</button>'; }
  function bi(en, vi, cls) {
    return '<div class="vx-ex' + (cls ? ' ' + cls : '') + '"><span class="vx-en-t">' + esc(en) + ' ' + say(en) + '</span>' + (vi ? '<span class="vx-vi-t">' + esc(vi) + '</span>' : '') + '</div>';
  }
  function colKind(t, i) {
    if (t.card) { if (i === t.card[0]) return 'en'; if (i === t.card[1]) return 'vi'; if (i === t.card[2]) return 'en'; return ''; }
    var h = String(t.cols[i] || '');
    if (/Nghĩa|Sắc thái|Mục đích/i.test(h)) return 'vi';
    if (/Ví dụ|Câu|Cách viết|Cách diễn đạt|Chủ động|Bị động|Which is why|Have \+/i.test(h)) return 'en';
    return '';
  }
  function table(t) {
    if (!t) return '';
    var kinds = t.cols.map(function (_, i) { return colKind(t, i); });
    return '<div class="nt-wrap im-tw"><table class="nt-table"><thead><tr>' + t.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
      (t.card ? '<th></th>' : '') + '</tr></thead><tbody>' + t.rows.map(function (r) {
        var cell = r.map(function (v, i) {
          var k = kinds[i];
          return '<td' + (i === 0 ? ' class="b"' : '') + '>' + (k === 'en' ? '<span class="vx-en-t">' + esc(v) + '</span>' : k === 'vi' ? '<span class="vx-vi-t">' + esc(v) + '</span>' : esc(v)) + '</td>';
        }).join('');
        var mark = '';
        if (t.card) {
          var id = cid(r[t.card[0]]), kn = P.known[id], rv = P.review[id];
          mark = '<td class="im-mk"><button type="button" class="vx-ic kn' + (kn ? ' on' : '') + '" data-iact="known" data-id="' + id + '" title="Đã thuộc">✓</button>' +
            '<button type="button" class="vx-ic im-rv' + (rv ? ' on' : '') + '" data-iact="review" data-id="' + id + '" title="Cần ôn lại">↻</button></td>';
        }
        return '<tr>' + cell + mark + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function block(b, lid) {
    switch (b.t) {
      case 'p': return '<p class="im-p">' + esc(b.text) + '</p>';
      case 'h': return '<h3 class="im-h">' + esc(b.text) + '</h3>';
      case 'tip': return '<div class="im-tip">💡 ' + esc(b.text) + '</div>';
      case 'table': return table(b);
      case 'sent':
        var h = '<article class="im-sent"><div class="im-sn">' + esc(b.n) + '</div>' +
          '<div class="im-lb">Câu gốc</div>' + bi(b.orig, b.origVi, 'im-orig');
        if (b.better) h += '<div class="im-lb ok">Nâng cấp</div>' + bi(b.better, b.betterVi, 'im-better');
        if (b.notes && b.notes.length) h += '<ul class="dv-ul im-notes">' + b.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
        if (b.phrases && b.phrases.length) h += '<div class="im-chips">' + b.phrases.map(function (p) {
          var id = cid(p[0]);
          return '<span class="im-chip' + (P.known[id] ? ' on' : '') + '"><b class="vx-en-t">' + esc(p[0]) + '</b><span class="vx-vi-t">' + esc(p[1]) + '</span></span>';
        }).join('') + '</div>';
        h += table(b.table) + table(b.table2);
        if (b.example) h += '<div class="im-lb">Ví dụ</div>' + bi(b.example[0], b.example[1]);
        return h + '</article>';
      case 'essay':
        return '<div class="im-essay">' + b.paras.map(function (p) { return bi(p[0], p[1], 'im-para'); }).join('') + '</div>';
      case 'ladder':
        return '<div class="im-ladder">' + (b.title ? '<div class="im-lt">' + esc(b.title) + '</div>' : '') + b.rows.map(function (r) {
          return '<div class="im-step"><span class="im-lv">' + esc(r[0]) + '</span>' + bi(r[1], r[2]) + '</div>';
        }).join('') + '</div>';
      case 'formula':
        return '<div class="im-ladder">' + (b.title ? '<div class="im-lt">' + esc(b.title) + '</div>' : '') + b.rows.map(function (r) {
          return '<div class="im-step"><span class="im-lv w">' + esc(r[0]) + '</span>' + bi(r[1], r[2]) + '</div>';
        }).join('') + (b.result ? '<div class="im-lb ok">Đoạn văn hoàn chỉnh</div>' + bi(b.result[0], b.result[1], 'im-better') : '') + '</div>';
      case 'compare':
        return '<div class="im-lb bad">Lặp ý</div>' + bi(b.bad[0], b.bad[1], 'im-orig') + '<div class="im-lb ok">Tốt hơn</div>' + bi(b.good[0], b.good[1], 'im-better');
      case 'prio':
        return '<ol class="im-prio">' + b.rows.map(function (r, i) {
          return '<li><span class="im-pn">' + (i < 9 ? '0' : '') + (i + 1) + '</span><span><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span><span class="im-stars">' + '★★★★★'.slice(0, r[2]) + '<i>' + '★★★★★'.slice(r[2]) + '</i></span></li>';
        }).join('') + '</ol>';
      case 'check':
        var done = b.items.filter(function (_, i) { return P.checks[lid + '-' + i]; }).length;
        return '<div class="im-check"><div class="im-ch"><b>' + esc(b.title) + '</b><span class="cnt">' + done + '/' + b.items.length + '</span>' +
          '<button type="button" class="bs sm" data-iact="resetcheck" data-l="' + lid + '" data-n="' + b.items.length + '">Đặt lại</button></div>' +
          b.items.map(function (t, i) {
            var on = !!P.checks[lid + '-' + i];
            return '<label class="ck-row' + (on ? ' on' : '') + '"><input type="checkbox" data-iact="check" data-k="' + lid + '-' + i + '"' + (on ? ' checked' : '') + '><span class="tx"><span class="t">' + esc(t) + '</span></span></label>';
          }).join('') + '</div>';
      case 'levels':
        return '<div class="im-levels">' + b.rows.map(function (r) {
          return '<div class="im-lvl' + (r[2] ? ' hl' : '') + '"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span>' + (r[2] ? '<em>' + esc(r[2]) + '</em>' : '') + '</div>';
        }).join('') + '</div>';
    }
    return '';
  }

  // ---------- views ----------
  function crumb(items) {
    return '<nav class="dv-crumb"><a href="index.html#ix-top">Trang chủ</a><span>/</span><a href="#/docs">Docs</a>' + items.map(function (x) {
      return '<span>/</span>' + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span style="color:#111">' + esc(x[0]) + '</span>');
    }).join('') + '</nav>';
  }
  function knownOf(list) { return list.filter(function (c) { return P.known[c.id]; }).length; }
  function tabs(cur) {
    return '<nav class="dv-tabs">' + data.lessons.map(function (l) {
      var cs = cards.filter(function (c) { return c.lesson === l.id; });
      return '<a href="#/docs/improve/' + l.id + '"' + (cur === l.id ? ' class="on"' : '') + '>' + esc(l.short) + ' <span class="n">' + knownOf(cs) + '/' + cs.length + '</span></a>';
    }).join('') + '<a href="#/docs/improve/cards"' + (cur === 'cards' ? ' class="on"' : '') + '>🃏 Phần 3 · Flashcard <span class="n">' + knownOf(cards) + '/' + cards.length + '</span></a></nav>';
  }
  function hero(sub) {
    var kn = knownOf(cards), rv = Object.keys(P.review).length, pct = cards.length ? Math.round(kn / cards.length * 100) : 0;
    return '<section class="card dv-hero m-grid-surface"><div class="pill"><i></i><span>Docs · Introduce Yourself · data: /data/improve-writing.json</span></div>' +
      '<h1>' + esc(data.title) + '</h1><p>' + esc(sub || data.subtitle) + '</p>' +
      '<div class="dv-stats"><div class="stat"><b>' + data.lessons.length + '</b><span>bài chấm</span></div>' +
      '<div class="stat"><b>' + kn + '/' + cards.length + '</b><span>cụm từ đã thuộc</span></div>' +
      '<div class="stat"><b>' + rv + '</b><span>cụm cần ôn lại</span></div>' +
      '<div class="dv-acts"><a class="bp sm" href="#/docs/improve/cards">🃏 Học flashcard</a>' +
      (rv ? '<button type="button" class="bs sm" data-iact="deck" data-v="review">↻ Ôn ' + rv + ' cụm</button>' : '') + '</div></div>' +
      '<div class="pbar" style="margin-top:16px"><i style="width:' + pct + '%"></i></div></section>';
  }
  function viewHome() {
    var out = crumb([['Introduce Yourself']]) + hero() + tabs('');
    out += '<div class="dv-grid">' + data.lessons.map(function (l) {
      var cs = cards.filter(function (c) { return c.lesson === l.id; });
      return '<article class="card hov dv-card"><div class="hh" style="margin:0"><span class="sx-logo lg">' + esc(l.level.split(' ')[0]) + '</span><span><h2>' + esc(l.title) + '</h2>' +
        '<p style="font-size:12px;color:var(--m-t3)">Điểm ' + esc(l.score) + ' · ' + esc(l.level) + ' · ' + l.sections.length + ' phần · ' + cs.length + ' cụm từ</p></span></div>' +
        '<p>' + esc(l.intro) + '</p>' +
        '<ol class="im-parts">' + l.sections.map(function (s) { return '<li><a href="#/docs/improve/' + l.id + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ol>' +
        '<div class="hb"><a class="bp" href="#/docs/improve/' + l.id + '"><span>Đọc bài</span><span>→</span></a>' +
        '<button type="button" class="bs" data-iact="deck" data-v="' + l.id + '">Flashcard phần này</button></div></article>';
    }).join('') +
      '<article class="card hov dv-card"><div class="hh" style="margin:0"><span class="sx-logo lg">FC</span><span><h2>Phần 3 · Flashcard cụm từ</h2>' +
      '<p style="font-size:12px;color:var(--m-t3)">' + cards.length + ' cụm từ lấy từ Phần 1 và Phần 2</p></span></div>' +
      '<p>Học nhanh các cụm từ, cấu trúc và từ nối trong 2 lần sửa: lật thẻ, bấm ✓ khi đã thuộc, ↻ khi cần ôn lại.</p>' +
      '<div class="hb"><a class="bp" href="#/docs/improve/cards"><span>Học flashcard</span><span>→</span></a></div></article>' +
      '</div>';
    out += '<section class="card im-how"><h3 class="im-h" style="margin-top:0">Cách học</h3><ol class="vx-steps">' +
      '<li><b>1. Đọc bài</b>Mỗi câu có bản gốc, bản nâng cấp và nghĩa tiếng Việt; cụm từ quan trọng nằm trong bảng có nghĩa.</li>' +
      '<li><b>2. Tự kiểm tra</b>Bật “Che nghĩa VI” hoặc “Che EN” rồi rê chuột để xem lại.</li>' +
      '<li><b>3. Flashcard</b>Bấm ✓ khi đã thuộc, ↻ khi cần ôn — danh sách ôn lại được giữ trong trình duyệt.</li>' +
      '<li><b>4. Vận dụng</b>Mỗi cấu trúc tự đặt 3–5 câu mới về công việc IT của bạn.</li></ol></section>';
    return out;
  }
  function toggles() {
    return '<div class="im-bar"><button type="button" class="bs sm' + (hideEn ? ' on' : '') + '" data-iact="hide" data-v="en">' + (hideEn ? '👁 Hiện EN' : '🙈 Che EN') + '</button>' +
      '<button type="button" class="bs sm' + (hideVi ? ' on' : '') + '" data-iact="hide" data-v="vi">' + (hideVi ? '👁 Hiện nghĩa VI' : '🙈 Che nghĩa VI') + '</button>' +
      '<span class="im-hint">Rê chuột vào dòng bị che để xem.</span></div>';
  }
  function viewLesson(l) {
    var out = crumb([['Introduce Yourself', '#/docs/improve'], [l.short]]) + tabs(l.id);
    out += '<section class="card dv-hero"><h1>' + esc(l.title) + '</h1><p>' + esc(l.intro) + '</p>' +
      '<div class="im-scores"><div class="im-total"><b>' + esc(l.score) + '</b><span>Trình độ ước tính: ' + esc(l.level) + '</span></div>' +
      l.scores.map(function (s) { return '<div class="im-sc"><span>' + esc(s[0]) + '</span><div class="pbar"><i style="width:' + s[1] * 10 + '%"></i></div><b>' + s[1] + '</b></div>'; }).join('') + '</div></section>';
    out += toggles();
    out += l.sections.map(function (s) {
      return '<section class="card im-sec" id="' + s.id + '"><h2>' + esc(s.title) + '</h2>' + s.blocks.map(function (b) { return block(b, l.id); }).join('') + '</section>';
    }).join('');
    var i = data.lessons.indexOf(l), prev = data.lessons[i - 1], next = data.lessons[i + 1];
    out += '<nav class="vx-nav">' + (prev ? '<a class="bs" href="#/docs/improve/' + prev.id + '">← ' + esc(prev.short) + '</a>' : '<span></span>') +
      (next ? '<a class="bs" href="#/docs/improve/' + next.id + '">' + esc(next.short) + ' →</a>' : '<a class="bs" href="#/docs/improve/cards">🃏 Học flashcard →</a>') + '</nav>';
    return '<div class="vx-root' + (hideEn ? ' hide-en' : '') + (hideVi ? ' hide-vi' : '') + '">' + out + '</div>';
  }

  // ---------- flashcards ----------
  var DECKS = [['all', 'Tất cả'], ['l1', 'Phần 1'], ['l2', 'Phần 2'], ['unknown', 'Chưa thuộc'], ['review', '↻ Cần ôn']];
  function deckCards() {
    var list = cards.filter(function (c) {
      if (fc.deck === 'l1' || fc.deck === 'l2') return c.lesson === fc.deck;
      if (fc.deck === 'unknown') return !P.known[c.id];
      if (fc.deck === 'review') return !!P.review[c.id];
      return true;
    });
    if (fc.order) {
      var pos = {}; fc.order.forEach(function (id, i) { pos[id] = i; });
      list.sort(function (a, b) { return (pos[a.id] == null ? 1e9 : pos[a.id]) - (pos[b.id] == null ? 1e9 : pos[b.id]); });
    }
    return list;
  }
  function viewCards() {
    var list = deckCards();
    if (fc.idx >= list.length) fc.idx = Math.max(0, list.length - 1);
    var c = list[fc.idx];
    var out = crumb([['Introduce Yourself', '#/docs/improve'], ['Flashcard']]) + tabs('cards');
    out += '<section class="card im-fc-wrap"><div class="dv-filter" style="margin:0 0 14px">' + DECKS.map(function (d) {
      var n = d[0] === 'review' ? Object.keys(P.review).length : d[0] === 'unknown' ? cards.length - knownOf(cards) : d[0] === 'all' ? cards.length : cards.filter(function (x) { return x.lesson === d[0]; }).length;
      return '<button type="button" data-iact="deck" data-v="' + d[0] + '"' + (fc.deck === d[0] ? ' class="on"' : '') + '>' + d[1] + ' (' + n + ')</button>';
    }).join('') + '</div>';
    if (!c) {
      out += '<div class="ck-empty">' + (fc.deck === 'review' ? '🎉 Không còn cụm nào cần ôn.' : fc.deck === 'unknown' ? '🎉 Bạn đã thuộc hết các cụm từ!' : 'Không có thẻ nào.') + '</div></section>';
      return out;
    }
    var front = fc.frontVi ? c.vi : c.en, back = fc.frontVi ? c.en : c.vi;
    out += '<div class="im-fc-meta"><span>' + (fc.idx + 1) + ' / ' + list.length + '</span><span>' + esc(c.lesson === 'l1' ? 'Phần 1' : 'Phần 2') + ' · ' + esc(c.sec) + '</span>' +
      (P.known[c.id] ? '<span class="im-tag ok">✓ Đã thuộc</span>' : '') + (P.review[c.id] ? '<span class="im-tag rv">↻ Cần ôn</span>' : '') + '</div>' +
      '<button type="button" class="im-fc' + (fc.flipped ? ' flip' : '') + '" data-iact="flip" title="Bấm hoặc Space để lật">' +
      '<span class="im-fc-side">' + (fc.flipped ? 'Mặt sau' : 'Mặt trước') + ' · ' + (fc.flipped !== fc.frontVi ? 'Nghĩa tiếng Việt' : 'English') + '</span>' +
      '<span class="im-fc-main">' + esc(fc.flipped ? back : front) + '</span>' +
      (fc.flipped && c.ex ? '<span class="im-fc-ex">' + esc(c.ex) + '</span>' : '') +
      (!fc.flipped ? '<span class="im-fc-hint">Bấm để lật · Space</span>' : '') + '</button>' +
      '<div class="im-fc-acts"><button type="button" class="bs" data-iact="prev" title="←">←</button>' +
      '<button type="button" class="bs" data-iact="say" data-v="' + esc(c.en) + '">🔊</button>' +
      '<button type="button" class="bs im-btn-rv" data-iact="fcreview" data-id="' + c.id + '">↻ Ôn lại <kbd>2</kbd></button>' +
      '<button type="button" class="bp" data-iact="fcknown" data-id="' + c.id + '">✓ Đã thuộc <kbd>1</kbd></button>' +
      '<button type="button" class="bs" data-iact="next" title="→">→</button></div>' +
      '<div class="im-fc-opts"><label><input type="checkbox" data-iact="frontvi"' + (fc.frontVi ? ' checked' : '') + '> Mặt trước là tiếng Việt</label>' +
      '<button type="button" class="bs sm" data-iact="shuffle">🔀 Trộn thẻ</button>' + (fc.order ? '<button type="button" class="bs sm" data-iact="unshuffle">Thứ tự gốc</button>' : '') +
      (fc.deck === 'review' ? '<button type="button" class="bs sm danger" data-iact="clearreview">Xoá danh sách ôn</button>' : '') + '</div></section>';
    out += '<section class="card im-sec"><h2>Danh sách thẻ · ' + esc(DECKS.filter(function (d) { return d[0] === fc.deck; })[0][1]) + ' (' + list.length + ')</h2>' +
      '<div class="nt-wrap im-tw"><table class="nt-table"><thead><tr><th>#</th><th>English</th><th>Nghĩa</th><th></th></tr></thead><tbody>' + list.map(function (x, i) {
        return '<tr' + (i === fc.idx ? ' class="im-cur"' : '') + '><td><a href="#" data-iact="goto" data-i="' + i + '">' + (i + 1) + '</a></td><td class="b">' + esc(x.en) + ' ' + say(x.en) + (x.ex ? '<div class="im-small">' + esc(x.ex) + '</div>' : '') + '</td><td>' + esc(x.vi) + '</td>' +
          '<td class="im-mk"><button type="button" class="vx-ic kn' + (P.known[x.id] ? ' on' : '') + '" data-iact="known" data-id="' + x.id + '" title="Đã thuộc">✓</button>' +
          '<button type="button" class="vx-ic im-rv' + (P.review[x.id] ? ' on' : '') + '" data-iact="review" data-id="' + x.id + '" title="Cần ôn lại">↻</button></td></tr>';
      }).join('') + '</tbody></table></div></section>';
    return out;
  }

  function tocFor(sub) {
    var kn = knownOf(cards), pct = cards.length ? Math.round(kn / cards.length * 100) : 0;
    var box = '<div class="tbox"><b>Phần 3 · Flashcard</b><br>' + kn + '/' + cards.length + ' cụm đã thuộc · ' + Object.keys(P.review).length + ' cần ôn<div class="pbar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div></div>';
    var l = sub === 'l1' || sub === 'l2' ? lesson(sub) : null;
    if (l) return '<div class="toc-hd">' + esc(l.short) + '</div><div class="toc">' + l.sections.map(function (s) { return '<a data-igo="' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</div>' + box;
    return '<div class="toc-hd">Introduce Yourself</div><div class="toc">' + data.lessons.map(function (x) { return '<a href="#/docs/improve/' + x.id + '">' + esc(x.short) + '</a>'; }).join('') +
      '<a href="#/docs/improve/cards">🃏 Flashcard</a></div>' + box;
  }

  // ---------- public render ----------
  function parse(path) { var m = /^docs\/improve\/(l1|l2|cards)$/.exec(path || ''); return m ? m[1] : ''; }
  function render(path, vDocs, tocDocs, keepScroll, rerender) {
    host = { vDocs: vDocs, tocDocs: tocDocs, rerender: rerender };
    var sub = parse(path), y = window.scrollY;
    if (!data && !loadErr) {
      vDocs.innerHTML = '<div class="card dv-hero"><p>Đang tải bài Introduce Yourself…</p></div>';
      ensureData().then(function () { rerender(false); });
      return;
    }
    if (loadErr) { vDocs.innerHTML = '<div class="card dv-hero"><p>' + esc(loadErr) + '</p></div>'; return; }
    vDocs.innerHTML = sub === 'cards' ? viewCards() : sub ? viewLesson(lesson(sub)) : viewHome();
    tocDocs.innerHTML = tocFor(sub);
    window.scrollTo(0, keepScroll ? y : 0);
  }
  function title(path) {
    var s = parse(path);
    return s === 'cards' ? 'Phần 3 · Flashcard · Introduce Yourself' : s ? (s === 'l1' ? 'Phần 1' : 'Phần 2') + ' · Introduce Yourself' : 'Introduce Yourself';
  }
  function rr(keep) { if (host) host.rerender(keep); }
  function onCards() { return parse((location.hash || '').slice(2).replace(/\/+$/, '')) === 'cards'; }

  // ---------- speech ----------
  function speak(t) {
    try {
      var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.9;
      var v = speechSynthesis.getVoices().filter(function (x) { return /en-GB/i.test(x.lang); })[0];
      if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* no speech */ }
  }

  // ---------- actions ----------
  function setKnown(id, on) { if (on) { P.known[id] = Date.now(); delete P.review[id]; } else delete P.known[id]; saveP(); }
  function setReview(id, on) { if (on) { P.review[id] = Date.now(); delete P.known[id]; } else delete P.review[id]; saveP(); }
  function step(d) {
    var n = deckCards().length; if (!n) return;
    fc.idx = (fc.idx + d + n) % n; fc.flipped = false; rr(true);
  }
  // Sau khi chấm thẻ: deck lọc (chưa thuộc / cần ôn) tự bớt thẻ hiện tại nên giữ nguyên idx; deck khác thì sang thẻ sau.
  function afterGrade() {
    fc.flipped = false;
    var n = deckCards().length;
    if (fc.deck !== 'unknown' && fc.deck !== 'review') fc.idx = n ? (fc.idx + 1) % n : 0;
    else if (fc.idx >= n) fc.idx = 0;
    rr(true);
  }
  function inV(el) { return host && host.vDocs.contains(el) && /^#\/docs\/improve/.test(location.hash); }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-igo]');
    if (g && host && host.tocDocs.contains(g)) { e.preventDefault(); var el = document.getElementById(g.getAttribute('data-igo')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    var sy = e.target.closest('[data-isay]');
    if (sy && inV(sy)) { e.preventDefault(); e.stopPropagation(); speak(sy.getAttribute('data-isay')); return; }
    var b = e.target.closest('[data-iact]');
    if (!b || !inV(b) || b.tagName === 'INPUT') return;
    var act = b.getAttribute('data-iact'), id = b.getAttribute('data-id');
    if (b.tagName === 'A') e.preventDefault();
    if (act === 'known') { setKnown(id, !P.known[id]); rr(true); }
    else if (act === 'review') { setReview(id, !P.review[id]); rr(true); }
    else if (act === 'hide') { if (b.getAttribute('data-v') === 'en') hideEn = !hideEn; else hideVi = !hideVi; rr(true); }
    else if (act === 'resetcheck') { var l = b.getAttribute('data-l'), n = +b.getAttribute('data-n'); for (var i = 0; i < n; i++) delete P.checks[l + '-' + i]; saveP(); rr(true); }
    else if (act === 'deck') { fc.deck = b.getAttribute('data-v'); fc.idx = 0; fc.flipped = false; if (!onCards()) location.hash = '#/docs/improve/cards'; else rr(false); }
    else if (act === 'flip') { fc.flipped = !fc.flipped; if (fc.flipped && fc.frontVi) speak(deckCards()[fc.idx].en); rr(true); }
    else if (act === 'prev') step(-1);
    else if (act === 'next') step(1);
    else if (act === 'say') speak(b.getAttribute('data-v'));
    else if (act === 'fcknown') { setKnown(id, true); afterGrade(); }
    else if (act === 'fcreview') { setReview(id, true); afterGrade(); }
    else if (act === 'goto') { fc.idx = +b.getAttribute('data-i'); fc.flipped = false; rr(false); }
    else if (act === 'shuffle') {
      var ids = cards.map(function (c) { return c.id; });
      for (var j = ids.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = ids[j]; ids[j] = ids[k]; ids[k] = t; }
      fc.order = ids; fc.idx = 0; fc.flipped = false; rr(true);
    }
    else if (act === 'unshuffle') { fc.order = null; fc.idx = 0; fc.flipped = false; rr(true); }
    else if (act === 'clearreview') { if (!confirm('Xoá toàn bộ danh sách cần ôn lại?')) return; P.review = {}; saveP(); rr(true); }
  });
  document.addEventListener('change', function (e) {
    var el = e.target; if (!inV(el)) return;
    var act = el.getAttribute('data-iact');
    if (act === 'check') { var k = el.getAttribute('data-k'); if (el.checked) P.checks[k] = true; else delete P.checks[k]; saveP(); rr(true); }
    else if (act === 'frontvi') { fc.frontVi = el.checked; fc.flipped = false; rr(true); }
  });
  document.addEventListener('keydown', function (e) {
    if (!host || !onCards() || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    var c = deckCards()[fc.idx]; if (!c) return;
    if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName === 'BUTTON') return; /* nút tự nhận click */ e.preventDefault(); fc.flipped = !fc.flipped; rr(true); }
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === '1') { setKnown(c.id, true); afterGrade(); }
    else if (e.key === '2') { setReview(c.id, true); afterGrade(); }
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { P = loadP(); updateCounts(); if (/^#\/docs\/improve/.test(location.hash)) rr(true); } });

  window.HubImprove = { render: render, title: title, updateCounts: updateCounts, preload: function () { return ensureData(); } };
  ensureData(); // để số cụm đã thuộc hiện trên sidebar ngay khi mở Hub
})();
