import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 256; // Alta definição 256x256 alinhada ao atlas 1024x1024 (célula 128 -> x2)
const OUT_DIR = path.resolve(process.cwd(), 'public', 'textures');
fs.mkdirSync(OUT_DIR, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

function writePng(filePath, rgba, w, h) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  fs.writeFileSync(
    filePath,
    Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw, { level: 6 })), pngChunk('IEND', Buffer.alloc(0))]),
  );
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

class FaceCanvas {
  constructor() {
    this.buf = Buffer.alloc(SIZE * SIZE * 4);
  }

  blend(x, y, rgb, alpha = 1) {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || alpha <= 0) return;
    const a = clamp(alpha, 0, 1);
    const inv = 1 - a;
    const idx = (y * SIZE + x) * 4;
    this.buf[idx] = Math.round(this.buf[idx] * inv + rgb[0] * a);
    this.buf[idx + 1] = Math.round(this.buf[idx + 1] * inv + rgb[1] * a);
    this.buf[idx + 2] = Math.round(this.buf[idx + 2] * inv + rgb[2] * a);
    this.buf[idx + 3] = 255;
  }

  fillGradRect(x, y, w, h, topHex, botHex) {
    const c1 = hex(topHex);
    const c2 = hex(botHex);
    for (let py = Math.max(0, Math.floor(y)); py < Math.min(SIZE, Math.ceil(y + h)); py++) {
      const t = clamp((py - y) / Math.max(1, h - 1), 0, 1);
      const col = mixRgb(c1, c2, t);
      for (let px = Math.max(0, Math.floor(x)); px < Math.min(SIZE, Math.ceil(x + w)); px++) {
        this.blend(px, py, col, 1);
      }
    }
  }

  fillGradRectH(x, y, w, h, leftHex, rightHex, alpha = 1) {
    const c1 = hex(leftHex);
    const c2 = hex(rightHex);
    for (let py = Math.max(0, Math.floor(y)); py < Math.min(SIZE, Math.ceil(y + h)); py++) {
      for (let px = Math.max(0, Math.floor(x)); px < Math.min(SIZE, Math.ceil(x + w)); px++) {
        const t = clamp((px - x) / Math.max(1, w - 1), 0, 1);
        this.blend(px, py, mixRgb(c1, c2, t), alpha);
      }
    }
  }

  radialGlow(cx, cy, r, colorHex, maxAlpha = 0.45) {
    const col = hex(colorHex);
    for (let py = Math.max(0, Math.floor(cy - r)); py < Math.min(SIZE, Math.ceil(cy + r)); py++) {
      for (let px = Math.max(0, Math.floor(cx - r)); px < Math.min(SIZE, Math.ceil(cx + r)); px++) {
        const d = Math.hypot(px + 0.5 - cx, py + 0.5 - cy);
        if (d < r) {
          const t = 1 - d / r;
          this.blend(px, py, col, t * t * maxAlpha);
        }
      }
    }
  }

  roundRect(x, y, w, h, r, topHex, botHex = topHex, strokeHex = null, strokeW = 0) {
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
        const dist = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
        if (cs && strokeW > 0) {
          const outer = 1 - smoothstep(strokeW - 0.9, strokeW + 0.9, dist);
          const inner = 1 - smoothstep(-0.9, 0.9, dist);
          if (outer > 0) this.blend(px, py, mixRgb(cs, fill, inner), outer);
        } else {
          const cov = 1 - smoothstep(-0.9, 0.9, dist);
          if (cov > 0) this.blend(px, py, fill, cov);
        }
      }
    }
  }

  circle(cx, cy, r, inHex, outHex = inHex, alpha = 1) {
    const ci = hex(inHex);
    const co = hex(outHex);
    for (let py = Math.max(0, Math.floor(cy - r - 2)); py < Math.min(SIZE, Math.ceil(cy + r + 2)); py++) {
      for (let px = Math.max(0, Math.floor(cx - r - 2)); px < Math.min(SIZE, Math.ceil(cx + r + 2)); px++) {
        const d = Math.hypot(px + 0.5 - cx, py + 0.5 - cy);
        const cov = 1 - smoothstep(r - 0.9, r + 0.9, d);
        if (cov > 0) this.blend(px, py, mixRgb(ci, co, clamp(d / Math.max(1, r), 0, 1)), cov * alpha);
      }
    }
  }

  capsule(x1, y1, x2, y2, radius, colorHex, alpha = 1) {
    const col = hex(colorHex);
    const pad = radius + 2;
    const vx = x2 - x1;
    const vy = y2 - y1;
    const lenSq = vx * vx + vy * vy || 1;
    for (let py = Math.max(0, Math.floor(Math.min(y1, y2) - pad)); py < Math.min(SIZE, Math.ceil(Math.max(y1, y2) + pad)); py++) {
      for (let px = Math.max(0, Math.floor(Math.min(x1, x2) - pad)); px < Math.min(SIZE, Math.ceil(Math.max(x1, x2) + pad)); px++) {
        const wx = px + 0.5 - x1;
        const wy = py + 0.5 - y1;
        const t = clamp((wx * vx + wy * vy) / lenSq, 0, 1);
        const d = Math.hypot(wx - t * vx, wy - t * vy);
        const cov = 1 - smoothstep(radius - 0.85, radius + 0.85, d);
        if (cov > 0) this.blend(px, py, col, cov * alpha);
      }
    }
  }

  hairStrand(cx, topY, w, h, shiftX, topHex, botHex, strokeHex = '#24140e') {
    const cTop = hex(topHex);
    const cBot = hex(botHex);
    const cs = hex(strokeHex);
    const pad = 4;
    for (let py = Math.max(0, Math.floor(topY - pad)); py < Math.min(SIZE, Math.ceil(topY + h + pad)); py++) {
      const ty = (py - topY) / h;
      if (ty < -0.15 || ty > 1.15) continue;
      const tc = clamp(ty, 0, 1);
      const halfSpan = (w / 2) * (1 - Math.pow(tc, 1.35));
      const midX = cx + shiftX * tc;
      const fill = mixRgb(cTop, cBot, tc);
      for (
        let px = Math.max(0, Math.floor(cx - w / 2 - Math.abs(shiftX) - pad));
        px < Math.min(SIZE, Math.ceil(cx + w / 2 + Math.abs(shiftX) + pad));
        px++
      ) {
        const dx = Math.abs(px + 0.5 - midX) - halfSpan;
        const dy = ty < 0 ? -ty * h : ty > 1 ? (ty - 1) * h : 0;
        const dist = dy > 0 ? Math.hypot(Math.max(dx, 0), dy) : dx;
        const outer = 1 - smoothstep(1.2, 2.8, dist);
        const inner = 1 - smoothstep(-0.8, 0.8, dist);
        if (outer > 0) this.blend(px, py, mixRgb(cs, fill, inner), outer);
      }
    }
  }
}

