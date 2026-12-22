/* ===== Study Hub · điều hướng trang chủ ↔ Talk =====
 * Hash routes (chỉ đổi nội dung vùng giữa, giữ header + sidebar):
 *   (không hash / #ix-…)   → trang chủ Study Hub
 *   #/talk[/<file>]        → Talk · Conversation: trang bìa + mở bài full màn hình (hub-conversation.js)
 *   #/docs…, #/conversation… → link cũ, chuyển sang #/talk (phần Docs đã bỏ)
 * Body class "ix-docs" = đang ở view Talk (giữ tên cũ vì CSS + scroll-spy trang chủ dùng).
 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var vHome = $('#vHome'), vDocs = $('#vDocs'), tocHome = $('#tocHome'), tocDocs = $('#tocDocs');
  if (!vHome || !vDocs) return;

  // ---------- sidebar: thu gọn / mở từng nhóm (English Hub, Cisco, Talk) ----------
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
    var h = r.name === 'conv' && document.querySelector('#ixNav .ix-gh[data-r="/talk"]');
    var g = h && h.closest('.ix-grp');
    if (g && g.classList.contains('ix-shut')) { g.classList.remove('ix-shut'); var b = g.querySelector('.ix-tg'); if (b) b.setAttribute('aria-expanded', 'true'); }
  }

  // ---------- routing ----------
  function route() {
    var h = location.hash || '';
    var p = h.slice(2).replace(/\/+$/, '');
    if (/^conversation(\/|$)/.test(p)) { location.replace('#/talk' + p.slice(12)); return { name: 'conv', path: '/talk', sub: 'talk' }; } // link cũ
    if (/^docs(\/|$)/.test(p)) { location.replace('#/talk'); return { name: 'conv', path: '/talk', sub: 'talk' }; } // phần Docs đã bỏ
    if (/^talk(\/[\w-]+)?$/.test(p)) return { name: 'conv', path: '/' + p, sub: p };
    return { name: 'home' };
  }

  function setChrome(r) {
    var talk = r.name === 'conv';
    document.body.classList.toggle('ix-docs', talk);
    vHome.hidden = talk; vDocs.hidden = !talk;
    tocHome.hidden = talk; tocDocs.hidden = !talk;
    $$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === (talk ? 'talk' : 'home');
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('#ixNav [data-r]').forEach(function (a) {
      var k = a.getAttribute('data-r');
      a.classList.toggle('cur', talk ? k === r.path : k === 'home');
    });
    navOpenActive(r);
    document.title = talk && window.HubConversation ? window.HubConversation.title(r.sub) + ' · Study Hub' : 'Study Hub · English & Cisco';
  }

  function render(keepScroll) {
    var r = route();
    var wasTalk = document.body.classList.contains('ix-docs');
    setChrome(r);
    if (r.name === 'conv') {
      if (window.HubConversation) window.HubConversation.render(r.sub, vDocs, tocDocs, keepScroll, render);
      else vDocs.innerHTML = '<div class="card dv-hero"><p>Thiếu hub-conversation.js.</p></div>';
      return;
    }
    if (window.HubConversation) window.HubConversation.close();
    // anchor (#ix-en…) bị bỏ qua khi vHome đang ẩn → cuộn lại sau khi hiện
    var tg = wasTalk && location.hash && document.getElementById(location.hash.slice(1));
    if (tg) tg.scrollIntoView(); else if (wasTalk) window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', function () { render(false); });
  navInit();
  render(false);
})();
