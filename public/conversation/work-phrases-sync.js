/* ===== Talk · Mẫu câu đi làm (A1, A2, B1) · lưu trạng thái Chưa thuộc / Đã thuộc vào database =====
 * Nơi lưu (giống intern-sync.js):
 *   - localhost: server/progress-server.mjs qua proxy  /api/progress/work-<level>  (file data/work-<level>-progress.json)
 *   - web thật : Firestore project tuanlee-cfa7b, document progress/work-<level>, 1 trường chuỗi `json`
 *     (rules phải cho phép progress/work-a1, work-a2, work-b1, work-b2)
 * Mỗi lần lưu: đọc bản trên database, chồng các câu vừa đổi trên máy này lên, rồi ghi lại.
 * Nhờ vậy điện thoại và máy tính không ghi đè mất câu của nhau. Mất mạng thì các câu chờ nằm trong localStorage.
 * Phải nạp SAU script chính của bài (dùng S, save, paintTop, render, startRound, onMark…).
 */
(function () {
  'use strict';
  var NAME = 'work-' + LEVEL;
  var PENDING_KEY = NAME + '-pending-v1'; // { id: 'learning' | 'k1' | 'k2' | 'known' } chưa đẩy lên database
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var URL_ = local ? '/api/progress/' + NAME
    : 'https://firestore.googleapis.com/v1/projects/tuanlee-cfa7b/databases/(default)/documents/progress/' + NAME;

  function clean(m) { // chỉ giữ id và trạng thái hợp lệ
    var out = {};
    for (var id in m || {}) {
      var state = m[id];
      if (byId(id) && (state === 'learning' || state === 'known' || (GUIDED && (state === 'k1' || state === 'k2')))) out[id] = state;
    }
    return out;
  }
  function loadPending() {
    try { var v = localStorage.getItem(PENDING_KEY); return v == null ? null : clean(JSON.parse(v)); } catch (e) { return null; }
  }
  function storePending() { try { localStorage.setItem(PENDING_KEY, JSON.stringify(pending)); } catch (e) { /* storage bị chặn */ } }
  var pending = loadPending() || clean(S.marks); // lần đầu nối: đẩy toàn bộ những gì đã học trên máy này
  storePending();

  var timer = null, busy = false, again = false;
  var TEXT = { saving: 'Đang lưu…', db: 'Đã lưu database', local: 'Chưa nối được database, đang lưu trên máy này' };
  function show(s) { var el = document.getElementById('sync'); el.textContent = TEXT[s]; el.className = s === 'local' ? 'warn' : ''; }

  function read() {
    return fetch(URL_, { cache: 'no-store' }).then(function (res) {
      if (res.status === 404) return {}; // chưa có bản ghi
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json().then(function (body) {
        if (!local) body = JSON.parse((body.fields && body.fields.json && body.fields.json.stringValue) || 'null');
        return clean(body && body.data && body.data.marks);
      });
    });
  }
  function write(marks) {
    var data = { marks: marks };
    var doc = { app: NAME, version: 1, updatedAt: new Date().toISOString(), data: data };
    return fetch(URL_, {
      method: local ? 'PUT' : 'PATCH', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify(local ? { data: data } : { fields: { json: { stringValue: JSON.stringify(doc) } } }),
    }).then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); });
  }

  function apply(marks) {
    var ids = Object.keys(Object.assign({}, marks, S.marks));
    if (!ids.some(function (id) { return marks[id] !== S.marks[id]; })) return;
    S.marks = marks; save(); paintTop();
    if (S.tab === 'list') return render();
    // chỉ chọn lại lượt khi chưa bắt đầu làm, không cắt ngang câu đang viết
    var a = document.getElementById('ans');
    if (pos === 0 && phase === 'ask' && !flipped && !(a && a.value) && !Object.keys(score).length) startRound();
  }

  function sync() {
    clearTimeout(timer); timer = null;
    if (busy) { again = true; return; }
    busy = true; show('saving');
    var sent = {};
    read().then(function (remote) {
      sent = Object.assign({}, pending);
      // không có thao tác xoá trạng thái, nên câu chỉ có trên máy này (vd database bị làm trống) cũng được đẩy lên lại
      var missing = Object.keys(clean(S.marks)).some(function (id) { return !remote[id]; });
      var merged = Object.assign({}, clean(S.marks), remote, sent);
      apply(merged);
      return missing || Object.keys(sent).length ? write(merged) : null;
    }).then(function () {
      for (var id in sent) if (pending[id] === sent[id]) delete pending[id];
      storePending(); show('db');
    }).catch(function () { show('local'); }).then(function () {
      busy = false;
      if (again) { again = false; sync(); }
    });
  }

  onMark = function (id, v) {
    pending[id] = v; storePending();
    clearTimeout(timer); timer = setTimeout(sync, 800);
  };
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' || timer) sync(); // quay lại: lấy bản mới; rời đi: lưu ngay
  });
  addEventListener('online', sync);
  sync();
})();
