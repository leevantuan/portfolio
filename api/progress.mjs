// Vercel Function: lưu tiến độ Practice UI (từ đã thuộc / cần ôn / unit đã xong) dạng JSON trên server,
// để mọi trình duyệt (kể cả ẩn danh) dùng chung dữ liệu trên prod.
// Cùng contract với server/progress-server.mjs (dùng khi chạy local):
//   GET /api/progress -> { app, version, updatedAt, data } hoặc 404 nếu chưa có dữ liệu
//   PUT /api/progress -> body { data }, ghi đè
// Nơi lưu (ưu tiên theo thứ tự, theo env có sẵn trên Vercel):
//   1. Neon Postgres: DATABASE_URL hoặc POSTGRES_URL (tự có khi nối Neon từ Vercel Marketplace)
//      -> bảng viu_progress(key, value jsonb, updated_at), tự tạo nếu chưa có
//   2. Upstash Redis: KV_REST_API_URL + KV_REST_API_TOKEN hoặc UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
import { neon } from '@neondatabase/serverless';

const KEY = 'viu-progress';
const MAX_BODY = 900 * 1024;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// ---------- Neon Postgres ----------
let sql = null;
let tableReady = null;
function neonSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return null;
  if (!sql) sql = neon(url);
  if (!tableReady) {
    tableReady = sql`CREATE TABLE IF NOT EXISTS viu_progress (
      key text PRIMARY KEY,
      value jsonb NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now()
    )`.catch((e) => { tableReady = null; throw e; });
  }
  return sql;
}

const neonStore = {
  async get() {
    const q = neonSql();
    await tableReady;
    const rows = await q`SELECT value FROM viu_progress WHERE key = ${KEY}`;
    return rows.length ? rows[0].value : null;
  },
  async set(doc) {
    const q = neonSql();
    await tableReady;
    await q`INSERT INTO viu_progress (key, value, updated_at) VALUES (${KEY}, ${JSON.stringify(doc)}::jsonb, now())
      ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
  },
};

// ---------- Upstash Redis ----------
function redisEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}
async function redis(command) {
  const { url, token } = redisEnv();
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    cache: 'no-store',
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(body.error || `Redis HTTP ${res.status}`);
  return body.result;
}
const redisStore = {
  async get() { const raw = await redis(['GET', KEY]); return raw == null ? null : JSON.parse(raw); },
  async set(doc) { await redis(['SET', KEY, JSON.stringify(doc)]); },
};

function store() {
  if (process.env.DATABASE_URL || process.env.POSTGRES_URL) return neonStore;
  if (redisEnv()) return redisStore;
  throw Object.assign(new Error('Chưa cấu hình nơi lưu: nối Neon (DATABASE_URL) hoặc Upstash Redis vào project trên Vercel'), { status: 503 });
}

export async function GET() {
  try {
    const doc = await store().get();
    if (doc == null) return json(404, { error: 'no progress yet' });
    return json(200, doc);
  } catch (e) {
    return json(e.status || 500, { error: String(e.message || e) });
  }
}

export async function PUT(request) {
  const text = await request.text();
  if (text.length > MAX_BODY) return json(413, { error: 'too large' });
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return json(400, { error: 'invalid JSON' });
  }
  if (!parsed || typeof parsed.data !== 'object' || parsed.data === null || Array.isArray(parsed.data)) {
    return json(400, { error: 'body must be { data: {...} }' });
  }
  const out = { app: 'viu-practice', version: 1, updatedAt: new Date().toISOString(), data: parsed.data };
  try {
    await store().set(out);
    return json(200, { ok: true, updatedAt: out.updatedAt });
  } catch (e) {
    return json(e.status || 500, { error: String(e.message || e) });
  }
}
