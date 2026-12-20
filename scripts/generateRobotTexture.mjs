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

  save(filename) {
    const filePath = path.join(OUT_DIR, filename);
    fs.writeFileSync(filePath, encodePng(this.width, this.height, this.buf));
    console.log(`Generated ${filePath}`);
  }
}

// Grade 4x4 (512x512 -> 16 células únicas de 128x128, zero sobreposição)
function cell(col, row) {
  return [col * 128, row * 128];
}

function drawRivets(c, ox, oy) {
  for (const [rx, ry] of [
    [16, 16],
    [112, 16],
    [16, 112],
    [112, 112],
  ]) {
    c.circle(ox + rx, oy + ry, 4.5, '#a8b3bd', '#4a5259');
  }
}

function generateSpiderRobotAtlas() {
  const c = new ArtCanvas(512, 512);

  // Row 0: Chassi Principal (0: Front, 1: Back, 2: Right, 3: Left)
  // (0,0) Chassis Front (visor escuro + olho vermelho central + faixas industriais)
  {
    const [ox, oy] = cell(0, 0);
    c.fillGradRect(ox, oy, 128, 128, '#8a9196', '#565d63', 2);
    c.roundRect(ox + 8, oy + 8, 112, 112, 12, '#9aa1a6', '#5c6369', '#252a2e', 2.5);
    drawRivets(c, ox, oy);
    // Faixa laranja-ferrugem de alerta na base
    c.roundRect(ox + 16, oy + 94, 96, 16, 5, '#eb8b34', '#a8511b', '#3b1c08', 1.5);
    // Visor escuro central do sensor
    c.roundRect(ox + 26, oy + 26, 76, 56, 14, '#242930', '#12151a', '#0c0e12', 2.5);
    // Aro do olho
    c.circle(ox + 64, oy + 54, 21, '#3d4552', '#1b1f26');
    c.circle(ox + 64, oy + 54, 15, '#ff594d', '#b81d18');
    c.radialGlow(ox + 64, oy + 54, 28, '#ff3322', 0.48);
    c.circle(ox + 59, oy + 48, 4.5, '#ffffff', '#ffcfcc');
  }

  // (1,0) Chassis Back (grades de exaustão e bateria)
  {
    const [ox, oy] = cell(1, 0);
    c.fillGradRect(ox, oy, 128, 128, '#777e85', '#495057', 2);
    c.roundRect(ox + 10, oy + 10, 108, 108, 12, '#838a91', '#4d545c', '#202429', 2.5);
    for (let y = 26; y <= 82; y += 16) {
      c.roundRect(ox + 24, oy + y, 80, 9, 3, '#1e2329', '#111418', '#5a626b', 1);
    }
    c.roundRect(ox + 34, oy + 98, 60, 12, 4, '#3be0f2', '#1a8b99', '#103b42', 1.2);
  }

  // (2,0) Chassis Right & (3,0) Chassis Left
  for (const col of [2, 3]) {
    const [ox, oy] = cell(col, 0);
    c.fillGradRect(ox, oy, 128, 128, '#858c91', '#51585e', 2);
    c.roundRect(ox + 10, oy + 10, 108, 108, 12, '#91989e', '#575e66', '#22272c', 2.5);
    drawRivets(c, ox, oy);
    c.roundRect(ox + 28, oy + 44, 72, 38, 8, '#363c42', '#1f2429', '#12151a', 2);
    c.roundRect(ox + 34, oy + 52, 60, 10, 3, '#eb8b34', '#9e4c19');
  }

  // Row 1: Chassi Top/Bottom & Módulo Superior (0: Top, 1: Bottom, 2: PackTop, 3: PackSide)
  {
    const [ox, oy] = cell(0, 1);
    c.fillGradRect(ox, oy, 128, 128, '#959ca1', '#636a70', 2);
    c.roundRect(ox + 14, oy + 14, 100, 100, 12, '#a3aaaf', '#6b7278', '#252a2e', 2.5);
    c.roundRect(ox + 36, oy + 36, 56, 56, 10, '#464d54', '#2a2f36', '#16191d', 2);
    drawRivets(c, ox, oy);

    const [bx, by] = cell(1, 1);
    c.fillGradRect(bx, by, 128, 128, '#383e45', '#1d2126', 1.5);
    c.circle(bx + 64, by + 64, 34, '#242930', '#12151a');

    // (2,1) Core/Motor Top & (3,1) Core/Motor Side
    const [tx, ty] = cell(2, 1);
    c.fillGradRect(tx, ty, 128, 128, '#747c82', '#474e54', 1.5);
    c.roundRect(tx + 22, ty + 22, 84, 84, 14, '#eb8b34', '#a8511b', '#2b1305', 2.5);

    const [sx, sy] = cell(3, 1);
    c.fillGradRect(sx, sy, 128, 128, '#6c737a', '#42484f', 1.5);
    c.roundRect(sx + 18, sy + 28, 92, 72, 10, '#2e343b', '#1b1f24', '#101317', 2);
  }

  // Row 2: Coxa/Fêmur da Perna (4 faces únicas: 0 Front/Back, 1 Outer, 2 Inner, 3 Joint/Ends)
  for (let col = 0; col < 3; col++) {
    const [ox, oy] = cell(col, 2);
    c.fillGradRect(ox, oy, 128, 128, '#666d75', '#3e444a', 1.5);
    c.roundRect(ox + 16, oy + 12, 96, 104, 14, '#7d858e', '#4c535b', '#1c2026', 2.5);
    c.roundRect(ox + 34, oy + 40, 60, 48, 8, '#eb8b34', '#9e4c19', '#381906', 1.8);
  }
  {
    const [ox, oy] = cell(3, 2);
    c.fillGradRect(ox, oy, 128, 128, '#30363d', '#1b1f24', 1);
    c.circle(ox + 64, oy + 64, 40, '#4f5761', '#22272e');
  }

  // Row 3: Tíbia/Pata Inferior (0 Front/Back, 1 Side, 2 Tip/Foot, 3 Sensor/Eye Glow)
  for (let col = 0; col < 2; col++) {
    const [ox, oy] = cell(col, 3);
    c.fillGradRect(ox, oy, 128, 128, '#545b63', '#2d3238', 1.5);
    c.roundRect(ox + 18, oy + 12, 92, 104, 12, '#6c747d', '#3e444c', '#181c21', 2.5);
    c.fillGradRect(ox + 18, oy + 88, 92, 28, '#2b3036', '#16191d', 0);
  }
  {
    const [ox, oy] = cell(2, 3);
    c.fillGradRect(ox, oy, 128, 128, '#2b3036', '#16191d', 1);
    c.circle(ox + 64, oy + 64, 38, '#464e57', '#1e2228');

    const [ex, ey] = cell(3, 3);
    c.fillGradRect(ex, ey, 128, 128, '#ff4d42', '#b31b16', 0);
    c.radialGlow(ex + 64, ey + 64, 52, '#ffffff', 0.65);
  }

  c.save('spider_robot.png');
}

generateSpiderRobotAtlas();
