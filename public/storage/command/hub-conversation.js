/* ===== Study Hub · Conversation =====
 * Hash routes (được hub-docs.js gọi tới):
 *   #/talk                  → trang bìa: danh sách các bài hội thoại dạng bìa sách
 *   #/talk/<file>           → mở bài full màn hình (iframe /conversation/<file>.html), nút ← quay lại trang bìa
 * Danh sách bài: /conversation/conversations.json
 */
(function () {
  'use strict';
  var DATA_URL = '/conversation/conversations.json';
  var BASE = '/conversation/';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tone(t) { return /^#[0-9a-fA-F]{3,8}$/.test(t || '') ? t : '#E4E4E7'; }
  function no(i) { return (i < 9 ? '0' : '') + (i + 1); }

  var data = null, loadErr = '', loading = null;
  var full = null; // overlay element khi đang mở 1 bài

  function all() { return data && Array.isArray(data.items) ? data.items.filter(function (x) { return x && /^[\w-]+$/.test(x.file || ''); }) : []; }
  function isMain(x) { return x.group === 'main'; }
  // "href": thẻ chuyển thẳng sang trang khác trong site (vd /practice?book=1) thay vì mở /conversation/<file>.html.
  function ext(x) { return typeof x.href === 'string' && /^\/(?!\/)[\w\/?=&.#-]*$/.test(x.href) ? x.href : ''; }
  function url(x) { return ext(x) || '#/talk/' + x.file; }
  // "src": trang trong site mở trong khung bài như các bài khác (vd /practice?book=1), thay cho /conversation/<file>.html.
  function srcOf(x) { return typeof x.src === 'string' && /^\/(?!\/)[\w\/?=&.-]*$/.test(x.src) ? x.src : BASE + x.file + '.html'; }
  // "logo": file SVG/ảnh trong /conversation (vd logos/toeic.svg) thay cho icon emoji; không có thì dùng icon.
  function logoSrc(x) { return typeof x.logo === 'string' && /^[\w\/.-]+\.(svg|png|webp)$/.test(x.logo) && x.logo.indexOf('..') < 0 ? BASE + x.logo : ''; }
  function icon(x, cls) { var l = logoSrc(x); return l ? '<img class="' + cls + '" src="' + l + '" alt="">' : esc(x.icon || ''); }

  // ---------- số từ đã thuộc trên bìa ----------
  // "progress": { "name": "toeic", "key": "<localStorage>", "total": 1008, "weeks": 6 } → bìa ghi "đã thuộc/tổng".
  // Đã thuộc = điểm 3, chỉ tính các tuần có sẵn (id "tuần-số" với tuần < weeks), không tính tuần tự thêm.
  // Lấy từ database giống bài học (localhost: /api/progress/<name>, web thật: Firestore progress/<name>);
  // chưa nối được database thì tạm đếm theo bản lưu trên trình duyệt này.
  var learned = {}; // name -> số đã thuộc (bản database gần nhất)
  var isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  function prog(x) {
    var p = x.progress;
    return p && /^[\w-]+$/.test(p.name || '') && p.total > 0 && p.weeks > 0 ? p : null;
  }
  function countLearned(scores, p) {
    var n = 0;
    for (var id in scores || {}) { var m = /^(\d+)-\d+$/.exec(id); if (m && +m[1] < p.weeks && scores[id] === 3) n++; }
    return n;
  }
  function readJson(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function pendingOf(p) { return readJson(p.name + '-pending-v1') || {}; } // từ vừa chấm chưa kịp đẩy lên database
  function progText(x) {
    var p = prog(x), d = p.key ? readJson(p.key) : null;
    var n = p.name in learned ? learned[p.name] : countLearned(Object.assign({}, d && d.scores, pendingOf(p)), p);
    return Math.min(n, p.total) + '/' + p.total;
  }
  function fillProgress() {
    items().filter(prog).forEach(function (x) {
      var p = prog(x);
      fetch(isLocal ? '/api/progress/' + p.name : 'https://firestore.googleapis.com/v1/projects/tuanlee-cfa7b/databases/(default)/documents/progress/' + p.name, { cache: 'no-store' })
        .then(function (res) {
          if (res.status === 404) return {};
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json().then(function (body) {
            if (!isLocal) body = JSON.parse((body.fields && body.fields.json && body.fields.json.stringValue) || 'null');
            return (body && body.data && body.data.scores) || {};
          });
        })
        .then(function (scores) {
          learned[p.name] = countLearned(Object.assign({}, scores, pendingOf(p)), p);
          $$('[data-prog="' + p.name + '"]').forEach(function (el) { el.textContent = progText(x); });
        })
        .catch(function () { /* giữ số đếm trên trình duyệt */ });
    });
  }
  // Phần Chính (group: "main") đứng trước, phần Phụ sau — số thứ tự No. đi theo thứ tự này.
  function items() { var l = all(); return l.filter(isMain).concat(l.filter(function (x) { return !isMain(x); })); }
  function find(file) { return items().filter(function (x) { return x.file === file; })[0] || null; }
  function fileOf(sub) { var m = /^talk\/([\w-]+)$/.exec(sub || ''); return m ? m[1] : null; }

  function ensureData() {
    if (data || loadErr) return Promise.resolve();
    if (!loading) {
      loading = fetch(DATA_URL, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { data = j; fillNav(); })
        .catch(function (e) { loadErr = 'Không tải được ' + DATA_URL + ' (' + e.message + ').'; });
    }
    return loading;
  }

  // ---------- sidebar ----------
  function fillNav() {
    var box = document.getElementById('cvNav'); if (!box) return;
    var link = function (x) {
      return '<a class="ix-link" href="' + esc(url(x)) + '" data-r="/talk/' + x.file + '"><span class="ix-li"><span class="cv-ni" aria-hidden="true">' + (logoSrc(x) ? icon(x, 'cv-logo') : esc(x.icon || '•')) + '</span><span>' + esc(x.title) + '</span></span></a>';
    };
    var main = items().filter(isMain), extra = items().filter(function (x) { return !isMain(x); });
    var cur = fileOf((location.hash || '').replace(/^#\//, ''));
    var openExtra = extra.some(function (x) { return x.file === cur; });
    box.innerHTML = main.map(link).join('') +
      (extra.length ? '<details class="cv-more"' + (openExtra ? ' open' : '') + '><summary>Phụ · ' + extra.length + ' bài</summary>' + extra.map(link).join('') + '</details>' : '');
    $$('[data-cv="count"]').forEach(function (el) { el.textContent = items().length + ' bài'; });
    var h = location.hash || '';
    $$('#cvNav [data-r]').forEach(function (a) { a.classList.toggle('cur', '#' + a.getAttribute('data-r') === h); });
  }

  // ---------- full screen ----------
  function close() {
    if (full) { full.remove(); full = null; }
    document.body.classList.remove('cv-full');
  }

  function open(x, idx) {
    var src = srcOf(x);
    if (full && full.getAttribute('data-file') === x.file) return;
    close();
    full = document.createElement('div');
    full.className = 'cv-full';
    full.setAttribute('data-file', x.file);
    full.innerHTML =
      '<div class="cv-bar">' +
        '<a class="cv-back" href="#/talk" aria-label="Quay lại danh sách Conversation"><svg class="m-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg><span>Conversation</span></a>' +
        '<div class="cv-bt"><b>' + esc(x.title) + '</b><small>No. ' + no(idx) + ' · ' + esc(x.level || '') + '</small></div>' +
        '<a class="cv-ext" href="' + esc(src) + '" target="_blank" rel="noopener" title="Mở ở tab mới" aria-label="Mở ở tab mới"><svg class="m-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>' +
      '</div>' +
      '<iframe src="' + esc(src) + '" title="' + esc(x.title) + '" allowfullscreen></iframe>';
    document.body.appendChild(full);
    document.body.classList.add('cv-full');
  }

  // ---------- views ----------
  function viewCover() {
    var list = items();
    var out = '<nav class="dv-crumb"><a href="index.html#ix-top">Trang chủ</a><span>/</span><span style="color:#111">Conversation</span></nav>' +
      '<section class="card cv-title m-grid-surface"><div class="pill"><i></i><span>Conversation · ' + list.length + ' bài hội thoại</span></div>' +
      '<h1>Conversation</h1><p>Mỗi bài là một tình huống thực tế: thẻ câu nói theo 3 cấp độ, nghe – nói – luyện tập. Chọn một cuốn để mở toàn màn hình, bấm <b>← Conversation</b> để quay lại kệ sách.</p></section>';
    if (loadErr) return out + '<div class="card dv-hero"><p>' + esc(loadErr) + '</p></div>';
    if (!list.length) return out + '<div class="card dv-hero"><p>Chưa có bài hội thoại nào.</p></div>';
    var book = function (x) {
      return '<a class="cv-book" href="' + esc(url(x)) + '" style="--tone:' + tone(x.tone) + '">' +
        '<span class="cv-top"><span class="cv-no">No. ' + no(list.indexOf(x)) + '</span><span class="cv-tag">' + esc(x.tag || '') + '</span></span>' +
        '<span class="cv-ic" aria-hidden="true">' + icon(x, 'cv-logo') + '</span>' +
        '<span class="cv-name"><b>' + esc(x.title) + '</b><small>' + esc(x.vi || '') + '</small></span>' +
        '<span class="cv-foot"><span class="cv-lv">' + esc(x.level || '') + '</span>' +
          (prog(x) ? '<b class="cv-prog" data-prog="' + prog(x).name + '" title="Đã thuộc / tổng số từ">' + progText(x) + '</b>' : '') +
          '<span class="cv-go" aria-hidden="true">→</span></span>' +
      '</a>';
    };
    var main = list.filter(isMain), extra = list.filter(function (x) { return !isMain(x); });
    return out +
      (main.length ? '<h2 class="cv-sec">Chính · ' + main.length + ' bài</h2><div class="cv-shelf">' + main.map(book).join('') + '</div>' : '') +
      (extra.length ? '<details class="cv-more cv-more-pg"><summary>Phụ · ' + extra.length + ' bài</summary><div class="cv-shelf">' + extra.map(book).join('') + '</div></details>' : '');
  }

  function tocFor() {
    return '<div class="toc-hd">Conversation</div><div class="toc">' + items().map(function (x, i) {
      return '<a href="' + esc(url(x)) + '">' + no(i) + ' · ' + esc(x.title) + '</a>';
    }).join('') + '</div>';
  }

  function title(sub) {
    var x = find(fileOf(sub));
    return x ? x.title + ' · Conversation' : 'Conversation';
  }

  function render(sub, vDocs, tocDocs, keepScroll, rerender) {
    if (!data && !loadErr) {
      vDocs.innerHTML = '<div class="card dv-hero"><p>Đang tải danh sách Conversation…</p></div>';
      ensureData().then(function () { rerender(false); });
      return;
    }
    var f = fileOf(sub), x = f && find(f);
    if (x && ext(x)) { location.replace(ext(x)); return; } // link cũ #/talk/viu1 → sang thẳng trang đích
    if (x) { open(x, items().indexOf(x)); document.title = title(sub) + ' · Study Hub'; }
    else close();
    if (f && !x) { location.replace('#/talk'); return; }
    if (!x || !vDocs.querySelector('.cv-shelf')) {
      vDocs.innerHTML = viewCover();
      tocDocs.innerHTML = tocFor();
      fillProgress();
      if (!x && !keepScroll) window.scrollTo(0, 0);
    }
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && full) location.hash = '#/talk'; });

  window.HubConversation = { render: render, title: title, close: close, preload: function () { return ensureData(); } };
  ensureData();
})();
