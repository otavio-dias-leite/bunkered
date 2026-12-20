import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT_DIR = path.resolve('public/textures');
fs.mkdirSync(OUT_DIR, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [
    Number.parseInt(c.slice(0, 2), 16),
    Number.parseInt(c.slice(2, 4), 16),
    Number.parseInt(c.slice(4, 6), 16),
  ];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mixRgb(c1, c2, t) {
  return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
}

class ArtCanvas {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.buf = Buffer.alloc(width * height * 4);
  }

  blendPixel(x, y, rgb, alpha = 1) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height || alpha <= 0) return;
    const a = clamp(alpha, 0, 1);
    const idx = (y * this.width + x) * 4;
    const inv = 1 - a;
    this.buf[idx] = Math.round(this.buf[idx] * inv + rgb[0] * a);
    this.buf[idx + 1] = Math.round(this.buf[idx + 1] * inv + rgb[1] * a);
    this.buf[idx + 2] = Math.round(this.buf[idx + 2] * inv + rgb[2] * a);
    this.buf[idx + 3] = 255;
  }

  fillGradRect(x, y, w, h, topHex, botHex, noiseAmt = 0) {
    const cTop = hexToRgb(topHex);
    const cBot = hexToRgb(botHex);
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.width, Math.ceil(x + w));
    const y1 = Math.min(this.height, Math.ceil(y + h));

    for (let py = y0; py < y1; py++) {
      const ty = clamp((py - y) / Math.max(1, h - 1), 0, 1);
      const base = mixRgb(cTop, cBot, ty);
      for (let px = x0; px < x1; px++) {
        let r = base[0];
        let g = base[1];
        let b = base[2];
        if (noiseAmt > 0) {
          const n = Math.sin(px * 0.41 + py * 0.27) * Math.cos(px * 0.21 - py * 0.43) * noiseAmt;
          r = clamp(r + n, 0, 255);
          g = clamp(g + n, 0, 255);
          b = clamp(b + n, 0, 255);
        }
        const idx = (py * this.width + px) * 4;
        this.buf[idx] = Math.round(r);
        this.buf[idx + 1] = Math.round(g);
        this.buf[idx + 2] = Math.round(b);
        this.buf[idx + 3] = 255;
      }
    }
  }

  roundRect(x, y, w, h, r, topHex, botHex = topHex, strokeHex = null, strokeW = 0, alpha = 1) {
    const cTop = hexToRgb(topHex);
    const cBot = hexToRgb(botHex);
    const cStroke = strokeHex ? hexToRgb(strokeHex) : null;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const hw = w / 2 - r;
    const hh = h / 2 - r;
    const pad = strokeW + 2;

    const x0 = Math.max(0, Math.floor(x - pad));
    const y0 = Math.max(0, Math.floor(y - pad));
    const x1 = Math.min(this.width, Math.ceil(x + w + pad));
    const y1 = Math.min(this.height, Math.ceil(y + h + pad));

    for (let py = y0; py < y1; py++) {
      const ty = clamp((py - y) / Math.max(1, h), 0, 1);
      const fill = mixRgb(cTop, cBot, ty);
      for (let px = x0; px < x1; px++) {
        const dx = Math.abs(px + 0.5 - cx) - hw;
        const dy = Math.abs(py + 0.5 - cy) - hh;
        const dist =
          Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;

        if (cStroke && strokeW > 0) {
          const outerAlpha = 1 - smoothstep(strokeW - 0.8, strokeW + 0.8, dist);
          const innerAlpha = 1 - smoothstep(-0.8, 0.8, dist);
          if (outerAlpha > 0) {
            this.blendPixel(px, py, mixRgb(cStroke, fill, innerAlpha), outerAlpha * alpha);
          }
        } else {
          const cov = 1 - smoothstep(-0.8, 0.8, dist);
          if (cov > 0) this.blendPixel(px, py, fill, cov * alpha);
        }
      }
    }
  }

  circle(cx, cy, radius, innerHex, outerHex = innerHex, alpha = 1) {
    const cIn = hexToRgb(innerHex);
    const cOut = hexToRgb(outerHex);
    const x0 = Math.max(0, Math.floor(cx - radius - 2));
    const y0 = Math.max(0, Math.floor(cy - radius - 2));
    const x1 = Math.min(this.width, Math.ceil(cx + radius + 2));
    const y1 = Math.min(this.height, Math.ceil(cy + radius + 2));

    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        const d = Math.hypot(px + 0.5 - cx, py + 0.5 - cy);
        const cov = 1 - smoothstep(radius - 0.9, radius + 0.9, d);
        if (cov > 0) {
          const t = clamp(d / Math.max(1, radius), 0, 1);
          this.blendPixel(px, py, mixRgb(cIn, cOut, t), cov * alpha);
        }
      }
    }
  }

  radialGlow(cx, cy, radius, hex, maxAlpha = 0.45) {
    const col = hexToRgb(hex);
    const x0 = Math.max(0, Math.floor(cx - radius));
    const y0 = Math.max(0, Math.floor(cy - radius));
    const x1 = Math.min(this.width, Math.ceil(cx + radius));
    const y1 = Math.min(this.height, Math.ceil(cy + radius));

    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        const d = Math.hypot(px + 0.5 - cx, py + 0.5 - cy);
        if (d < radius) {
          const t = 1 - d / radius;
          this.blendPixel(px, py, col, t * t * maxAlpha);
        }
      }
    }
  }

  capsule(x1, y1, x2, y2, radius, hex, alpha = 1) {
    const col = hexToRgb(hex);
    const pad = radius + 2;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - pad));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - pad));
    const maxX = Math.min(this.width, Math.ceil(Math.max(x1, x2) + pad));
    const maxY = Math.min(this.height, Math.ceil(Math.max(y1, y2) + pad));
    const vx = x2 - x1;
    const vy = y2 - y1;
    const lenSq = vx * vx + vy * vy || 1;

    for (let py = minY; py < maxY; py++) {
      for (let px = minX; px < maxX; px++) {
        const wx = px + 0.5 - x1;
        const wy = py + 0.5 - y1;
        const t = clamp((wx * vx + wy * vy) / lenSq, 0, 1);
        const d = Math.hypot(wx - t * vx, wy - t * vy);
        const cov = 1 - smoothstep(radius - 0.8, radius + 0.8, d);
        if (cov > 0) this.blendPixel(px, py, col, cov * alpha);
      }
    }
  }

  save(filename) {
    const filePath = path.join(OUT_DIR, filename);
    fs.writeFileSync(filePath, encodePng(this.width, this.height, this.buf));
    console.log(`Generated ${filePath}`);
  }
}

