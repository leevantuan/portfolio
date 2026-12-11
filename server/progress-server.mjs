// Server nhỏ lưu tiến độ Practice UI (từ đã thuộc / cần ôn) vào file JSON trên ổ đĩa,
// để mọi trình duyệt trên máy dùng chung một dữ liệu.
//   GET  /api/progress  -> { data, updatedAt } hoặc 404 nếu chưa có file
//   PUT  /api/progress  -> body { data } , ghi đè file
import { createServer } from 'node:http';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const PROGRESS_FILE = resolve(ROOT, 'data', 'viu-progress.json');
export const PROGRESS_PORT = Number(process.env.PROGRESS_PORT || 4300);
const MAX_BODY = 5 * 1024 * 1024;

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

async function handle(req, res) {
  const path = (req.url || '').split('?')[0];
  if (path !== '/api/progress') return send(res, 404, { error: 'not found' });

  if (req.method === 'GET') {
    try {
      return send(res, 200, JSON.parse(await readFile(PROGRESS_FILE, 'utf8')));
    } catch (e) {
      if (e.code === 'ENOENT') return send(res, 404, { error: 'no progress file yet' });
      return send(res, 500, { error: String(e.message || e) });
    }
  }

  if (req.method === 'PUT') {
    let size = 0;
    const chunks = [];
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) return send(res, 413, { error: 'too large' });
      chunks.push(chunk);
    }
    let parsed;
    try {
      parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return send(res, 400, { error: 'invalid JSON' });
    }
    if (!parsed || typeof parsed.data !== 'object' || Array.isArray(parsed.data)) {
      return send(res, 400, { error: 'body must be { data: {...} }' });
    }
    const out = { app: 'viu-practice', version: 1, updatedAt: new Date().toISOString(), data: parsed.data };
    await mkdir(dirname(PROGRESS_FILE), { recursive: true });
    const tmp = PROGRESS_FILE + '.tmp';
    await writeFile(tmp, JSON.stringify(out, null, 2), 'utf8');
    await rename(tmp, PROGRESS_FILE);
    return send(res, 200, { ok: true, updatedAt: out.updatedAt });
  }

  return send(res, 405, { error: 'method not allowed' });
}

export function startProgressServer(port = PROGRESS_PORT) {
  const server = createServer((req, res) => {
    handle(req, res).catch((e) => send(res, 500, { error: String(e?.message || e) }));
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`[progress] http://127.0.0.1:${port}/api/progress -> ${PROGRESS_FILE}`);
  });
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startProgressServer();
}
