import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 128;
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
  const idat = zlib.deflateSync(raw);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  fs.writeFileSync(filePath, Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]));
}

function hex(h) {
  const c = h.replace('#', '');
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}

function createCanvas() {
  const buf = Buffer.alloc(SIZE * SIZE * 4);
  const setPx = (x, y, rgb, a = 255) => {
    const px = Math.round(x);
    const py = Math.round(y);
    if (px < 0 || py < 0 || px >= SIZE || py >= SIZE) return;
    const i = (py * SIZE + px) * 4;
    buf[i] = rgb[0];
    buf[i + 1] = rgb[1];
    buf[i + 2] = rgb[2];
    buf[i + 3] = a;
  };
  const fillRect = (x, y, w, h, color) => {
    const rgb = hex(color);
    for (let py = Math.floor(y); py < Math.ceil(y + h); py++) {
      for (let px = Math.floor(x); px < Math.ceil(x + w); px++) setPx(px, py, rgb);
    }
  };
  const fillCircle = (cx, cy, r, color) => {
    const rgb = hex(color);
    for (let py = Math.floor(cy - r); py <= Math.ceil(cy + r); py++) {
      for (let px = Math.floor(cx - r); px <= Math.ceil(cx + r); px++) {
        if ((px - cx) ** 2 + (py - cy) ** 2 <= r * r) setPx(px, py, rgb);
      }
    }
  };
  const line = (x0, y0, x1, y1, r, color) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) * 2;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      fillCircle(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, r, color);
    }
  };
  return { buf, fillRect, fillCircle, line };
}

for (const expr of ['normal', 'happy', 'angry', 'surprised', 'wink']) {
  const c = createCanvas();
  // Base de pele para UV da face frontal
  c.fillRect(0, 0, SIZE, SIZE, '#f0b890');
  c.fillRect(0, 0, SIZE, 26, '#3d251b'); // franja superior

  const drawEye = (cx, cy, isLeft) => {
    if (expr === 'wink' && isLeft) {
      c.line(cx - 10, cy + 4, cx + 10, cy + 4, 2.8, '#141016');
      return;
    }
    const h = expr === 'surprised' ? 28 : expr === 'happy' ? 20 : 25;
    c.fillRect(cx - 13, cy - h / 2 - 2, 26, h + 4, '#141016');
    c.fillRect(cx - 11, cy - h / 2, 22, h, '#ffffff');
    c.fillCircle(cx, cy + 1, expr === 'surprised' ? 6.5 : 8, '#11131a');
    c.fillCircle(cx - 3, cy - 3, 2.4, '#ffffff');

    const tilt = expr === 'angry' ? (isLeft ? 5 : -5) : expr === 'surprised' ? -4 : 0;
    c.line(cx - 12, cy - 18 - tilt, cx + 12, cy - 18 + tilt, 3.0, '#1a110e');
  };

  drawEye(38, 66, true);
  drawEye(90, 66, false);

  if (expr === 'happy' || expr === 'wink') {
    c.line(54, 96, 64, 102, 2.2, '#9c5636');
    c.line(64, 102, 74, 96, 2.2, '#9c5636');
  } else if (expr === 'surprised') {
    c.fillCircle(64, 99, 5, '#9c5636');
  } else {
    c.line(55, 98, 73, 98, 2.0, '#9c5636');
  }

  writePng(path.join(OUT_DIR, `expr_${expr}.png`), c.buf, SIZE, SIZE);
  console.log(`Generated expr_${expr}.png`);
}
