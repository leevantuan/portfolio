/* ===== Talk · TOEIC Notes · lưu tiến độ (số lần thuộc từng từ) vào database =====
 * Nơi lưu (giống work-phrases-sync.js):
 *   - localhost: server/progress-server.mjs qua proxy  /api/progress/toeic  (file data/toeic-progress.json)
 *   - web thật : Firestore project tuanlee-cfa7b, document progress/toeic, 1 trường chuỗi `json`
 *     (rules phải cho phép progress/toeic)
 * Chỉ đồng bộ db.scores (id từ -> -1 | 1 | 2 | 3). Tuần tự thêm (db.extra) vẫn chỉ nằm trên trình duyệt này.
 * Mỗi lần lưu: đọc bản trên database, chồng các từ vừa đổi trên máy này lên, rồi ghi lại.
 * Nhờ vậy điện thoại và máy tính không ghi đè mất từ của nhau. Mất mạng thì các từ chờ nằm trong localStorage.
 * Phải nạp SAU script chính của bài (dùng db, save, stats, mode, list, start, i, done, onScore…).
 */
(function () {
  'use strict';
  var NAME = 'toeic';
  var PENDING_KEY = NAME + '-pending-v1'; // { id: điểm } chưa đẩy lên database
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var URL_ = local ? '/api/progress/' + NAME
    : 'https://firestore.googleapis.com/v1/projects/tuanlee-cfa7b/databases/(default)/documents/progress/' + NAME;

  function clean(m) { // chỉ giữ id dạng "tuần-số" và điểm hợp lệ
    var out = {};
    for (var id in m || {}) if (/^\d+-\d+$/.test(id) && [-1, 1, 2, 3].indexOf(m[id]) >= 0) out[id] = m[id];
    return out;
  }
  function loadPending() {
    try { var v = localStorage.getItem(PENDING_KEY); return v == null ? null : clean(JSON.parse(v)); } catch (e) { return null; }
  }
  function storePending() { try { localStorage.setItem(PENDING_KEY, JSON.stringify(pending)); } catch (e) { /* storage bị chặn */ } }
  var pending = loadPending() || clean(db.scores); // lần đầu nối: đẩy toàn bộ những gì đã học trên máy này
  storePending();

  var timer = null, busy = false, again = false;
  var TEXT = { saving: 'Đang lưu…', db: '✓ Đã lưu database', local: 'Chưa nối được database, đang lưu trên máy này' };
  function show(s) { var el = document.getElementById('sync'); el.textContent = TEXT[s]; el.className = s === 'local' ? 'warn' : ''; }

  function read() {
    return fetch(URL_, { cache: 'no-store' }).then(function (res) {
      if (res.status === 404) return {}; // chưa có bản ghi
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json().then(function (body) {
        if (!local) body = JSON.parse((body.fields && body.fields.json && body.fields.json.stringValue) || 'null');
        return clean(body && body.data && body.data.scores);
      });
    });
  }
  function write(scores) {
    var data = { scores: scores };
    var doc = { app: NAME, version: 1, updatedAt: new Date().toISOString(), data: data };
    return fetch(URL_, {
      method: local ? 'PUT' : 'PATCH', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify(local ? { data: data } : { fields: { json: { stringValue: JSON.stringify(doc) } } }),
    }).then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); });
  }

  function apply(scores) {
    var ids = Object.keys(Object.assign({}, scores, db.scores));
    if (!ids.some(function (id) { return scores[id] !== db.scores[id]; })) return;
    db.scores = scores; save(); stats();
    if (!mode) return list();
    // chỉ chọn lại lượt khi chưa bắt đầu làm, không cắt ngang từ đang trả lời
    var a = document.getElementById('ans');
    if (i === 0 && !done && !flipped && !(a && a.value)) start();
  }

  function sync() {
    clearTimeout(timer); timer = null;
    if (busy) { again = true; return; }
    busy = true; show('saving');
    var sent = {};
    read().then(function (remote) {
      sent = Object.assign({}, pending);
      // không có thao tác xoá điểm, nên từ chỉ có trên máy này (vd database bị làm trống) cũng được đẩy lên lại
      var missing = Object.keys(clean(db.scores)).some(function (id) { return !remote[id]; });
      var merged = Object.assign({}, clean(db.scores), remote, sent);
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

  onScore = function (id, v) {
    pending[id] = v; storePending();
    clearTimeout(timer); timer = setTimeout(sync, 800);
  };
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' || timer) sync(); // quay lại: lấy bản mới; rời đi: lưu ngay
  });
  addEventListener('online', sync);
  sync();
})();
