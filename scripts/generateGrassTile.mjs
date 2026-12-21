import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 256;
const OUT = path.resolve(process.cwd(), 'public', 'textures', 'block_grass.png');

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

const buf = Buffer.alloc(SIZE * SIZE * 4);
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const i = (y * SIZE + x) * 4;
    const isBorder = x < 6 || y < 6 || x >= SIZE - 6 || y >= SIZE - 6;
    const isInnerHighlight = !isBorder && (x < 12 || y < 12);
    if (isBorder) {
      // Contorno escuro cartoon nítido em volta de cada bloco
      buf[i] = 22;
      buf[i + 1] = 36;
      buf[i + 2] = 24;
      buf[i + 3] = 255;
      continue;
    }
    const n = Math.sin(x * 0.19 + y * 0.13) * Math.cos(x * 0.11 - y * 0.23);
    const tuft = Math.sin(x * 0.45) * Math.sin(y * 0.45);
    let r = 68 + n * 16 + (tuft > 0.65 ? 18 : 0);
    let g = 178 + n * 24 + (tuft > 0.65 ? 24 : 0);
    let b = 74 + n * 12;
    if (isInnerHighlight) {
      r += 22;
      g += 26;
      b += 14;
    }
    buf[i] = Math.max(0, Math.min(255, Math.round(r)));
    buf[i + 1] = Math.max(0, Math.min(255, Math.round(g)));
    buf[i + 2] = Math.max(0, Math.min(255, Math.round(b)));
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
fs.writeFileSync(OUT, Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log('Generated vibrant outlined block_grass.png');
