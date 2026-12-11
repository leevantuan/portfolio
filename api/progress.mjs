// Vercel Function: lưu tiến độ Practice UI (từ đã thuộc / cần ôn / unit đã xong) dạng JSON
// trong Upstash Redis, để mọi trình duyệt (kể cả ẩn danh) dùng chung dữ liệu trên prod.
// Cùng contract với server/progress-server.mjs (dùng khi chạy local):
//   GET /api/progress -> { app, version, updatedAt, data } hoặc 404 nếu chưa có dữ liệu
//   PUT /api/progress -> body { data }, ghi đè
// Cần env (tự có khi nối Upstash Redis từ Vercel Marketplace vào project):
//   KV_REST_API_URL + KV_REST_API_TOKEN  hoặc  UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN

const KEY = 'viu-progress';
const MAX_BODY = 900 * 1024;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function redis(command) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw Object.assign(new Error('Redis chưa được cấu hình (thiếu env KV_REST_API_URL/TOKEN)'), { status: 503 });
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

export async function GET() {
  try {
    const raw = await redis(['GET', KEY]);
    if (raw == null) return json(404, { error: 'no progress yet' });
    return json(200, JSON.parse(raw));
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
    await redis(['SET', KEY, JSON.stringify(out)]);
    return json(200, { ok: true, updatedAt: out.updatedAt });
  } catch (e) {
    return json(e.status || 500, { error: String(e.message || e) });
  }
}
