/* Bộ màu chung cho các bài phần Chính (TOEIC, Luyện từ nối…), giống 10 bộ màu của Mẫu câu đi làm.
 * Mỗi lần mở bài bốc ngẫu nhiên 1 bộ màu, khác bộ vừa dùng (lưu ở work-theme-v1, chung với Mẫu câu đi làm và ViU).
 * Cách dùng: <script src="main-theme.js" data-lesson="toeic"></script> đặt trong <head>; màu khai báo ở main-theme.css. */
(function () {
  var N = 10, KEY = 'work-theme-v1', T = { pick: 0, now: 0 };
  try {
    var o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (o && Number.isInteger(o.now) && o.now >= 0 && o.now <= N) T.now = o.now;
  } catch (e) { /* ignore */ }
  var r = 1 + Math.floor(Math.random() * (T.now ? N - 1 : N));
  T.now = T.now && r >= T.now ? r + 1 : r;
  try { localStorage.setItem(KEY, JSON.stringify(T)); } catch (e) { /* ignore */ }
  var h = document.documentElement, me = document.currentScript;
  h.dataset.theme = T.now;
  if (me && me.dataset.lesson) h.dataset.lesson = me.dataset.lesson;
})();
