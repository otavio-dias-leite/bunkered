import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 512;
const OUT = path.resolve(process.cwd(), 'public', 'textures', 'emp_tool.png');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodePng(w, h, rgba) {
  const stride = w * 4;
  const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw, { level: 6 })), pngChunk('IEND', Buffer.alloc(0))]);
}

function hex(h) {
  const c = h.replace('#', '');
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const mixRgb = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

class Tex {
  constructor() {
    this.buf = Buffer.alloc(SIZE * SIZE * 4);
  }
  blend(x, y, rgb, a = 1) {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || a <= 0) return;
    const al = clamp(a, 0, 1);
    const inv = 1 - al;
    const i = (y * SIZE + x) * 4;
    this.buf[i] = Math.round(this.buf[i] * inv + rgb[0] * al);
    this.buf[i + 1] = Math.round(this.buf[i + 1] * inv + rgb[1] * al);
    this.buf[i + 2] = Math.round(this.buf[i + 2] * inv + rgb[2] * al);
    this.buf[i + 3] = 255;
  }
  gradRect(x, y, w, h, topHex, botHex, noise = 1.6) {
    const c1 = hex(topHex);
    const c2 = hex(botHex);
    for (let py = Math.max(0, Math.floor(y)); py < Math.min(SIZE, Math.ceil(y + h)); py++) {
      const t = clamp((py - y) / Math.max(1, h - 1), 0, 1);
      const base = mixRgb(c1, c2, t);
      for (let px = Math.max(0, Math.floor(x)); px < Math.min(SIZE, Math.ceil(x + w)); px++) {
        const n = noise > 0 ? Math.sin(px * 0.43 + py * 0.31) * Math.cos(px * 0.23 - py * 0.37) * noise : 0;
        this.blend(px, py, [clamp(base[0] + n, 0, 255), clamp(base[1] + n, 0, 255), clamp(base[2] + n, 0, 255)], 1);
      }
    }
  }
  roundRect(x, y, w, h, r, topHex, botHex, strokeHex = null, strokeW = 0) {
    const c1 = hex(topHex);
    const c2 = hex(botHex);
    const cs = strokeHex ? hex(strokeHex) : null;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const hw = w / 2 - r;
    const hh = h / 2 - r;
    const pad = strokeW + 2;
    for (let py = Math.max(0, Math.floor(y - pad)); py < Math.min(SIZE, Math.ceil(y + h + pad)); py++) {
      const ty = clamp((py - y) / Math.max(1, h), 0, 1);
      const fill = mixRgb(c1, c2, ty);
      for (let px = Math.max(0, Math.floor(x - pad)); px < Math.min(SIZE, Math.ceil(x + w + pad)); px++) {
        const dx = Math.abs(px + 0.5 - cx) - hw;
        const dy = Math.abs(py + 0.5 - cy) - hh;
        const d = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
        if (cs && strokeW > 0) {
          const outer = 1 - smoothstep(strokeW - 0.8, strokeW + 0.8, d);
          const inner = 1 - smoothstep(-0.8, 0.8, d);
          if (outer > 0) this.blend(px, py, mixRgb(cs, fill, inner), outer);
        } else {
          const cov = 1 - smoothstep(-0.8, 0.8, d);
          if (cov > 0) this.blend(px, py, fill, cov);
        }
      }
    }
  }
  rivet(cx, cy) {
    this.roundRect(cx - 5, cy - 5, 10, 10, 4, '#242930', '#111418');
    this.roundRect(cx - 3, cy - 3, 6, 6, 3, '#c8d4e0', '#6d7a88');
  }
}

const t = new Tex();

// [0,0, 256x256] Chassi principal aço escovado BUNKERED (pistola/carabina body)
t.gradRect(0, 0, 256, 256, '#75828f', '#3d454f', 2.4);
t.roundRect(10, 10, 236, 236, 12, '#8593a1', '#48525e', '#1a1e24', 3.5);
t.roundRect(22, 26, 212, 42, 6, '#9eb0c2', '#5b6878', '#1f252e', 2.0);
for (let x = 36; x <= 204; x += 22) {
  t.roundRect(x, 82, 12, 68, 3, '#313942', '#1b2026', '#111418', 1.4);
}
// Faixa laranja-ferrugem de aviso militar + desgaste metálico
t.roundRect(22, 168, 212, 34, 5, '#d6782d', '#8c4414', '#261205', 2.0);
t.rivet(26, 26);
t.rivet(230, 26);
t.rivet(26, 230);
t.rivet(230, 230);

// [256,0, 256x256] Cano pesado com ranhuras de refrigeração e desgaste
t.gradRect(256, 0, 256, 256, '#56616e', '#2d343d', 2.0);
t.roundRect(266, 12, 236, 232, 10, '#687482', '#373f4a', '#161a1f', 3.2);
for (let y = 34; y <= 206; y += 34) {
  t.roundRect(284, y, 200, 18, 4, '#242a32', '#13161b', '#0d0f12', 1.5);
}
t.roundRect(286, 86, 196, 8, 2, '#b8c6d4', '#6d7b8a');

// [0,256, 256x256] Bobina de cobre EMP + anéis de aço isolantes
t.gradRect(0, 256, 256, 256, '#4c535c', '#262b30', 2.0);
t.roundRect(12, 268, 232, 232, 12, '#626b75', '#343a42', '#14171c', 3.0);
for (let y = 286; y <= 462; y += 26) {
  t.roundRect(26, y, 204, 17, 5, '#e8904a', '#994716', '#2b1204', 1.8);
}

// [256,256, 128x128] Punho / empunhadura com bandagem tática marrom-escuro
t.gradRect(256, 256, 128, 128, '#5c4637', '#33251c', 2.2);
t.roundRect(262, 262, 116, 116, 8, '#6e523f', '#3d2c20', '#1a120c', 2.5);
for (let y = 274; y <= 358; y += 20) {
  t.roundRect(268, y, 104, 12, 3, '#82634c', '#4a3526', '#1c120b', 1.2);
}

// [256,384, 128x128] Tubo inferior / madeira envelhecida escopeta
t.gradRect(256, 384, 128, 128, '#7a573e', '#452e1e', 2.0);
t.roundRect(262, 390, 116, 116, 8, '#8a6247', '#4f3523', '#1d120a', 2.5);
for (let x = 274; x <= 360; x += 18) {
  t.roundRect(x, 400, 10, 96, 3, '#543927', '#2e1d12');
}

// [384,256, 128x128] Condensador / núcleo de plasma ciano luminoso
t.gradRect(384, 256, 128, 128, '#7df9ff', '#1696b3', 1.2);
t.roundRect(390, 262, 116, 116, 12, '#c4fcff', '#27cce0', '#0a3a45', 3.0);
t.roundRect(416, 278, 64, 84, 8, '#ffffff', '#75f6ff');

// [384,384, 128x128] Receptor reforçado escuro escopeta com brilho ferrugem
t.gradRect(384, 384, 128, 128, '#4f5761', '#262b33', 2.2);
t.roundRect(390, 390, 116, 116, 10, '#616a75', '#2e343d', '#111418', 2.8);
t.roundRect(402, 434, 92, 26, 4, '#eb8634', '#9e4714', '#291103', 1.6);

fs.writeFileSync(OUT, encodePng(SIZE, SIZE, t.buf));
console.log('Generated high-detail 512x512 emp_tool.png');