const hairDark = '#4a2618';
const hairMid = '#6e3c26';
const hairLight = '#945638';

for (const expr of ['normal', 'happy', 'angry', 'surprised', 'wink']) {
  const c = new FaceCanvas();

  // Base de pele sombreada fiel ao atlas 1024 (suave, com volume e oclusão lateral)
  c.fillGradRect(0, 0, SIZE, SIZE, '#f8d2b4', '#e39e70');
  c.radialGlow(128, 136, 112, '#ffe7d4', 0.55);
  c.fillGradRectH(0, 0, 18, SIZE, '#d48d61', '#f0b88e', 0.45);
  c.fillGradRectH(SIZE - 18, 0, 18, SIZE, '#f0b88e', '#d48d61', 0.45);
  c.fillGradRect(0, 212, SIZE, 44, '#e09b6d', '#bd744a');

  if (expr === 'happy' || expr === 'wink') {
    c.radialGlow(46, 182, 24, '#f27972', 0.34);
    c.radialGlow(210, 182, 24, '#f27972', 0.34);
  }

  // Franja estilizada idêntica ao player_skin.png (pontas angulares com contorno)
  c.fillGradRect(0, 0, SIZE, 56, hairMid, hairDark);
  c.hairStrand(32, 40, 60, 52, -8, hairMid, hairDark);
  c.hairStrand(100, 36, 68, 60, 10, hairLight, hairMid);
  c.hairStrand(158, 36, 64, 54, -6, hairLight, hairMid);
  c.hairStrand(220, 40, 60, 52, 8, hairMid, hairDark);
  c.radialGlow(92, 20, 48, hairLight, 0.42);
  c.radialGlow(172, 22, 44, hairLight, 0.38);

  const drawEye = (cx, cy, isLeft) => {
    if (expr === 'wink' && isLeft) {
      c.capsule(cx - 22, cy + 4, cx + 2, cy - 8, 5.2, '#18110e');
      c.capsule(cx + 2, cy - 8, cx + 22, cy + 4, 5.2, '#18110e');
      return;
    }

    const eyeH = expr === 'surprised' ? 70 : expr === 'happy' ? 56 : 66;
    const eyeY = cy - eyeH / 2;

    // Esclera branca nítida com contorno escuro suave
    c.roundRect(cx - 26, eyeY, 52, eyeH, 14, '#ffffff', '#e4ecf5', '#140f16', 3.5);
    // Sombra sutil da pálpebra superior dentro do olho
    c.fillGradRect(cx - 23, eyeY + 3, 46, 10, '#cfd9e6', '#ffffff');

    // Íris preta com degradê e brilho duplo
    const irisW = expr === 'surprised' ? 22 : 26;
    const irisH = expr === 'surprised' ? 38 : expr === 'happy' ? 38 : 44;
    const irisOffY = expr === 'angry' ? 4 : expr === 'happy' ? -2 : 1;
    c.roundRect(cx - irisW / 2, cy - irisH / 2 + irisOffY, irisW, irisH, 10, '#222633', '#07080c');
    c.circle(cx - 4, cy - 11 + irisOffY, 5.5, '#ffffff', '#dff5ff');
    c.circle(cx + 5, cy + 9 + irisOffY, 2.4, '#b8d7f5', '#8cb5de', 0.75);

    // Pálpebra raivosa inclinada sobre o topo do olho
    if (expr === 'angry') {
      const dropY = isLeft ? 8 : -8;
      c.capsule(cx - 28, eyeY - 2 - dropY * 0.4, cx + 28, eyeY + 4 + dropY, 8.5, '#f0b890');
    }
  };

  drawEye(68, 144, true);
  drawEye(188, 144, false);

  // Sobrancelhas expressivas
  const drawBrow = (cx, isLeft) => {
    const dir = isLeft ? 1 : -1;
    if (expr === 'angry') {
      c.capsule(cx - 28, 92 - dir * 8, cx + 28, 104 + dir * 10, 8, '#1a110e');
    } else if (expr === 'surprised') {
      c.capsule(cx - 26, 82, cx + 26, 78, 7, '#1a110e');
    } else if (expr === 'happy') {
      c.capsule(cx - 26, 88, cx + 26, 84, 7.2, '#1a110e');
    } else {
      c.capsule(cx - 28, 94 - dir * 5, cx + 28, 102 + dir * 5, 8.2, '#1a110e');
    }
  };
  drawBrow(68, true);
  drawBrow(188, false);

  // Boca
  if (expr === 'happy' || expr === 'wink') {
    c.capsule(106, 198, 128, 210, 4.2, '#8a482c');
    c.capsule(128, 210, 150, 198, 4.2, '#8a482c');
    c.capsule(114, 216, 142, 216, 2.2, '#c77f56', 0.45);
  } else if (expr === 'surprised') {
    c.circle(128, 206, 11, '#5e2c1d', '#3b1910');
    c.circle(126, 203, 4.5, '#d67360', '#a64d3d', 0.7);
  } else if (expr === 'angry') {
    c.capsule(108, 206, 128, 199, 3.8, '#8a482c');
    c.capsule(128, 199, 148, 206, 3.8, '#8a482c');
  } else {
    c.capsule(108, 200, 148, 200, 3.6, '#9c5938');
    c.capsule(116, 208, 140, 208, 2.2, '#c78056', 0.45);
  }

  writePng(path.join(OUT_DIR, `expr_${expr}.png`), c.buf, SIZE, SIZE);
  console.log(`Generated upgraded 256x256 expr_${expr}.png`);
}
