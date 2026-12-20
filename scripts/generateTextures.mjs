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

  hairStrand(cx, topY, w, h, tipShiftX, topHex, botHex, strokeHex = '#24140e') {
    const cTop = hexToRgb(topHex);
    const cBot = hexToRgb(botHex);
    const cStroke = hexToRgb(strokeHex);
    const pad = 3;
    const x0 = Math.max(0, Math.floor(cx - w / 2 - Math.abs(tipShiftX) - pad));
    const y0 = Math.max(0, Math.floor(topY - pad));
    const x1 = Math.min(this.width, Math.ceil(cx + w / 2 + Math.abs(tipShiftX) + pad));
    const y1 = Math.min(this.height, Math.ceil(topY + h + pad));

    for (let py = y0; py < y1; py++) {
      const ty = (py - topY) / h;
      if (ty < -0.15 || ty > 1.15) continue;
      const tClamped = clamp(ty, 0, 1);
      const halfSpan = (w / 2) * (1 - Math.pow(tClamped, 1.35));
      const midX = cx + tipShiftX * tClamped;
      const fill = mixRgb(cTop, cBot, tClamped);

      for (let px = x0; px < x1; px++) {
        const dx = Math.abs(px + 0.5 - midX) - halfSpan;
        const dy = ty < 0 ? -ty * h : ty > 1 ? (ty - 1) * h : 0;
        const dist = dy > 0 ? Math.hypot(Math.max(dx, 0), dy) : dx;

        const outer = 1 - smoothstep(0.8, 1.8, dist);
        const inner = 1 - smoothstep(-0.6, 0.6, dist);
        if (outer > 0) {
          this.blendPixel(px, py, mixRgb(cStroke, fill, inner), outer);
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

function cellXY(col, row) {
  return [col * 128, row * 128];
}

// === Personagem fiel à nova referência (Jaqueta vermelha aberta, mochila cáqui-oliva, luvas sem dedos, cinto com bolsos, calça cargo com joelheiras e botas marrons) ===
function generateCharacterAtlas(filename, isNpc) {
  const c = new ArtCanvas(1024, 1024);

  const hairDark = isNpc ? '#291a14' : '#4a2618';
  const hairMid = isNpc ? '#3e271e' : '#6e3c26';
  const hairLight = isNpc ? '#59392d' : '#945638';

  // --- ROW 0: CABEÇA (6 faces únicas + orelhas) ---
  {
    const [ox, oy] = cellXY(0, 0);
    c.fillGradRect(ox, oy, 128, 128, '#f8d2b4', '#e39e70', 1.2);
    c.radialGlow(ox + 64, oy + 68, 56, '#ffe7d4', 0.52);
    c.fillGradRect(ox, oy, 9, 128, '#d48d61', '#f0b88e', 0);
    c.fillGradRect(ox + 119, oy, 9, 128, '#f0b88e', '#d48d61', 0);
    c.fillGradRect(ox, oy + 106, 128, 22, '#e09b6d', '#bd744a', 1);
    c.fillGradRect(ox, oy + 24, 128, 20, '#b56e47', '#f5c7a2', 0);

    // Franja em M / pontas suaves exatamente como na referência
    c.fillGradRect(ox, oy, 128, 28, hairMid, hairDark, 1.5);
    c.hairStrand(ox + 16, oy + 20, 30, 26, -4, hairMid, hairDark);
    c.hairStrand(ox + 50, oy + 18, 34, 30, 5, hairLight, hairMid);
    c.hairStrand(ox + 79, oy + 18, 32, 27, -3, hairLight, hairMid);
    c.hairStrand(ox + 110, oy + 20, 30, 26, 4, hairMid, hairDark);
    c.radialGlow(ox + 46, oy + 10, 24, hairLight, 0.45);
    c.radialGlow(ox + 86, oy + 11, 22, hairLight, 0.4);

    // Sobrancelhas grossas inclinadas para o centro
    c.capsule(ox + 18, oy + 46, ox + 48, oy + 53, 4.2, '#1a110e');
    c.capsule(ox + 110, oy + 46, ox + 80, oy + 53, 4.2, '#1a110e');

    // Olhos expressivos da referência (parte escura externa + barra branca interna nítida)
    for (const [ex, whiteOnRight] of [
      [34, true],
      [94, false],
    ]) {
      c.roundRect(ox + ex - 13, oy + 56, 26, 33, 6, '#231b26', '#120e14', '#100c12', 1.6);
      const wx = whiteOnRight ? ox + ex + 3 : ox + ex - 11;
      c.roundRect(wx, oy + 58, 8, 29, 2.5, '#ffffff', '#dce4ed');
      const ix = whiteOnRight ? ox + ex - 9 : ox + ex + 1;
      c.roundRect(ix, oy + 61, 10, 22, 3, '#3b2c40', '#140f17');
      c.circle(ix + 3.5, oy + 65, 2.8, '#ffffff', '#e6f7ff');
    }

    // Boca discreta horizontal
    c.capsule(ox + 54, oy + 100, ox + 74, oy + 100, 1.8, '#a66340');
    c.capsule(ox + 58, oy + 104, ox + 70, oy + 104, 1.2, '#c98258', 0.45);
  }

  // (1,0) Head Right & (2,0) Head Left (com costeleta antes da orelha e nuca coberta como no perfil da referência!)
  for (const [col, flip] of [
    [1, false],
    [2, true],
  ]) {
    const [ox, oy] = cellXY(col, 0);
    c.fillGradRect(ox, oy, 128, 128, '#f6c8a5', '#d99568', 1.5);
    c.fillGradRect(ox, oy, 128, 38, hairMid, hairDark, 1.5);
    if (!flip) {
      // Cabelo na nuca (esquerda) + costeleta na frente da orelha
      c.fillGradRect(ox, oy + 30, 74, 88, hairMid, hairDark, 1.5);
      c.hairStrand(ox + 86, oy + 30, 24, 48, -4, hairMid, hairDark);
      c.radialGlow(ox + 42, oy + 46, 30, hairLight, 0.36);
    } else {
      c.fillGradRect(ox + 54, oy + 30, 74, 88, hairMid, hairDark, 1.5);
      c.hairStrand(ox + 42, oy + 30, 24, 48, 4, hairMid, hairDark);
      c.radialGlow(ox + 86, oy + 46, 30, hairLight, 0.36);
    }
  }

  // (3,0) Head Back (camadas de mechas descendo na nuca como na vista de costas!)
  {
    const [ox, oy] = cellXY(3, 0);
    c.fillGradRect(ox, oy, 128, 118, hairMid, hairDark, 2);
    for (let i = 0; i < 5; i++) {
      c.hairStrand(ox + 16 + i * 24, oy + 38, 28, 70, (i - 2) * 3, hairLight, hairDark);
    }
    c.radialGlow(ox + 64, oy + 28, 48, hairLight, 0.38);
    c.fillGradRect(ox, oy + 114, 128, 14, '#cf8b61', '#b06d45', 1);
  }

  // (4,0) Head Top & (5,0) Head Bottom & (6,0)-(7,0) Orelhas
  {
    const [ox, oy] = cellXY(4, 0);
    c.fillGradRect(ox, oy, 128, 128, hairLight, hairMid, 2);
    c.radialGlow(ox + 64, oy + 64, 48, hairLight, 0.42);

    const [bx, by] = cellXY(5, 0);
    c.fillGradRect(bx, by, 128, 128, '#cf8b61', '#a86742', 1);

    for (const col of [6, 7]) {
      const [ex, ey] = cellXY(col, 0);
      c.fillGradRect(ex, ey, 128, 128, '#f5c7a3', '#d99568', 1);
      c.roundRect(ex + 34, ey + 30, 60, 68, 16, '#dfa074', '#bd7b52');
    }
  }

  // --- ROW 1: TORSO (Jaqueta vermelha aberta + camiseta escura + alças oliva da mochila + cinto com bolsos!) ---
  {
    const [ox, oy] = cellXY(0, 1);
    if (isNpc) {
      c.fillGradRect(ox, oy, 128, 128, '#395d8c', '#233c5e', 1.5);
      c.roundRect(ox + 46, oy - 4, 36, 22, 6, '#1a2330', '#10161f', '#0f131a', 1.2);
      c.roundRect(ox + 14, oy + 18, 100, 78, 9, '#263345', '#171f2b', '#0f131a', 1.6);
      for (const px of [19, 49, 79]) {
        c.roundRect(ox + px, oy + 52, 27, 34, 5, '#2c3a4f', '#1a2230', '#0f131a', 1.4);
        c.roundRect(ox + px + 2, oy + 53, 23, 12, 3.5, '#3b4d66', '#2a374a', '#10151c', 1);
      }
      c.roundRect(ox + 83, oy + 26, 16, 18, 5, '#f2f8ff', '#9cb0c4', '#16202b', 1.2);
      c.roundRect(ox, oy + 98, 128, 24, 2, '#1b2029', '#10141a', '#0a0c10', 1.2);
      c.roundRect(ox + 51, oy + 100, 26, 19, 4, '#dce6f0', '#7e8f9e', '#10141a', 1.4);
    } else {
      // Regata preta comum por baixo (base comum do personagem)
      c.fillGradRect(ox, oy, 128, 128, '#2b2e36', '#181a1f', 1.2);
      c.circle(ox + 64, oy + 6, 30, '#f0be99', '#d49063');
      c.roundRect(ox + 4, oy - 2, 16, 18, 4, '#f0be99', '#d49063');
      c.roundRect(ox + 108, oy - 2, 16, 18, 4, '#f0be99', '#d49063');
    }
  }

  // (1,1) Torso Back & (2,1)-(3,1) Torso Sides (100% camisa preta simples na base do player!)
  {
    const [bx, by] = cellXY(1, 1);
    c.fillGradRect(bx, by, 128, 128, isNpc ? '#2e4c73' : '#2b2e36', isNpc ? '#1d324d' : '#181a1f', 1.2);
    if (isNpc) {
      c.roundRect(bx, by + 98, 128, 24, 2, '#1b2029', '#10141a', '#14100c', 1.4);
    }

    for (const col of [2, 3]) {
      const [sx, sy] = cellXY(col, 1);
      c.fillGradRect(sx, sy, 128, 128, isNpc ? '#294366' : '#2b2e36', isNpc ? '#1c2f47' : '#181a1f', 1.2);
      if (isNpc) {
        c.fillGradRect(sx, sy + 98, 128, 24, '#1b2029', '#10141a', 0);
      }
    }
  }

  // (4,1) Torso Top & (5,1) Torso Bottom
  {
    const [tx, ty] = cellXY(4, 1);
    c.fillGradRect(tx, ty, 128, 128, isNpc ? '#375985' : '#2b2e36', isNpc ? '#274061' : '#1a1c21', 1);
    if (isNpc) {
      c.roundRect(tx + 12, ty + 44, 24, 28, 4, '#f0bf48', '#b88623', '#332408', 1.2);
      c.roundRect(tx + 92, ty + 44, 24, 28, 4, '#f0bf48', '#b88623', '#332408', 1.2);
    }
    c.circle(tx + 64, ty + 64, 26, '#cfa07a', '#a87854');

    const [bx, by] = cellXY(5, 1);
    c.fillGradRect(bx, by, 128, 128, '#262930', '#16181c', 0);
  }

  // --- ROW 2 & ROW 3: BRAÇOS (Base do player com regata: braço 100% pele natural) ---
  for (const row of [2, 3]) {
    for (let col = 0; col < 4; col++) {
      const [ox, oy] = cellXY(col, row);
      if (isNpc) {
        c.fillGradRect(ox, oy, 128, 52, '#375985', '#243c5c', 1.2);
        c.roundRect(ox + 16, oy + 8, 96, 11, 4, '#f0bf48', '#b88623', '#332408', 1.2);
        c.fillGradRect(ox, oy + 52, 128, 76, '#f6c8a5', '#d99568', 1.2);
        c.roundRect(ox, oy + 88, 128, 14, 2, '#222b38', '#141921');
      } else {
        c.fillGradRect(ox, oy, 128, 128, '#f5c5a0', '#d18e62', 1.2);
      }
    }
    const [tx, ty] = cellXY(4, row);
    c.fillGradRect(tx, ty, 128, 128, isNpc ? '#3e6494' : '#f5c5a0', isNpc ? '#284263' : '#d18e62', 1);
    const [fx, fy] = cellXY(5, row);
    c.fillGradRect(fx, fy, 128, 128, '#eab083', '#c47e54', 1);
  }

  // --- ROW 4: PERNAS (Calça cargo cinza-chumbo com bolsos laterais e joelheiras marrons!) ---
  for (let col = 0; col < 4; col++) {
    const [ox, oy] = cellXY(col, 4);
    c.fillGradRect(ox, oy, 128, 128, isNpc ? '#2a374d' : '#4a4f57', isNpc ? '#18202e' : '#32363d', 1.4);
    if (col === 0) {
      if (!isNpc) {
        // Joelheira marrom-escura + barra dobrada da calça
        c.roundRect(ox + 16, oy + 58, 96, 44, 9, '#5e4736', '#3d2d21', '#1c140e', 1.6);
        c.roundRect(ox, oy + 106, 128, 20, 3, '#575d66', '#3b3f47', '#1c1f24', 1.2);
      } else {
        c.roundRect(ox + 16, oy + 54, 96, 36, 7, '#222d40', '#161e2b', '#0f141d', 1.2);
      }
    } else if (col === 2 || col === 3) {
      // Bolso cargo lateral com aba e botão!
      c.roundRect(ox + 18, oy + 22, 92, 58, 8, isNpc ? '#222d40' : '#585e68', isNpc ? '#161e2b' : '#3c4047', '#1a1d21', 1.5);
      c.roundRect(ox + 18, oy + 22, 92, 20, 6, isNpc ? '#2c3a52' : '#686f7a', isNpc ? '#1d2738' : '#494e57', '#1a1d21', 1.2);
    }
  }
  {
    const [tx, ty] = cellXY(4, 4);
    c.fillGradRect(tx, ty, 128, 128, '#32363d', '#22252a', 0);
    const [bx, by] = cellXY(5, 4);
    c.fillGradRect(bx, by, 128, 128, '#171a1f', '#0d0f12', 0);
  }

  // --- ROW 5: BOTAS MARRONS DE CANO MÉDIO COM TIRAS E SOLA TRATORADA ---
  const bTop = isNpc ? '#2b333d' : '#574134';
  const bBot = isNpc ? '#191e24' : '#3b2b22';
  const bSole = isNpc ? '#0f1217' : '#241913';
  {
    const [ox, oy] = cellXY(0, 5);
    c.fillGradRect(ox, oy, 128, 104, bTop, bBot, 1.2);
    c.roundRect(ox + 14, oy + 66, 100, 32, 10, isNpc ? '#3c4754' : '#694f40', bBot, '#17100c', 1.4);
    for (const ly of [18, 36, 52]) {
      c.roundRect(ox + 28, oy + ly, 72, 10, 3, isNpc ? '#3f4957' : '#735645', isNpc ? '#252c36' : '#473429', '#17100c', 1);
    }
    c.fillGradRect(ox, oy + 102, 128, 26, bSole, '#0e0a08', 0);
  }
  for (const col of [1, 2, 3]) {
    const [ox, oy] = cellXY(col, 5);
    c.fillGradRect(ox, oy, 128, 104, bTop, bBot, 1.2);
    c.roundRect(ox + 14, oy + 24, 100, 62, 12, isNpc ? '#36404d' : '#664c3d', bBot);
    c.fillGradRect(ox, oy + 102, 128, 26, bSole, '#0e0a08', 0);
  }
  {
    const [tx, ty] = cellXY(4, 5);
    c.fillGradRect(tx, ty, 128, 128, bTop, bBot, 1);
    const [sx, sy] = cellXY(5, 5);
    c.fillGradRect(sx, sy, 128, 128, bSole, '#090a0d', 1);
  }

  // --- ROW 6: MOCHILA CÁQUI-OLIVA COM TIRAS DUPLAS (Jogador) / BONÉ (NPC) ---
  for (let col = 0; col < 6; col++) {
    const [ox, oy] = cellXY(col, 6);
    if (isNpc) {
      c.fillGradRect(ox, oy, 128, 128, '#36557d', '#203552', 1.2);
      if (col === 4) c.radialGlow(ox + 64, oy + 64, 48, '#4c74a8', 0.35);
      if (col < 4) c.fillGradRect(ox, oy + 94, 128, 34, '#1b283b', '#121a26', 0);
    } else {
      c.fillGradRect(ox, oy, 128, 128, '#9c9e64', '#6f7344', 1.5);
      if (col === 1 || col === 0) {
        // Aba superior + bolso inferior + 2 tiras verticais marrons com fivelas prateadas!
        c.roundRect(ox + 10, oy + 10, 108, 48, 10, '#aeb072', '#7d804d', '#262816', 1.6);
        c.roundRect(ox + 14, oy + 64, 100, 52, 10, '#8d8f58', '#62663b', '#262816', 1.6);
        for (const sx of [32, 82]) {
          c.roundRect(ox + sx, oy + 8, 14, 112, 3, '#6e4e35', '#473120', '#1c120b', 1.2);
          c.roundRect(ox + sx - 2, oy + 48, 18, 14, 3, '#e3ecf5', '#8796a6', '#1a1f26', 1.2);
          c.roundRect(ox + sx - 2, oy + 92, 18, 14, 3, '#e3ecf5', '#8796a6', '#1a1f26', 1.2);
        }
      } else if (col === 2 || col === 3) {
        // Bolso lateral da mochila oliva
        c.roundRect(ox + 20, oy + 52, 88, 62, 10, '#8d8f58', '#62663b', '#262816', 1.5);
        c.roundRect(ox + 56, oy + 76, 16, 12, 3, '#e3ecf5', '#8796a6', '#1a1f26', 1);
      }
    }
  }

  // --- ROW 7: ACESSÓRIOS ÚNICOS ---
  {
    const [ox, oy] = cellXY(0, 7);
    c.fillGradRect(ox, oy, 128, 128, hairLight, hairMid, 1.5);
    const [tx, ty] = cellXY(1, 7);
    c.fillGradRect(tx, ty, 128, 128, hairMid, hairDark, 1.5);
    const [vx, vy] = cellXY(2, 7);
    c.fillGradRect(vx, vy, 128, 128, '#27313d', '#11151c', 1);
    const [bx, by] = cellXY(3, 7);
    c.fillGradRect(bx, by, 128, 128, '#eef5fc', '#8fa1b3', 0);
    c.roundRect(bx + 16, by + 16, 96, 96, 20, '#ffffff', '#b3c3d4', '#263240', 4);
    // (4,7) Pochetes 3D do cinto
    const [px, py] = cellXY(4, 7);
    c.fillGradRect(px, py, 128, 128, '#856042', '#573c27', 1.2);
    c.roundRect(px + 14, py + 14, 100, 100, 14, '#966d4b', '#5e412b', '#1f140c', 2);
    c.roundRect(px + 14, py + 14, 100, 40, 12, '#a87c56', '#755237', '#1f140c', 1.6);
    c.roundRect(px + 54, py + 46, 20, 18, 4, '#e3ecf5', '#8796a6', '#1a1f26', 1.3);
    // (5,7) Tecido da Jaqueta Vermelha 3D (Player) ou Colete/Jaqueta Policial 3D (NPC)
    const [jx, jy] = cellXY(5, 7);
    if (isNpc) {
      // Jaqueta de policial azul
      c.fillGradRect(jx, jy, 128, 128, '#2f5280', '#1d3554', 1.5);
      c.roundRect(jx + 14, jy + 14, 100, 100, 12, '#3a6499', '#223e63', '#101d2e', 2);
      c.roundRect(jx + 20, jy + 82, 88, 12, 4, '#f0bf48', '#b88623', '#332408', 1.2);
    } else {
      c.fillGradRect(jx, jy, 128, 128, '#c73a2e', '#8c221b', 1.5);
      c.capsule(jx + 20, jy + 92, jx + 48, jy + 108, 2.2, '#6e1712');
    }
  }

  c.save(filename);
}

generateCharacterAtlas('player_skin.png', false);
generateCharacterAtlas('npc_police.png', true);