function cellXY(col, row) {
  return [col * 128, row * 128];
}

function generateNpcManAtlas() {
  const c = new ArtCanvas(1024, 1024);
  const hairDark = '#1d191b';
  const hairMid = '#2c2529';
  const hairLight = '#42383d';

  // (0,0) Head Front (cabelo cacheado escuro, óculos retangulares pretos, sorriso alegre!)
  {
    const [ox, oy] = cellXY(0, 0);
    c.fillGradRect(ox, oy, 128, 128, '#f0be99', '#d6946b', 1.2);
    c.radialGlow(ox + 64, oy + 68, 56, '#ffd9bd', 0.45);
    c.fillGradRect(ox, oy + 106, 128, 22, '#d18f66', '#b3714b', 1);

    // Cabelo cacheado escuro no topo
    c.fillGradRect(ox, oy, 128, 28, hairMid, hairDark, 2);
    for (let cx = 14; cx <= 114; cx += 18) {
      c.circle(ox + cx, oy + 26, 12, hairMid, hairDark);
      c.circle(ox + cx + 5, oy + 14, 10, hairLight, hairMid);
    }

    // Sobrancelhas simpáticas
    c.capsule(ox + 22, oy + 46, ox + 48, oy + 45, 3.2, '#1d181a');
    c.capsule(ox + 106, oy + 46, ox + 80, oy + 45, 3.2, '#1d181a');

    // Olhos amigáveis
    for (const ex of [36, 92]) {
      c.roundRect(ox + ex - 10, oy + 56, 20, 22, 6, '#2b2024', '#141012');
      c.circle(ox + ex - 3, oy + 61, 3, '#ffffff', '#e6f5ff');
    }

    // Armação de óculos retangular preta
    c.roundRect(ox + 16, oy + 50, 42, 32, 6, '#ffffff', '#ffffff', '#181a1f', 3.5, 0.14);
    c.roundRect(ox + 70, oy + 50, 42, 32, 6, '#ffffff', '#ffffff', '#181a1f', 3.5, 0.14);
    c.capsule(ox + 57, oy + 60, ox + 71, oy + 60, 2.5, '#181a1f');

    // Sorriso largo com dentes brancos
    c.roundRect(ox + 40, oy + 92, 48, 18, 8, '#75332d', '#4d1e1a', '#8c4e3b', 1.2);
    c.roundRect(ox + 44, oy + 94, 40, 8, 3, '#ffffff', '#e4ebf2');
  }

  // (1,0) Head Right & (2,0) Head Left (com hastes dos óculos e cabelo cacheado)
  for (const [col, flip] of [
    [1, false],
    [2, true],
  ]) {
    const [ox, oy] = cellXY(col, 0);
    c.fillGradRect(ox, oy, 128, 128, '#eab38b', '#cf8d63', 1.2);
    c.fillGradRect(ox, oy, 128, 36, hairMid, hairDark, 2);
    if (!flip) {
      c.fillGradRect(ox, oy + 28, 68, 88, hairMid, hairDark, 2);
      c.capsule(ox + 68, oy + 60, ox + 124, oy + 60, 2.8, '#181a1f');
    } else {
      c.fillGradRect(ox + 60, oy + 28, 68, 88, hairMid, hairDark, 2);
      c.capsule(ox + 4, oy + 60, ox + 60, oy + 60, 2.8, '#181a1f');
    }
  }

  // (3,0) Head Back & (4,0) Head Top
  {
    const [ox, oy] = cellXY(3, 0);
    c.fillGradRect(ox, oy, 128, 118, hairMid, hairDark, 2.5);
    for (let y = 20; y < 105; y += 22) {
      for (let x = 18; x < 115; x += 22) {
        c.circle(ox + x, oy + y, 12, hairLight, hairDark);
      }
    }
    c.fillGradRect(ox, oy + 114, 128, 14, '#cf8b61', '#b06d45', 1);

    const [tx, ty] = cellXY(4, 0);
    c.fillGradRect(tx, ty, 128, 128, hairMid, hairDark, 2.5);
    for (let y = 20; y < 112; y += 22) {
      for (let x = 20; x < 112; x += 22) {
        c.circle(tx + x, ty + y, 12, hairLight, hairDark);
      }
    }

    const [bx, by] = cellXY(5, 0);
    c.fillGradRect(bx, by, 128, 128, '#cf8b61', '#a86742', 1);

    for (const col of [6, 7]) {
      const [ex, ey] = cellXY(col, 0);
      c.fillGradRect(ex, ey, 128, 128, '#eab38b', '#cf8d63', 1);
      c.roundRect(ex + 34, ey + 30, 60, 68, 16, '#d99c73', '#b87952');
    }
  }

  // ROW 1: Camiseta cinza simples com gola careca suave
  for (let col = 0; col < 5; col++) {
    const [ox, oy] = cellXY(col, 1);
    c.fillGradRect(ox, oy, 128, 128, '#a4abb3', '#7e858d', 1.2);
    if (col === 0) {
      c.circle(ox + 64, oy + 4, 22, '#e0a279', '#bd7d55');
      c.capsule(ox + 42, oy + 8, ox + 64, oy + 24, 3.2, '#6c737a');
      c.capsule(ox + 86, oy + 8, ox + 64, oy + 24, 3.2, '#6c737a');
    } else if (col === 4) {
      c.circle(ox + 64, oy + 64, 24, '#e0a279', '#bd7d55');
    }
  }
  {
    const [bx, by] = cellXY(5, 1);
    c.fillGradRect(bx, by, 128, 128, '#2b2f36', '#1a1d21', 0);
  }

  // ROW 2 & 3: Braços com manga cinza curta + pele
  for (const row of [2, 3]) {
    for (let col = 0; col < 4; col++) {
      const [ox, oy] = cellXY(col, row);
      c.fillGradRect(ox, oy, 128, 54, '#9aa1a8', '#767d85', 1.2);
      c.fillGradRect(ox, oy + 54, 128, 74, '#eab38b', '#cf8d63', 1.2);
    }
    const [tx, ty] = cellXY(4, row);
    c.fillGradRect(tx, ty, 128, 128, '#9aa1a8', '#767d85', 1);
    const [fx, fy] = cellXY(5, row);
    c.fillGradRect(fx, fy, 128, 128, '#eab38b', '#c47e54', 1);
  }

  // ROW 4: Calça jeans/cinza escura
  for (let col = 0; col < 6; col++) {
    const [ox, oy] = cellXY(col, 4);
    c.fillGradRect(ox, oy, 128, 128, '#363d4a', '#242933', 1.5);
  }

  // ROW 5: Tênis escuros
  for (let col = 0; col < 6; col++) {
    const [ox, oy] = cellXY(col, 5);
    c.fillGradRect(ox, oy, 128, 102, '#2b3038', '#1b1e24', 1);
    c.fillGradRect(ox, oy + 102, 128, 26, '#d9e0e8', '#9ea6b0', 0);
  }

  // ROW 7: Cabelo cacheado 3D
  {
    const [ox, oy] = cellXY(0, 7);
    c.fillGradRect(ox, oy, 128, 128, hairMid, hairDark, 2);
    const [tx, ty] = cellXY(1, 7);
    c.fillGradRect(tx, ty, 128, 128, hairLight, hairDark, 2);
  }

  c.save('npc_man.png');
}

generateNpcManAtlas();
