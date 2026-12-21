import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 512;
const OUT_BLOCK = path.resolve(process.cwd(), 'public', 'textures', 'block_grass.png');
const OUT_LEGACY = path.resolve(process.cwd(), 'public', 'textures', 'grass_ground.png');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

const buf = Buffer.alloc(SIZE * SIZE * 4);
const cellSize = 4; // Acabamento crisp 2.5D hand-painted indie

for (let py = 0; py < SIZE; py++) {
  for (let px = 0; px < SIZE; px++) {
    const i = (py * SIZE + px) * 4;
    const isOuterOutline = px < 10 || py < 10 || px >= SIZE - 10 || py >= SIZE - 10;
    const isBevelHighlight = !isOuterOutline && (px < 20 || py < 20);
    const isBevelShadow = !isOuterOutline && (px >= SIZE - 22 || py >= SIZE - 22);

    if (isOuterOutline) {
      // Contorno escuro estilizado BUNKERED ao redor de cada bloco de grama
      const edgeNoise = valueNoise(px * 0.14, py * 0.14);
      buf[i] = Math.round(18 + edgeNoise * 10);
      buf[i + 1] = Math.round(32 + edgeNoise * 14);
      buf[i + 2] = Math.round(20 + edgeNoise * 9);
      buf[i + 3] = 255;
      continue;
    }

    // Coordenadas em células sutis 128x128 para textura orgânica pintada à mão
    const gx = Math.floor(px / cellSize);
    const gy = Math.floor(py / cellSize);

    const macro = valueNoise(gx * 0.08, gy * 0.08);
    const meso = valueNoise(gx * 0.24 + 13.7, gy * 0.24 + 7.1);
    const blade = valueNoise(gx * 0.65, gy * 0.28); // Tufos alongados verticais de grama
    const micro = hash2(gx, gy);

    // Paleta verde vibrante porém coesa com a terra/pedra BUNKERED
    let r = 64 + macro * 26 + (blade > 0.68 ? 22 : 0) - (meso < 0.28 ? 14 : 0);
    let g = 166 + macro * 34 + (blade > 0.68 ? 32 : 0) - (meso < 0.28 ? 24 : 0);
    let b = 62 + macro * 18 + (blade > 0.68 ? 12 : 0) - (meso < 0.28 ? 12 : 0);

    // Pequenas pontas douradas/flores sutis e marcas de solo natural
    if (micro > 0.985 && meso > 0.45) {
      r += 48;
      g += 40;
      b -= 8;
    } else if (meso < 0.16 && macro < 0.42) {
      // Micro-fenda de solo úmido sob a grama
      r = 76 + macro * 18;
      g = 112 + macro * 16;
      b = 52;
    }

    // Pincelada diagonal sutil dentro da célula
    const subShadow = ((px % cellSize) + (py % cellSize)) === 0 ? -5 : 0;
    r += subShadow;
    g += subShadow;
    b += subShadow;

    if (isBevelHighlight) {
      r += 24;
      g += 28;
      b += 16;
    } else if (isBevelShadow) {
      r -= 20;
      g -= 26;
      b -= 14;
    }

    buf[i] = Math.round(clamp(r, 0, 255));
    buf[i + 1] = Math.round(clamp(g, 0, 255));
    buf[i + 2] = Math.round(clamp(b, 0, 255));
    buf[i + 3] = 255;
  }
}

const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
for (let y = 0; y < SIZE; y++) {
  raw[y * (SIZE * 4 + 1)] = 0;
  buf.copy(raw, y * (SIZE * 4 + 1) + 1, y * SIZE * 4, (y + 1) * SIZE * 4);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8;
ihdr[9] = 6;
const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const pngData = Buffer.concat([
  sig,
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw, { level: 6 })),
  chunk('IEND', Buffer.alloc(0)),
]);

fs.writeFileSync(OUT_BLOCK, pngData);
fs.writeFileSync(OUT_LEGACY, pngData);
console.log('Generated high-res 512x512 block_grass.png and unified grass_ground.png');
