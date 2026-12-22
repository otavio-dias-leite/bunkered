import * as THREE from 'three';
import type { BunkerBiome } from './bunkeredData';

export type TerrainTheme = BunkerBiome | 'wasteland';

export interface BiomeVisualSpec {
  fogColor: string;
  fogNear: number;
  fogFar: number;
  skyZenith: string;
  skyMid: string;
  skyHorizon: string;
  skyGround: string;
  sunColor: string;
  hemiSky: string;
  hemiGround: string;
}

export const BIOME_VISUALS: Record<TerrainTheme, BiomeVisualSpec> = {
  desert: {
    fogColor: '#e9c896',
    fogNear: 15,
    fogFar: 35,
    skyZenith: '#3c7ec4',
    skyMid: '#8ec0e8',
    skyHorizon: '#f2d3a4',
    skyGround: '#d4a668',
    sunColor: '#ffe9b8',
    hemiSky: '#ffecc7',
    hemiGround: '#b58446',
  },
  beach: {
    fogColor: '#cdebf5',
    fogNear: 15,
    fogFar: 36,
    skyZenith: '#1877d2',
    skyMid: '#5ec3f7',
    skyHorizon: '#d4f2fb',
    skyGround: '#5cb8cf',
    sunColor: '#fff5d6',
    hemiSky: '#d8f4ff',
    hemiGround: '#c9b382',
  },
  ship: {
    fogColor: '#1b2638',
    fogNear: 14,
    fogFar: 33,
    skyZenith: '#050811',
    skyMid: '#0e1729',
    skyHorizon: '#1d2b40',
    skyGround: '#131a26',
    sunColor: '#9ed8ff',
    hemiSky: '#7ab8f5',
    hemiGround: '#243145',
  },
  grass: {
    fogColor: '#cde6da',
    fogNear: 15,
    fogFar: 36,
    skyZenith: '#1e63c9',
    skyMid: '#63b4fa',
    skyHorizon: '#d4eee3',
    skyGround: '#5b8a4b',
    sunColor: '#fff3d4',
    hemiSky: '#c7e7ff',
    hemiGround: '#4a6e39',
  },
  snow: {
    fogColor: '#d7e6f5',
    fogNear: 14,
    fogFar: 34,
    skyZenith: '#4270a8',
    skyMid: '#8cb4dc',
    skyHorizon: '#ddeaf7',
    skyGround: '#b5cadc',
    sunColor: '#f0f7ff',
    hemiSky: '#e4f0ff',
    hemiGround: '#8ea4bd',
  },
  wasteland: {
    fogColor: '#3a2d28',
    fogNear: 14,
    fogFar: 42,
    skyZenith: '#1a1110',
    skyMid: '#3d251e',
    skyHorizon: '#593b2f',
    skyGround: '#241c1a',
    sunColor: '#ff9d66',
    hemiSky: '#8c6252',
    hemiGround: '#2b2422',
  },
};

const groundTextureCache = new Map<TerrainTheme, THREE.CanvasTexture>();
const thumbCache = new Map<BunkerBiome, string>();

function pseudoRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawGroundCanvas(theme: TerrainTheme, size = 512): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = pseudoRand(theme.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7));

  if (theme === 'desert') {
    ctx.fillStyle = '#dcb572';
    ctx.fillRect(0, 0, size, size);
    // Wind-carved sand dune ripples (tileable)
    for (let y = 0; y < size; y += 8) {
      ctx.strokeStyle = y % 16 === 0 ? 'rgba(250, 224, 166, 0.42)' : 'rgba(179, 131, 66, 0.28)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const wave = Math.sin((x / size) * Math.PI * 4 + y * 0.08) * 5;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
    // Fine desert pebbles and sand grains
    for (let i = 0; i < 650; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const r = 1 + rand() * 3.2;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(143, 98, 45, 0.35)' : 'rgba(255, 240, 200, 0.35)';
      ctx.fillRect(px, py, r, r);
    }
  } else if (theme === 'beach') {
    ctx.fillStyle = '#e2bf78';
    ctx.fillRect(0, 0, size, size);
    // Warm sunlit golden coastal sand with subtle tide bands
    for (let y = 0; y < size; y += 12) {
      ctx.fillStyle = y % 24 === 0 ? 'rgba(248, 224, 168, 0.42)' : 'rgba(196, 152, 82, 0.30)';
      ctx.fillRect(0, y, size, 6);
    }
    // Delicate coastal shells & wet sand grains
    for (let i = 0; i < 480; i++) {
      const px = rand() * size;
      const py = rand() * size;
      ctx.fillStyle = rand() > 0.88 ? 'rgba(56, 178, 206, 0.42)' : rand() > 0.42 ? 'rgba(255, 244, 210, 0.55)' : 'rgba(166, 124, 62, 0.38)';
      ctx.beginPath();
      ctx.arc(px, py, 1.2 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Sunlit sand wave lines
    for (let i = 0; i < 14; i++) {
      const py = rand() * size;
      ctx.strokeStyle = 'rgba(255, 240, 198, 0.34)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.bezierCurveTo(size * 0.33, py + 10, size * 0.66, py - 10, size, py);
      ctx.stroke();
    }
  } else if (theme === 'ship') {
    // Sci-fi spaceship metal hull plating with panel seams, bolts, vents & blue energy strips
    ctx.fillStyle = '#242f40';
    ctx.fillRect(0, 0, size, size);
    const tile = size / 4;
    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        const x = gx * tile;
        const y = gy * tile;
        ctx.fillStyle = (gx + gy) % 2 === 0 ? '#2b384c' : '#253143';
        ctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
        ctx.strokeStyle = '#151c27';
        ctx.lineWidth = 4;
        ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = 'rgba(130, 175, 220, 0.16)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 6, y + 6, tile - 12, tile - 12);

        // Corner rivets
        ctx.fillStyle = '#4c627d';
        for (const [rx, ry] of [[12, 12], [tile - 12, 12], [12, tile - 12], [tile - 12, tile - 12]]) {
          ctx.beginPath();
          ctx.arc(x + rx, y + ry, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle blue deck guide on some tiles
        if ((gx + gy) % 4 === 0) {
          ctx.fillStyle = '#2563eb';
          ctx.fillRect(x + 22, y + tile / 2 - 3, tile - 44, 6);
          ctx.fillStyle = '#60a5fa';
          ctx.fillRect(x + 26, y + tile / 2 - 1, tile - 52, 2);
        }
      }
    }
  } else if (theme === 'snow') {
    ctx.fillStyle = '#dce9f7';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 420; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const r = 4 + rand() * 14;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.55)' : 'rgba(167, 198, 228, 0.35)';
      ctx.beginPath();
      ctx.ellipse(px, py, r * 1.4, r * 0.7, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme === 'wasteland') {
    // Scorched destroyed city asphalt & ash cracks
    ctx.fillStyle = '#2d2827';
    ctx.fillRect(0, 0, size, size);
    // Cracked rubble patches
    for (let i = 0; i < 320; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const r = 2 + rand() * 8;
      ctx.fillStyle = rand() > 0.65 ? 'rgba(82, 66, 57, 0.45)' : 'rgba(24, 20, 19, 0.5)';
      ctx.fillRect(px, py, r, r);
    }
    // Cracks in asphalt
    ctx.strokeStyle = '#141110';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 24; i++) {
      let cx = rand() * size;
      let cy = rand() * size;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 5; s++) {
        cx += (rand() - 0.5) * 44;
        cy += (rand() - 0.5) * 44;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
    // Glowing ember scorch speckles
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = 'rgba(234, 88, 12, 0.32)';
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 1.5 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Grass valley
    ctx.fillStyle = '#5d9144';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const w = 3 + rand() * 7;
      const h = 3 + rand() * 7;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(116, 173, 74, 0.42)' : 'rgba(65, 112, 46, 0.36)';
      ctx.fillRect(px, py, w, h);
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(244, 224, 118, 0.45)' : 'rgba(220, 245, 210, 0.4)';
      ctx.fillRect(rand() * size, rand() * size, 3, 3);
    }
  }

  return canvas;
}

export function getGroundPlaneTexture(theme: TerrainTheme, maxAnisotropy = 8): THREE.CanvasTexture {
  const cached = groundTextureCache.get(theme);
  if (cached) return cached;

  const canvas = drawGroundCanvas(theme, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.anisotropy = Math.max(1, maxAnisotropy);
  tex.needsUpdate = true;
  groundTextureCache.set(theme, tex);
  return tex;
}

/**
 * Generates a crisp landscape + bunker hatch preview image for biome cards (zero emojis).
 */
export function getBiomePreviewDataUrl(biome: BunkerBiome): string {
  const cached = thumbCache.get(biome);
  if (cached) return cached;

  const w = 220;
  const h = 112;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const vis = BIOME_VISUALS[biome];

  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.58);
  skyGrad.addColorStop(0, vis.skyZenith);
  skyGrad.addColorStop(1, vis.skyHorizon);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.58);

  // Biome-specific horizon elements
  if (biome === 'desert') {
    ctx.fillStyle = '#fff0b3';
    ctx.beginPath();
    ctx.arc(w * 0.78, 24, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d4a35d';
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.quadraticCurveTo(55, 42, 115, 58);
    ctx.quadraticCurveTo(170, 44, w, 60);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
  } else if (biome === 'beach') {
    // Ocean horizon strip
    ctx.fillStyle = '#22a6d6';
    ctx.fillRect(0, 52, w, 20);
    ctx.fillStyle = '#e0f7ff';
    ctx.fillRect(0, 69, w, 4);
    ctx.fillStyle = '#edd8a5';
    ctx.fillRect(0, 72, w, h - 72);
    // Palm silhouette
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(28, 42, 5, 36);
    ctx.fillStyle = '#228b44';
    ctx.beginPath();
    ctx.ellipse(22, 42, 14, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(39, 43, 14, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (biome === 'ship') {
    // Stars + metallic deck
    ctx.fillStyle = '#cbd5e1';
    for (let i = 0; i < 24; i++) {
      ctx.fillRect((i * 37) % w, (i * 19) % 52, 2, 2);
    }
    ctx.fillStyle = '#263447';
    ctx.fillRect(0, 58, w, h - 58);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.lineTo(w, 62);
    ctx.stroke();
  } else if (biome === 'snow') {
    ctx.fillStyle = '#c8ddf2';
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(48, 36);
    ctx.lineTo(106, 62);
    ctx.lineTo(164, 34);
    ctx.lineTo(w, 60);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
    ctx.fillStyle = '#eaf3fc';
    ctx.fillRect(0, 64, w, h - 64);
  } else {
    ctx.fillStyle = '#4e8a41';
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.quadraticCurveTo(60, 44, 130, 58);
    ctx.quadraticCurveTo(180, 46, w, 60);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
  }

  // Stylized bunker blast entrance in foreground center
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(w / 2 - 28, 60, 56, 32);
  ctx.fillStyle = '#475569';
  ctx.fillRect(w / 2 - 22, 66, 44, 24);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(w / 2 - 12, 70, 24, 20);
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(w / 2 - 26, 56, 52, 5);

  const url = canvas.toDataURL('image/png');
  thumbCache.set(biome, url);
  return url;
}

export function getBunkerSlotImageDataUrl(biome: BunkerBiome | null): string {
  if (biome) return getBiomePreviewDataUrl(biome);
  const w = 220;
  const h = 112;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.35)';
  ctx.lineWidth = 2;
  for (let x = 20; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 20; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 3;
  ctx.strokeRect(w / 2 - 18, h / 2 - 18, 36, 36);
  ctx.beginPath();
  ctx.moveTo(w / 2 - 8, h / 2);
  ctx.lineTo(w / 2 + 8, h / 2);
  ctx.moveTo(w / 2, h / 2 - 8);
  ctx.lineTo(w / 2, h / 2 + 8);
  ctx.stroke();
  return canvas.toDataURL('image/png');
}
