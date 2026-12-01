// node scripts/make-petals.mjs
// Tạo lớp cánh hoa rơi (VP9 có kênh trong suốt) cho hai hướng khung: public/brand/petals-{landscape,portrait}.webm.
// Mọi chuyển động tuần hoàn theo PETALS_SEC nên file lặp liền mạch. Tiêu chuẩn: references/edit-yeu-cau.md, Khung hình.
// Kết quả cố định (seed), chỉ chạy lại khi đổi hình dáng, mật độ hoặc độ mờ.
import path from 'node:path';
import {spawn} from 'node:child_process';
import {ROOT} from './lib/paths.mjs';
import {FPS, PETALS_SEC, petalsSrc} from '../src/footagePlan.ts';

const COUNT = 20, BLUR_SIGMA = 2.5, MARGIN = 80, SWAY = 30, TAU = Math.PI * 2;
const clamp = (v) => Math.max(0, Math.min(1, v));

const makePetals = (W, H) => {
  let seed = 7;
  const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
  // số vòng nguyên trong một chu kỳ, từ tốc độ mong muốn (px/giây)
  const laps = (speed, span, min) => Math.max(min, Math.round(speed * PETALS_SEC / span));
  return Array.from({length: COUNT}, (_, i) => ({
    // rải đều theo cột và hàng để không dồn cục
    x: ((i + rnd()) / COUNT) * (W + 2 * MARGIN),
    y: (((i * 7) % COUNT + rnd()) / COUNT) * (H + 2 * MARGIN),
    nx: laps(rnd(15, 55), W + 2 * MARGIN, 0),
    ny: laps(rnd(45, 95), H + 2 * MARGIN, 1),
    ph: rnd(0, TAU),
    sway: Math.round(rnd(0.5, 1.4) * PETALS_SEC / TAU),   // số nhịp lắc ngang
    spin: Math.round(rnd(-1.6, 1.6) * PETALS_SEC / TAU),  // số vòng xoay
    flip: Math.round(rnd(0.85, 2.4) * PETALS_SEC / Math.PI), // số lần lật
    s: rnd(13, 26), // nửa chiều dài
    a: rnd(0.75, 0.95),
  }));
};

const drawFrame = (buf, W, H, petals, u) => { // u: vị trí trong chu kỳ, 0..1
  buf.fill(0);
  const put = (x, y, c, a) => {
    if (a <= 0.004 || x < 0 || y < 0 || x >= W || y >= H) return;
    const i = (y * W + x) * 4, da = buf[i + 3] / 255, oa = a + da * (1 - a);
    for (let k = 0; k < 3; k++) buf[i + k] = (c[k] * a + buf[i + k] * da * (1 - a)) / oa;
    buf[i + 3] = oa * 255;
  };
  const shape = (cx, cy, R, color, alpha) => {
    for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const a = alpha(x - cx, y - cy);
      if (a > 0) put(x, y, color(x - cx, y - cy), a);
    }
  };
  const wrap = (v, m) => ((v % (m + 2 * MARGIN)) + (m + 2 * MARGIN)) % (m + 2 * MARGIN) - MARGIN;
  for (const p of petals) {
    const x = wrap(p.x + p.nx * (W + 2 * MARGIN) * u + SWAY * Math.sin(TAU * p.sway * u + p.ph), W);
    const y = wrap(p.y + p.ny * (H + 2 * MARGIN) * u, H);
    const th = p.ph + TAU * p.spin * u, co = Math.cos(th), si = Math.sin(th);
    const flip = 0.25 + 0.75 * Math.abs(Math.cos(Math.PI * p.flip * u + p.ph));
    const s = p.s;
    const inside = (dx, dy) => { // > 0 là trong cánh, độ lớn ~ khoảng cách tới viền (px)
      const l = dx * co + dy * si, w = (-dx * si + dy * co) / flip;
      return (1 - Math.hypot(l / s, w / (s * 0.62 * (0.7 + 0.3 * (l / s))))) * s * 0.6;
    };
    shape(x + 4, y + 6, s + 2, () => [150, 90, 40], (dx, dy) => 0.22 * clamp(inside(dx, dy)));
    shape(x, y, s + 2, (dx, dy) => { // trắng, đầu cánh pha cam
      const t = clamp(0.5 - (dx * co + dy * si) / (2 * s));
      return [255, 252 - 70 * t * t, 244 - 120 * t * t];
    }, (dx, dy) => p.a * clamp(inside(dx, dy)));
  }
};

for (const [portrait, W, H] of [[false, 1920, 1080], [true, 1080, 1920]]) {
  const out = path.join(ROOT, 'public', petalsSrc(portrait));
  const petals = makePetals(W, H);
  // Làm mờ trên màu đã nhân alpha để mép cánh không bị viền tối
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', 'pipe:0',
    '-vf', `format=gbrap,premultiply=inplace=1,gblur=sigma=${BLUR_SIGMA}:planes=15,unpremultiply=inplace=1,`
      + 'scale=out_color_matrix=bt709:out_range=tv,format=yuva420p',
    '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '32', '-g', '60', '-auto-alt-ref', '0', '-row-mt', '1', '-cpu-used', '2',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', out],
  {stdio: ['pipe', 'inherit', 'inherit']});
  const done = new Promise((resolve, reject) => ff.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg lỗi mã ${c}`)))));
  const buf = Buffer.alloc(W * H * 4);
  const frames = PETALS_SEC * FPS;
  for (let i = 0; i < frames; i++) {
    drawFrame(buf, W, H, petals, i / frames);
    if (!ff.stdin.write(Buffer.from(buf))) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;
  console.log(`xong ${out}`);
}
