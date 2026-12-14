// Kho lưu tiến độ Practice UI, dùng chung cho server/progress-server.mjs (local + Render Web Service)
// và api/progress.mjs (Vercel). Chọn theo env:
//   1. Neon Postgres: DATABASE_URL hoặc POSTGRES_URL -> bảng viu_progress(key, value jsonb, updated_at), tự tạo
//   2. Upstash Redis: KV_REST_API_URL + KV_REST_API_TOKEN hoặc UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
//   3. File JSON (chỉ khi gọi với fallbackFile, dùng cho local): data/viu-progress.json
import { neon } from '@neondatabase/serverless';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const KEY = 'viu-progress'; // key mặc định (Practice UI); bài khác truyền key riêng, vd 'intern-progress'

// ---------- Neon Postgres ----------
let sql = null;
let tableReady = null;
function neonSql(url) {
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
function neonStore(url, key) {
  return {
    name: 'neon',
    async get() {
      const q = neonSql(url);
      await tableReady;
      const rows = await q`SELECT value FROM viu_progress WHERE key = ${key}`;
      return rows.length ? rows[0].value : null;
    },
    async set(doc) {
      const q = neonSql(url);
      await tableReady;
      await q`INSERT INTO viu_progress (key, value, updated_at) VALUES (${key}, ${JSON.stringify(doc)}::jsonb, now())
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
    },
  };
}

// ---------- Upstash Redis ----------
function redisStore(url, token, key) {
  async function redis(command) {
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
  return {
    name: 'redis',
    async get() { const raw = await redis(['GET', key]); return raw == null ? null : JSON.parse(raw); },
    async set(doc) { await redis(['SET', key, JSON.stringify(doc)]); },
  };
}

// ---------- File (local) ----------
function fileStore(file) {
  return {
    name: 'file',
    async get() {
      try {
        const doc = JSON.parse(await readFile(file, 'utf8'));
        // File ban đầu trong git chưa có dữ liệu -> coi như chưa có
        return doc && doc.data && Object.keys(doc.data).length ? doc : null;
      } catch (e) {
        if (e.code === 'ENOENT') return null;
        throw e;
      }
    },
    async set(doc) {
      await mkdir(dirname(file), { recursive: true });
      const tmp = file + '.tmp';
      await writeFile(tmp, JSON.stringify(doc, null, 2), 'utf8');
      await rename(tmp, file);
    },
  };
}

/** Trả về kho lưu theo env; null nếu chưa cấu hình và không có fallbackFile. key = khoá bản ghi trong Neon/Redis. */
export function getStore(fallbackFile, key = KEY) {
  const env = process.env;
  // PROGRESS_STORE=file: luôn lưu file JSON (bỏ qua DATABASE_URL/Redis dù có đặt).
  if (env.PROGRESS_STORE === 'file' && fallbackFile) return fileStore(fallbackFile);
  const pg = env.DATABASE_URL || env.POSTGRES_URL;
  if (pg) return neonStore(pg, key);
  const rUrl = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const rTok = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (rUrl && rTok) return redisStore(rUrl, rTok, key);
  return fallbackFile ? fileStore(fallbackFile) : null;
}

/** Kiểm tra body PUT { data: {...} } và đóng gói tài liệu lưu. Ném lỗi có status nếu sai. */
export function buildDoc(text, maxBytes, app = 'viu-practice') {
  if (text.length > maxBytes) throw Object.assign(new Error('too large'), { status: 413, expose: true });
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw Object.assign(new Error('invalid JSON'), { status: 400, expose: true });
  }
  if (!parsed || typeof parsed.data !== 'object' || parsed.data === null || Array.isArray(parsed.data)) {
    throw Object.assign(new Error('body must be { data: {...} }'), { status: 400, expose: true });
  }
  return { app, version: 1, updatedAt: new Date().toISOString(), data: parsed.data };
}

/** Mô tả lỗi để ghi log server: giữ tên + mã lỗi Postgres, che mọi connection string / mật khẩu. */
export function safeError(e) {
  const msg = String(e?.message || e)
    .replace(/postgres(ql)?:\/\/\S+/gi, '<conn-string>')
    .replace(/npg_[A-Za-z0-9]+/g, '<secret>')
    .replace(/\(connection string: [^)]*\)/gi, '(connection string: <hidden>)');
  return `${e?.name || 'Error'}${e?.code ? ' ' + e.code : ''}: ${msg.slice(0, 200)}`;
}
