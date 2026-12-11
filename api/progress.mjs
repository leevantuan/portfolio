// Vercel Function (chỉ dùng nếu deploy lên Vercel; prod hiện tại chạy trên Render -> xem server/progress-server.mjs).
//   GET /api/progress -> { app, version, updatedAt, data } hoặc 404 nếu chưa có dữ liệu
//   PUT /api/progress -> body { data }, ghi đè
// Nơi lưu chọn theo env, xem server/progress-store.mjs (Neon DATABASE_URL hoặc Upstash Redis).
import { buildDoc, getStore } from '../server/progress-store.mjs';

const MAX_BODY = 900 * 1024;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
function store() {
  const s = getStore();
  if (!s) throw Object.assign(new Error('Chưa cấu hình nơi lưu: nối Neon (DATABASE_URL) hoặc Upstash Redis vào project'), { status: 503 });
  return s;
}

export async function GET() {
  try {
    const doc = await store().get();
    return doc == null ? json(404, { error: 'no progress yet' }) : json(200, doc);
  } catch (e) {
    if (e?.expose) return json(e.status, { error: String(e.message) });
    console.error('[progress] error:', e?.name || 'Error');
    return json(500, { error: 'server error' });
  }
}

export async function PUT(request) {
  try {
    const doc = buildDoc(await request.text(), MAX_BODY);
    await store().set(doc);
    return json(200, { ok: true, updatedAt: doc.updatedAt });
  } catch (e) {
    if (e?.expose) return json(e.status, { error: String(e.message) });
    console.error('[progress] error:', e?.name || 'Error');
    return json(500, { error: 'server error' });
  }
}
