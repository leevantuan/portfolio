// Server lưu tiến độ Practice UI (từ đã thuộc / cần ôn / unit đã xong).
//   GET  /api/progress  -> { app, version, updatedAt, data } hoặc 404 nếu chưa có dữ liệu
//   PUT  /api/progress  -> body { data }, ghi đè
//   GET/PUT /api/progress/intern -> tiến độ bài Talk "The Intern" (từ đã nhớ + đang học tới đâu), lưu riêng
//   GET/PUT /api/progress/work-a1, work-a2, work-b1, work-b2 -> tiến độ bài Talk "Mẫu câu đi làm" từng cấp độ (câu chưa thuộc / đã thuộc), lưu riêng
//   GET/PUT /api/progress/toeic, toeic2 -> tiến độ bài Talk "TOEIC" Season 1 / Season 2 (số lần thuộc từng từ), lưu riêng
//   GET  /healthz       -> { ok, store }  (health check cho Render)
// Nơi lưu (server/progress-store.mjs): Neon nếu có DATABASE_URL, Redis nếu có env Upstash,
// không thì file data/viu-progress.json (chạy local bằng `npm start`).
// Chạy trên Render Web Service: Start Command `node server/progress-server.mjs`, Render tự đặt PORT.
//   ALLOWED_ORIGINS (tuỳ chọn): danh sách origin được gọi API, cách nhau dấu phẩy. Mặc định cho phép mọi origin.
import { createServer } from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDoc, getStore, safeError } from './progress-store.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const PROGRESS_FILE = resolve(ROOT, 'data', 'viu-progress.json');
/** Các bản ghi tiến độ: đường dẫn API -> khoá trong Neon/Redis, file local, tên app. */
const DOCS = {
  '/api/progress': { key: 'viu-progress', file: PROGRESS_FILE, app: 'viu-practice' },
  '/api/progress/intern': { key: 'intern-progress', file: resolve(ROOT, 'data', 'intern-progress.json'), app: 'the-intern' },
  '/api/progress/work-a1': { key: 'work-a1-progress', file: resolve(ROOT, 'data', 'work-a1-progress.json'), app: 'work-a1' },
  '/api/progress/work-a2': { key: 'work-a2-progress', file: resolve(ROOT, 'data', 'work-a2-progress.json'), app: 'work-a2' },
  '/api/progress/work-b1': { key: 'work-b1-progress', file: resolve(ROOT, 'data', 'work-b1-progress.json'), app: 'work-b1' },
  '/api/progress/work-b2': { key: 'work-b2-progress', file: resolve(ROOT, 'data', 'work-b2-progress.json'), app: 'work-b2' },
  '/api/progress/toeic': { key: 'toeic-progress', file: resolve(ROOT, 'data', 'toeic-progress.json'), app: 'toeic' },
  '/api/progress/toeic2': { key: 'toeic2-progress', file: resolve(ROOT, 'data', 'toeic2-progress.json'), app: 'toeic2' },
};
export const PROGRESS_PORT = Number(process.env.PROGRESS_PORT || 4300);
const MAX_BODY = 5 * 1024 * 1024;
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean);

function cors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return;
  if (!ORIGINS.length || ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', ORIGINS.length ? origin : '*');
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

async function handle(req, res, stores) {
  cors(req, res);
  const path = (req.url || '').split('?')[0].replace(/\/+$/, '');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  if (path === '/healthz' || path === '') return send(res, 200, { ok: true, store: stores['/api/progress'].name });
  const store = stores[path];
  if (!store) return send(res, 404, { error: 'not found' });

  if (req.method === 'GET') {
    const doc = await store.get();
    return doc == null ? send(res, 404, { error: 'no progress yet' }) : send(res, 200, doc);
  }
  if (req.method === 'PUT') {
    let size = 0;
    const chunks = [];
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) return send(res, 413, { error: 'too large' });
      chunks.push(chunk);
    }
    const doc = buildDoc(Buffer.concat(chunks).toString('utf8'), MAX_BODY, DOCS[path].app);
    await store.set(doc);
    return send(res, 200, { ok: true, updatedAt: doc.updatedAt });
  }
  return send(res, 405, { error: 'method not allowed' });
}

/** host mặc định 127.0.0.1 (local); Render cần 0.0.0.0 (xem cuối file). */
export function startProgressServer(port = PROGRESS_PORT, host = '127.0.0.1') {
  const stores = Object.fromEntries(Object.entries(DOCS).map(([p, d]) => [p, getStore(d.file, d.key)]));
  const store = stores['/api/progress'];
  const server = createServer((req, res) => {
    handle(req, res, stores).catch((e) => {
      // Lỗi 400/413 do input là an toàn để trả về; lỗi khác (DB, driver) có thể chứa connection string → chỉ log server.
      if (e?.expose) return send(res, e.status, { error: String(e.message) });
      console.error('[progress] error:', safeError(e));
      send(res, 500, { error: 'server error' });
    });
  });
  server.listen(port, host, () => {
    console.log(`[progress] http://${host}:${port}/api/progress -> ${store.name === 'file' ? PROGRESS_FILE : store.name}`);
  });
  return server;
}

// Chạy trực tiếp (Render Web Service / npm run progress-server): Render đặt PORT và cần 0.0.0.0.
// Khi chạy qua server/dev.mjs (npm start) thì không vào nhánh này, nên PORT của ng serve không bị chiếm.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.env.PORT) startProgressServer(Number(process.env.PORT), '0.0.0.0');
  else startProgressServer();
}
