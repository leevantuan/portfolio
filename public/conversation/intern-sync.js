/* ===== Talk · The Intern · lưu tiến độ vào database =====
 * Lưu 2 thứ:
 *   - progress: từ đã nhớ / cần ôn, Practice, ghi chú… (biến `saved` của bài, localStorage 'the-intern-movie-lab-v1')
 *   - pos: đang học tới đâu (phần 0–12, Từ vựng / Collocation, chế độ học, bộ lọc…)
 * Nơi lưu:
 *   - localhost: server/progress-server.mjs qua proxy  /api/progress/intern  (file data/intern-progress.json)
 *   - web thật : Firestore project tuanlee-cfa7b, document progress/intern, 1 trường chuỗi `json`
 *     (cùng project với <meta name="progress-firestore"> trong src/index.html; rules phải cho phép progress/intern)
 * Không có mạng / database lỗi → vẫn học bình thường bằng localStorage, lần sau nối lại sẽ gộp và đẩy lên.
 * Phải nạp SAU script chính của bài (dùng các biến/hàm toàn cục: saved, validState, save, key, tab, unit…).
 */
(function () {
  'use strict';
  if (typeof saved === 'undefined' || typeof validState !== 'function' || typeof save !== 'function') return;

  var FIRESTORE_PROJECT = 'tuanlee-cfa7b';
  var POS_KEY = 'the-intern-pos-v1';
  var META_KEY = 'the-intern-sync-v1'; // { synced: true đã từng nối DB, dirty: có thay đổi chưa đẩy lên }
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var URL_ = local ? '/api/progress/intern'
    : 'https://firestore.googleapis.com/v1/projects/' + FIRESTORE_PROJECT + '/databases/(default)/documents/progress/intern';

  var state = 'checking'; // checking | db | saving | local | error
  var ready = false, timer = null;

  function getJSON(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function setJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage bị chặn */ } }
  var meta = getJSON(META_KEY, {}) || {};
  function setMeta(p) { for (var k in p) meta[k] = p[k]; setJSON(META_KEY, meta); }

  // ---------- vị trí đang học ----------
  var POS = ['tab', 'unit', 'studySet', 'deck', 'batchSize', 'batchNo', 'orderMode', 'level', 'kind', 'status', 'recurring', 'direction', 'practiceMode'];
  function readPos() {
    return { tab: tab, unit: unit, studySet: typeof studySet === 'string' ? studySet : 'vocab', deck: deck, batchSize: batchSize, batchNo: batchNo, orderMode: orderMode, level: level,
      kind: kind, status: status, recurring: recurring, direction: direction, practiceMode: practiceMode };
  }
  function okPos(p) { return p && typeof p === 'object' && POS.some(function (k) { return k in p; }); }
  function applyPos(p) {
    if (!okPos(p)) return;
    try {
      if (tabs.some(function (x) { return x[0] === p.tab; })) tab = p.tab;
      if (Number.isInteger(p.unit) && p.unit >= -1 && p.unit < units.length) unit = p.unit;
      if ((p.studySet === 'vocab' || p.studySet === 'colloc') && typeof studySet === 'string') studySet = p.studySet;
      ['deck', 'orderMode', 'level', 'kind', 'status', 'direction', 'practiceMode'].forEach(function (k) {
        if (typeof p[k] !== 'string' || p[k].length > 40) return;
        if (k === 'deck') deck = p[k]; else if (k === 'orderMode') orderMode = p[k]; else if (k === 'level') level = p[k];
        else if (k === 'kind') kind = p[k]; else if (k === 'status') status = p[k]; else if (k === 'direction') direction = p[k];
        else practiceMode = p[k];
      });
      if (Number.isFinite(p.batchSize) && p.batchSize >= 0 && p.batchSize <= 5000) batchSize = p.batchSize;
      if (Number.isInteger(p.batchNo) && p.batchNo >= 0) batchNo = p.batchNo;
      if (typeof p.recurring === 'boolean') recurring = p.recurring;
      var lv = document.getElementById('level'); if (lv) lv.value = level;
      resetQueues(); renderSide(); renderTabs(); renderFilters(); refreshBatch(); renderView();
    } catch (e) { /* dữ liệu cũ không khớp → giữ nguyên màn hình hiện tại */ }
  }

  // ---------- gộp dữ liệu ----------
  function mergeProgress(a, b) { // b ưu tiên khi trùng
    a = validState(a); b = validState(b);
    var out = validState(null);
    ['marks', 'practice', 'passes', 'bookmarks', 'notes', 'quiz', 'listening'].forEach(function (k) {
      out[k] = Object.assign({}, a[k], b[k]);
    });
    return out;
  }
  function hasProgress(s) { return ['marks', 'practice', 'passes', 'bookmarks', 'notes', 'quiz', 'listening'].some(function (k) { return s && s[k] && Object.keys(s[k]).length; }); }

  var origSave = save;
  function apply(progress) {
    saved = validState(progress);
    origSave(); // ghi localStorage + vẽ lại thanh tiến độ
    resetQueues(); refreshBatch(); renderView();
  }

  // ---------- đọc / ghi database ----------
  function decode(body) {
    if (!local) body = JSON.parse((body && body.fields && body.fields.json && body.fields.json.stringValue) || 'null');
    return body && body.data && typeof body.data === 'object' ? body.data : null;
  }
  function encode(data) {
    var doc = { app: 'the-intern', version: 1, updatedAt: new Date().toISOString(), data: data };
    return local ? JSON.stringify({ data: data }) : JSON.stringify({ fields: { json: { stringValue: JSON.stringify(doc) } } });
  }

  function pull() {
    fetch(URL_, { cache: 'no-store' }).then(function (res) {
      if (res.status === 404) return null; // chưa có bản ghi
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json().then(decode);
    }).then(function (remote) {
      ready = true;
      var lp = getJSON(POS_KEY, null);
      if (!remote) {
        setMeta({ synced: true });
        if (hasProgress(saved) || okPos(lp)) push(0); else setState('db');
        return;
      }
      var merge = !meta.synced || meta.dirty; // lần đầu nối, hoặc có thay đổi lúc mất mạng → gộp, không ghi đè
      apply(merge ? mergeProgress(remote.progress, saved) : remote.progress);
      var pos = merge && okPos(lp) ? lp : remote.pos;
      if (okPos(pos)) { setJSON(POS_KEY, pos); applyPos(pos); }
      setMeta({ synced: true, dirty: false });
      if (merge) push(0); else setState('db');
    }).catch(function () {
      ready = false;
      setState('local');
      var lp = getJSON(POS_KEY, null);
      if (okPos(lp)) applyPos(lp);
    });
  }

  function push(delay) {
    setMeta({ dirty: true });
    if (!ready) return;
    clearTimeout(timer);
    setState('saving');
    timer = setTimeout(send, delay == null ? 800 : delay);
  }
  function send(keepalive) {
    timer = null;
    var data = { progress: saved, pos: getJSON(POS_KEY, readPos()) };
    fetch(URL_, { method: local ? 'PUT' : 'PATCH', headers: { 'Content-Type': 'application/json' }, body: encode(data), keepalive: !!keepalive })
      .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); if (!timer) { setMeta({ dirty: false }); setState('db'); } })
      .catch(function () { setState('error'); });
  }

  // ---------- móc vào bài ----------
  save = function () { origSave(); push(); };

  var lastPos = '';
  function trackPos() {
    var p = readPos(), s = JSON.stringify(p);
    if (s === lastPos) return;
    var first = !lastPos;
    lastPos = s;
    if (first) return;
    setJSON(POS_KEY, p);
    push(1500);
  }
  ['click', 'change'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(trackPos, 0); }); });

  addEventListener('pagehide', function () { if (timer) { clearTimeout(timer); send(true); } });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); send(true); } });

  // ---------- trạng thái lưu (dưới thanh tiến độ bên trái) ----------
  var TEXT = {
    checking: 'Đang kết nối database…',
    db: '✓ Đã lưu vào database: từ đã học và vị trí đang học.',
    saving: 'Đang lưu vào database…',
    local: 'Chưa nối được database — đang lưu trên trình duyệt này, sẽ tự đồng bộ lần sau.',
    error: 'Lưu vào database lỗi — đã giữ trên trình duyệt, sẽ thử lại khi có thay đổi.',
  };
  function setState(s) { state = s; paint(); }
  function paint() {
    var small = document.querySelector('#sidefoot small');
    if (small) small.textContent = TEXT[state];
  }
  var origSide = renderSideProgress;
  renderSideProgress = function () { origSide(); paint(); };

  lastPos = JSON.stringify(readPos());
  paint();
  pull();
})();
