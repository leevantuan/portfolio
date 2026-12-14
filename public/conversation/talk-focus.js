/* ===== Talk · Focus layout =====
 * Gom danh sách chủ đề (#topicList) và các tab/chức năng (#nav, #extraNav) thành 2 ô select gọn,
 * cố định thanh chọn ở trên và chỉ cho #main cuộn. Không đổi dữ liệu hay tiến độ của bài:
 * chọn trong select = bấm đúng nút gốc (các nút gốc vẫn còn, chỉ bị ẩn).
 */
(function () {
  'use strict';
  var d = document, $ = function (id) { return d.getElementById(id); };
  var nav = $('nav'), extra = $('extraNav'), topics = $('topicList'), main = $('main');
  var area = d.querySelector('.study-area'), toolbar = d.querySelector('.toolbar');
  if (!nav || !topics || !main || !area || !toolbar) return;

  var root = d.documentElement;
  root.classList.add('tf');
  try { if (window.self !== window.top) root.classList.add('tf-embed'); } catch (e) { root.classList.add('tf-embed'); }

  var SVG_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m16 16 5 5"></path></svg>';
  var bar = d.createElement('div');
  bar.className = 'tf-bar';
  bar.innerHTML =
    '<label class="tf-sel" data-cap="Chủ đề"><span class="sr-only">Chủ đề</span><select id="tfTopic"></select></label>' +
    '<label class="tf-sel" data-cap="Chế độ học"><span class="sr-only">Chế độ học</span><select id="tfMode"></select></label>' +
    '<span class="tf-gap"></span>' +
    '<button type="button" class="tf-ic" id="tfSearch" aria-label="Tìm câu hoặc từ" aria-expanded="false">' + SVG_SEARCH + '</button>' +
    '<button type="button" class="tf-ic" id="tfHelp" aria-label="Cách học">?</button>';
  area.insertBefore(bar, area.firstChild);
  var selTopic = $('tfTopic'), selMode = $('tfMode'), btnSearch = $('tfSearch'), input = $('globalSearch');

  function txt(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function active(b) { return b.classList.contains('active') || b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-current') === 'page'; }
  function curPage() { try { return S.page; } catch (e) { return null; } } // S = state toàn cục của bài

  function topicLabel(b) {
    var i = txt(b.querySelector('.topic-index')), c = txt(b.querySelector('.topic-count'));
    var name = Array.prototype.filter.call(b.children, function (x) { return !x.classList.contains('topic-index') && !x.classList.contains('topic-count'); }).map(txt).join(' ');
    return (i && i !== '—' ? i + ' · ' : '') + name + (c ? ' (' + c + ')' : '');
  }

  var lastT = '', lastM = '';
  function sync() {
    var tb = Array.prototype.slice.call(topics.querySelectorAll('button[data-act^="topic:"]'));
    var th = tb.map(function (b, i) { return '<option value="' + i + '">' + esc(topicLabel(b)) + '</option>'; }).join('');
    if (th !== lastT) { selTopic.innerHTML = th; lastT = th; }
    tb.forEach(function (b, i) { if (active(b)) selTopic.value = String(i); });

    var nb = Array.prototype.slice.call(nav.querySelectorAll('button[data-go]'));
    var xb = extra ? Array.prototype.slice.call(extra.querySelectorAll('button[data-go]')) : [];
    var opt = function (b) { return '<option value="' + esc(b.getAttribute('data-go')) + '">' + esc(txt(b)) + '</option>'; };
    var mh = '<optgroup label="Học">' + nb.map(opt).join('') + '</optgroup>' + (xb.length ? '<optgroup label="Khác">' + xb.map(opt).join('') + '</optgroup>' : '');
    if (mh !== lastM) { selMode.innerHTML = mh; lastM = mh; }
    var p = curPage(), sel = null;
    nb.concat(xb).forEach(function (b) { if ((p && b.getAttribute('data-go') === p) || (!p && active(b))) sel = b.getAttribute('data-go'); });
    if (sel) selMode.value = sel;
  }

  var pending = false;
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(function () { pending = false; sync(); }); } }
  var mo = new MutationObserver(schedule);
  [nav, topics, extra].forEach(function (el) { if (el) mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] }); });
  mo.observe(main, { childList: true });

  selTopic.addEventListener('change', function () {
    var b = topics.querySelector('button[data-act="topic:' + selTopic.value + '"]');
    if (b) b.click();
  });
  selMode.addEventListener('change', function () {
    var v = selMode.value, b = nav.querySelector('button[data-go="' + v + '"]') || (extra && extra.querySelector('button[data-go="' + v + '"]'));
    if (b) b.click();
    main.scrollTop = 0;
  });

  // ô tìm kiếm thu gọn
  function showSearch(on) {
    toolbar.classList.toggle('tf-hide', !on);
    btnSearch.classList.toggle('on', on);
    btnSearch.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  showSearch(!!(input && input.value));
  btnSearch.addEventListener('click', function () {
    var on = toolbar.classList.contains('tf-hide');
    showSearch(on);
    if (on && input) input.focus();
    else if (!on && input && input.value) { var c = toolbar.querySelector('[data-act="clearsearch"]'); if (c) c.click(); }
  });

  $('tfHelp').addEventListener('click', function () {
    var h = d.querySelector('.header [data-act="help"]');
    if (h) h.click();
  });

  // bài gốc cuộn cả trang (window.scrollTo) khi đổi màn → chuyển sang cuộn vùng nội dung
  var origScrollTo = window.scrollTo.bind(window);
  window.scrollTo = function (a, b) {
    var y = a && typeof a === 'object' ? a.top : b;
    if (y === 0 || y === undefined) { main.scrollTop = 0; return; }
    origScrollTo(a, b);
  };

  sync();
})();
