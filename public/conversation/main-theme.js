/* Bộ màu chung cho các bài phần Chính (TOEIC, Luyện từ nối…), giống 10 bộ màu của Mẫu câu đi làm.
 * Dùng chung lựa chọn đã lưu ở work-theme-v1: nếu chọn "Tự đổi mỗi lượt" thì mỗi lần mở bài đổi sang bộ màu kế tiếp,
 * nếu đã cố định 1 bộ màu (trong Mẫu câu đi làm) thì mọi bài Chính dùng bộ đó.
 * Cách dùng: <script src="main-theme.js" data-lesson="toeic"></script> đặt trong <head>; màu khai báo ở main-theme.css. */
(function () {
  var N = 10, KEY = 'work-theme-v1', T = { pick: 0, now: 0 };
  try {
    var o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (o) for (var k in T) if (Number.isInteger(o[k]) && o[k] >= 0 && o[k] <= N) T[k] = o[k];
  } catch (e) { /* ignore */ }
  T.now = T.pick || (T.now % N + 1);
  try { localStorage.setItem(KEY, JSON.stringify(T)); } catch (e) { /* ignore */ }
  var h = document.documentElement, me = document.currentScript;
  h.dataset.theme = T.now;
  if (me && me.dataset.lesson) h.dataset.lesson = me.dataset.lesson;
})();
