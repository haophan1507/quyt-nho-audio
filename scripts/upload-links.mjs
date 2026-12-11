// node scripts/upload-links.mjs [tc021 ts021 ...]   (không tham số: mọi tập có video trong out/)
// Gom video đã render vào upload/ bằng hardlink (không tốn thêm ổ), tên rõ ràng để tải lên không lẫn:
//   upload/youtube/<mã> - <tên truyện>.mp4         (+ "<mã> - <tên truyện> - bìa.png" nếu có thumb.png)
//   upload/tiktok/<mã> - Phần 1-2 - <tên truyện>.mp4
// Tên truyện lấy từ tiêu đề YouTube trong dang-bai.md (phần trước " | "), thiếu thì lấy title trong episode.json.
// File gốc trong out/ giữ nguyên tên (status.mjs, render-episode.mjs dùng). Render lại thì chạy lại script này.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT} from './lib/paths.mjs';

const EP = path.join(ROOT, 'episodes');
const UP = path.join(ROOT, 'upload');
const want = new Set(process.argv.slice(2));

const eps = fs.readdirSync(EP).flatMap((g) => {
  const gd = path.join(EP, g);
  return fs.statSync(gd).isDirectory() ? fs.readdirSync(gd).map((n) => path.join(gd, n)) : [];
}).filter((d) => fs.existsSync(path.join(d, 'out')));

const clean = (s) => s.replace(/[\/\\:*?"<>|]+/g, ' -').replace(/\s+/g, ' ').trim().slice(0, 150);
const titleOf = (d) => {
  const f = path.join(d, 'dang-bai.md');
  const m = fs.existsSync(f) && fs.readFileSync(f, 'utf8').match(/## Tiêu đề YouTube[\s\S]*?```\s*\n([^\n]+)/);
  if (m) return m[1].split(' | ')[0];
  try { return JSON.parse(fs.readFileSync(path.join(d, 'episode.json'), 'utf8')).title || ''; } catch { return ''; }
};
const link = (src, dst) => {
  fs.mkdirSync(path.dirname(dst), {recursive: true});
  fs.rmSync(dst, {force: true});
  fs.linkSync(src, dst);
  console.log('  ' + path.relative(ROOT, dst));
};

let n = 0;
for (const d of eps) {
  const code = path.basename(d).split('-')[0];
  if (want.size && !want.has(code)) continue;
  const out = path.join(d, 'out');
  const files = fs.readdirSync(out);
  const parts = files.filter((f) => /^tiktok-\d+\.mp4$/.test(f)).sort();
  if (!files.includes('youtube.mp4') && !parts.length) continue;
  // xóa link cũ của tập này (số phần có thể đổi)
  for (const sub of ['youtube', 'tiktok']) {
    const sd = path.join(UP, sub);
    if (fs.existsSync(sd)) for (const f of fs.readdirSync(sd)) if (f.startsWith(code + ' - ')) fs.rmSync(path.join(sd, f));
  }
  const name = clean(titleOf(d));
  console.log(code);
  if (files.includes('youtube.mp4')) link(path.join(out, 'youtube.mp4'), path.join(UP, 'youtube', `${code} - ${name}.mp4`));
  if (files.includes('thumb.png')) link(path.join(out, 'thumb.png'), path.join(UP, 'youtube', `${code} - ${name} - bìa.png`));
  parts.forEach((f, i) => {
    link(path.join(out, f), path.join(UP, 'tiktok', `${code} - Phần ${i + 1}-${parts.length} - ${name}.mp4`));
    const cover = f.replace('.mp4', '-cover.png');
    if (files.includes(cover)) link(path.join(out, cover), path.join(UP, 'tiktok', `${code} - Phần ${i + 1}-${parts.length} - ${name} - bìa.png`));
  });
  n++;
}
console.log(`${n} tập -> upload/youtube, upload/tiktok`);
