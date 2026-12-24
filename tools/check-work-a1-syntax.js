#!/usr/bin/env node
/* Kiểm tra public/conversation/work-<level>-syntax.js với work-<level>-data.js. CHỈ ĐỌC, không ghi file nào.
   Cách chạy (từ thư mục gốc repo):
     node tools/check-work-a1-syntax.js              -> a1, bắt buộc đủ toàn bộ id 1..N
     node tools/check-work-a1-syntax.js --range 1-100 -> chỉ bắt buộc đủ id trong khoảng (vòng 1)
     node tools/check-work-a1-syntax.js --level a2 [--range 1-500] -> kiểm a2 (a1 | a2 | b1, mặc định a1)
   Kiểm tra:
     1. Ghép các w lại khớp câu en (bỏ qua dấu câu, gộp khoảng trắng, phân biệt hoa thường).
     2. role / pos nằm trong danh sách cho phép; note là chuỗi không rỗng.
     3. Mỗi từ có ipa không rỗng và trùng token IPA cùng vị trí; tổng token = số token IPA của câu.
      Từ nối gạch mà IPA câu tách 2 token (double-check = ˈdʌbəl tʃɛk) ghi ipa "ˈdʌbəl tʃɛk", chiếm 2 token.
   Exit code 0 = không lỗi, 1 = có lỗi. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['a1', 'a2', 'b1'];

const ROLES = new Set(['S', 'V', 'O', 'C', 'A', 'X']);
const POS = new Set(['n', 'v', 'aux', 'adj', 'adv', 'det', 'pron', 'prep', 'conj', 'int', 'part']);

function load(file, globalName) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  const v = ctx.window[globalName];
  if (v === undefined) throw new Error(`${path.basename(file)} không khai báo window.${globalName}`);
  return v;
}

// Bỏ dấu câu, giữ chữ/số/dấu nháy trong từ (I'm, don't), gộp khoảng trắng.
const norm = (s) => String(s)
  .replace(/[’‘]/g, "'")
  .replace(/[^\p{L}\p{N}'\s-]/gu, ' ')
  .replace(/(^|\s)['-]+|['-]+(?=\s|$)/g, '$1')
  .replace(/\s+/g, ' ')
  .trim();

const ipaTokens = (s) => String(s).trim().replace(/^\/|\/$/g, '').trim().split(/\s+/).filter(Boolean);

function parseRange(argv) {
  const i = argv.indexOf('--range');
  if (i < 0) return null;
  const m = /^(\d+)-(\d+)$/.exec(argv[i + 1] || '');
  if (!m) throw new Error('--range phải có dạng a-b, ví dụ 1-100');
  return [Number(m[1]), Number(m[2])];
}

function parseLevel(argv) {
  const i = argv.indexOf('--level');
  if (i < 0) return 'a1';
  const lv = String(argv[i + 1] || '').toLowerCase();
  if (!LEVELS.includes(lv)) throw new Error(`--level phải là một trong: ${LEVELS.join(', ')}`);
  return lv;
}

function main() {
  const LEVEL = parseLevel(process.argv.slice(2));
  const DATA = path.join(ROOT, `public/conversation/work-${LEVEL}-data.js`);
  const SYNTAX = path.join(ROOT, `public/conversation/work-${LEVEL}-syntax.js`);
  if (!fs.existsSync(SYNTAX)) throw new Error(`Không tìm thấy ${path.relative(ROOT, SYNTAX)}`);
  const phrases = load(DATA, 'WORK_PHRASES');
  const syntax = load(SYNTAX, 'WORK_SYNTAX');
  const N = phrases.length;
  const range = parseRange(process.argv.slice(2)) || [1, N];
  const errors = [];
  const err = (id, msg) => errors.push(`#${id}: ${msg}`);

  const keys = Object.keys(syntax);
  for (const k of keys) {
    const id = Number(k);
    if (!Number.isInteger(id) || id < 1 || id > N) { err(k, `key ngoài khoảng 1..${N}`); continue; }
    const [en, ipa] = phrases[id - 1];
    const entry = syntax[k];
    if (!entry || !Array.isArray(entry.parts) || entry.parts.length === 0) { err(id, 'thiếu parts'); continue; }

    const words = [];
    entry.parts.forEach((p, pi) => {
      if (!ROLES.has(p.role)) err(id, `part ${pi}: role không hợp lệ "${p.role}"`);
      if (typeof p.note !== 'string' || !p.note.trim()) err(id, `part ${pi}: thiếu note`);
      if (!Array.isArray(p.words) || p.words.length === 0) { err(id, `part ${pi}: thiếu words`); return; }
      p.words.forEach((w, wi) => {
        if (typeof w.w !== 'string' || !norm(w.w)) err(id, `part ${pi} word ${wi}: w rỗng`);
        if (!POS.has(w.pos)) err(id, `part ${pi} word ${wi} "${w.w}": pos không hợp lệ "${w.pos}"`);
        if (typeof w.ipa !== 'string' || !w.ipa.trim()) err(id, `part ${pi} word ${wi} "${w.w}": thiếu ipa`);
        words.push(w);
      });
    });

    // 1. Ghép từ = câu
    const joined = norm(words.map((w) => w.w).join(' '));
    const target = norm(en);
    if (joined !== target) err(id, `ghép từ không khớp câu\n    câu : "${target}"\n    ghép: "${joined}"`);

    // 3. IPA
    const toks = ipaTokens(ipa);
    const used = words.reduce((n, w) => n + (ipaTokens(w.ipa).length || 1), 0);
    if (toks.length !== used) {
      err(id, `số token IPA của câu (${toks.length}) khác số token IPA của các từ (${used})`);
    } else {
      let t = 0;
      words.forEach((w) => {
        const own = ipaTokens(w.ipa);
        const exp = toks.slice(t, t + (own.length || 1)).join(' ');
        if (String(w.ipa).trim() !== exp) err(id, `từ "${w.w}": ipa "${w.ipa}" khác token IPA câu "${exp}"`);
        t += own.length || 1;
      });
    }
  }

  // Độ phủ
  const missing = [];
  for (let id = range[0]; id <= range[1]; id++) if (!(id in syntax)) missing.push(id);
  if (missing.length) errors.push(`Thiếu ${missing.length} id trong ${range[0]}-${range[1]}: ${missing.join(', ')}`);

  const size = fs.statSync(SYNTAX).size;
  console.log(`work-${LEVEL}-data.js : ${N} câu`);
  console.log(`work-${LEVEL}-syntax.js: ${keys.length} câu có phân tích, ${(size / 1024).toFixed(1)} KB`);
  console.log(`Khoảng bắt buộc : ${range[0]}-${range[1]}`);
  if (errors.length) {
    console.log(`\nFAIL - ${errors.length} lỗi:`);
    errors.forEach((e) => console.log('  ' + e));
    process.exit(1);
  }
  console.log('\nPASS - không có lỗi.');
}

main();
