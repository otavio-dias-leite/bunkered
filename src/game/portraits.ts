import {
  getSkinOption,
  getHatOption,
  getJacketOption,
  type CharacterAppearance,
} from '../entities/characterCatalog';
import type { CellKind } from './bunkerGrid';

const portraitCache = new Map<string, string>();
const roomThumbCache = new Map<string, string>();

function portraitCacheKey(a: CharacterAppearance, size: number): string {
  return [
    a.skinId,
    a.hatId,
    a.hairId,
    a.hairColor,
    a.jacketId,
    a.expression,
    a.eyeColor,
    size,
  ].join('|');
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/**
 * Generates a live front-facing chibi portrait matching the character's exact
 * appearance (skin, eyes, expression, hair, hat, jacket) — replacing all NPC emojis.
 */
export function getNpcPortraitDataUrl(appearance: CharacterAppearance, size = 96): string {
  if (typeof document === 'undefined') return '';
  const key = portraitCacheKey(appearance, size);
  const cached = portraitCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const s = size / 96;
  ctx.save();
  ctx.scale(s, s);

  const skin = getSkinOption(appearance.skinId);
  const hat = getHatOption(appearance.hatId);
  const jacket = getJacketOption(appearance.jacketId);
  const hairCol = appearance.hairColor || '#593625';
  const eyeCol = appearance.eyeColor || '#11131a';

  // Studio dark-blue vignette backdrop
  const bg = ctx.createRadialGradient(48, 42, 8, 48, 48, 56);
  bg.addColorStop(0, '#1e324a');
  bg.addColorStop(1, '#0b111b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 96, 96);

  // Subtle top accent ring
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 92, 92);

  // Back hair layer (behind head & shoulders)
  ctx.fillStyle = hairCol;
  if (appearance.hairId === 'longo') {
    roundRectPath(ctx, 18, 30, 60, 56, 18);
    ctx.fill();
  } else if (appearance.hairId === 'afro') {
    ctx.beginPath();
    ctx.arc(48, 42, 34, 0, Math.PI * 2);
    ctx.fill();
  } else if (appearance.hairId === 'bob') {
    roundRectPath(ctx, 20, 28, 56, 44, 16);
    ctx.fill();
  } else if (appearance.hairId === 'maria_chiquinha') {
    ctx.beginPath();
    ctx.arc(16, 46, 11, 0, Math.PI * 2);
    ctx.arc(80, 46, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (appearance.hairId === 'trancas') {
    roundRectPath(ctx, 18, 40, 10, 44, 5);
    ctx.fill();
    roundRectPath(ctx, 68, 40, 10, 44, 5);
    ctx.fill();
  } else if (appearance.hairId === 'coque') {
    ctx.beginPath();
    ctx.arc(48, 17, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shoulders & jacket collar
  ctx.fillStyle = jacket.primaryColor;
  roundRectPath(ctx, 22, 74, 52, 26, 12);
  ctx.fill();
  ctx.strokeStyle = '#0f141c';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Jacket center lapel / trim
  ctx.fillStyle = jacket.trimColor;
  ctx.fillRect(44, 75, 8, 21);
  ctx.fillStyle = jacket.secondaryColor;
  ctx.beginPath();
  ctx.moveTo(35, 74);
  ctx.lineTo(48, 86);
  ctx.lineTo(61, 74);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = skin.faceTint;
  ctx.fillRect(42, 68, 12, 10);

  // Ears
  ctx.fillStyle = skin.faceTint;
  ctx.strokeStyle = '#14171f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(22, 50, 5.5, 0, Math.PI * 2);
  ctx.arc(74, 50, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Main chibi head
  roundRectPath(ctx, 23, 24, 50, 48, 14);
  ctx.fillStyle = skin.faceTint;
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#14171f';
  ctx.stroke();

  // Special synth/cyborg face line
  if (appearance.skinId === 'ciborgue' || appearance.skinId === 'neon_synth') {
    ctx.strokeStyle = appearance.skinId === 'neon_synth' ? '#38bdf8' : '#64748b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(25, 62);
    ctx.lineTo(36, 62);
    ctx.lineTo(40, 68);
    ctx.moveTo(71, 62);
    ctx.lineTo(60, 62);
    ctx.lineTo(56, 68);
    ctx.stroke();
  }

  // Blush cheeks
  ctx.fillStyle = 'rgba(239, 108, 108, 0.24)';
  ctx.beginPath();
  ctx.ellipse(32, 57, 4.5, 2.5, 0, 0, Math.PI * 2);
  ctx.ellipse(64, 57, 4.5, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes according to expression
  const expr = appearance.expression;
  const drawOpenEye = (cx: number, cy: number, wide = false) => {
    const rw = wide ? 11 : 10;
    const rh = wide ? 13 : 11.5;
    roundRectPath(ctx, cx - rw / 2, cy - rh / 2, rw, rh, 3.5);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#11131a';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = eyeCol;
    ctx.beginPath();
    ctx.arc(cx, cy + 0.6, wide ? 3.2 : 3.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 1.3, cy - 1.4, 1.3, 0, Math.PI * 2);
    ctx.fill();
  };

  if (expr === 'happy') {
    ctx.strokeStyle = '#14171f';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(36, 51, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(60, 51, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else if (expr === 'wink') {
    drawOpenEye(36, 49);
    ctx.strokeStyle = '#14171f';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(60, 50, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else if (expr === 'surprised') {
    drawOpenEye(36, 49, true);
    drawOpenEye(60, 49, true);
  } else {
    drawOpenEye(36, 49);
    drawOpenEye(60, 49);
  }

  // Eyebrows
  ctx.strokeStyle = '#14171f';
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';
  if (expr === 'angry') {
    ctx.beginPath();
    ctx.moveTo(30, 39);
    ctx.lineTo(42, 43);
    ctx.moveTo(66, 39);
    ctx.lineTo(54, 43);
    ctx.stroke();
  } else if (expr === 'surprised') {
    ctx.beginPath();
    ctx.moveTo(31, 38);
    ctx.lineTo(41, 38);
    ctx.moveTo(55, 38);
    ctx.lineTo(65, 38);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(31, 40);
    ctx.lineTo(41, 40);
    ctx.moveTo(55, 40);
    ctx.lineTo(65, 40);
    ctx.stroke();
  }

  // Mouth
  ctx.strokeStyle = '#7c3f28';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  if (expr === 'happy' || expr === 'wink') {
    ctx.beginPath();
    ctx.arc(48, 59, 5.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (expr === 'surprised') {
    ctx.fillStyle = '#7c3f28';
    ctx.beginPath();
    ctx.ellipse(48, 63, 3.2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'angry') {
    ctx.beginPath();
    ctx.moveTo(43, 64);
    ctx.quadraticCurveTo(48, 60, 53, 64);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(43, 62);
    ctx.quadraticCurveTo(48, 65, 53, 62);
    ctx.stroke();
  }

  // Front hair bangs
  if (appearance.hairId !== 'careca') {
    ctx.fillStyle = hairCol;
    ctx.strokeStyle = '#11131a';
    ctx.lineWidth = 1.8;
    if (appearance.hairId === 'moicano') {
      roundRectPath(ctx, 41, 12, 14, 24, 5);
      ctx.fill();
      ctx.stroke();
    } else if (appearance.hairId === 'espetado') {
      ctx.beginPath();
      ctx.moveTo(22, 34);
      ctx.lineTo(29, 17);
      ctx.lineTo(39, 27);
      ctx.lineTo(48, 13);
      ctx.lineTo(57, 27);
      ctx.lineTo(67, 17);
      ctx.lineTo(74, 34);
      ctx.quadraticCurveTo(48, 28, 22, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (appearance.hairId === 'franja_emo') {
      ctx.beginPath();
      ctx.moveTo(22, 36);
      ctx.quadraticCurveTo(25, 19, 48, 20);
      ctx.quadraticCurveTo(72, 20, 74, 34);
      ctx.lineTo(66, 46);
      ctx.lineTo(52, 32);
      ctx.lineTo(22, 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(21, 36);
      ctx.quadraticCurveTo(24, 18, 48, 19);
      ctx.quadraticCurveTo(72, 18, 75, 36);
      ctx.quadraticCurveTo(48, 28, 21, 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  // Hat layer
  if (appearance.hatId !== 'none') {
    ctx.strokeStyle = '#11131a';
    ctx.lineWidth = 2;
    if (appearance.hatId === 'visor_cyber') {
      roundRectPath(ctx, 24, 41, 48, 14, 5);
      ctx.fillStyle = hat.accentColor;
      ctx.globalAlpha = 0.78;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = hat.primaryColor;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    } else if (appearance.hatId === 'coroa') {
      ctx.fillStyle = hat.primaryColor;
      ctx.beginPath();
      ctx.moveTo(29, 27);
      ctx.lineTo(31, 12);
      ctx.lineTo(40, 20);
      ctx.lineTo(48, 10);
      ctx.lineTo(56, 20);
      ctx.lineTo(65, 12);
      ctx.lineTo(67, 27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hat.accentColor;
      ctx.beginPath();
      ctx.arc(48, 21, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (appearance.hatId === 'cartola') {
      ctx.fillStyle = hat.primaryColor;
      roundRectPath(ctx, 18, 24, 60, 6, 3);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, 29, 6, 38, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hat.accentColor;
      ctx.fillRect(30, 20, 36, 4);
    } else if (appearance.hatId === 'chef') {
      ctx.fillStyle = hat.primaryColor;
      ctx.beginPath();
      ctx.arc(36, 15, 9, 0, Math.PI * 2);
      ctx.arc(48, 12, 10, 0, Math.PI * 2);
      ctx.arc(60, 15, 9, 0, Math.PI * 2);
      ctx.fill();
      roundRectPath(ctx, 27, 18, 42, 10, 3);
      ctx.fill();
      ctx.stroke();
    } else if (appearance.hatId === 'cowboy' || appearance.hatId === 'palha') {
      ctx.fillStyle = hat.primaryColor;
      roundRectPath(ctx, 13, 24, 70, 7, 3.5);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, 27, 12, 42, 14, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hat.accentColor;
      ctx.fillRect(28, 21, 40, 3);
    } else if (appearance.hatId === 'gorro') {
      ctx.fillStyle = hat.primaryColor;
      ctx.beginPath();
      ctx.arc(48, 27, 24, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hat.accentColor;
      ctx.beginPath();
      ctx.arc(48, 6, 5, 0, Math.PI * 2);
      ctx.fill();
      roundRectPath(ctx, 23, 24, 50, 6, 3);
      ctx.fillStyle = hat.secondaryColor;
      ctx.fill();
      ctx.stroke();
    } else {
      // bone_tatico, capacete_bunker, boina
      ctx.fillStyle = hat.primaryColor;
      ctx.beginPath();
      ctx.arc(48, 28, 25, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (appearance.hatId === 'bone_tatico') {
        ctx.fillStyle = hat.secondaryColor;
        roundRectPath(ctx, 21, 25, 54, 6, 3);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = hat.accentColor;
      ctx.fillRect(43, 18, 10, 5);
    }
  }

  ctx.restore();
  const url = canvas.toDataURL('image/png');
  portraitCache.set(key, url);
  return url;
}

const ROOM_COLORS: Record<CellKind, { bg: string; accent: string }> = {
  vazio: { bg: '#1e293b', accent: '#64748b' },
  elevador: { bg: '#0f2942', accent: '#38bdf8' },
  escada: { bg: '#2c2214', accent: '#f59e0b' },
  dormitorio: { bg: '#172554', accent: '#60a5fa' },
  cozinha: { bg: '#451a03', accent: '#fbbf24' },
  enfermaria: { bg: '#450a0a', accent: '#f87171' },
  horta: { bg: '#052e16', accent: '#4ade80' },
  seguranca: { bg: '#1e1b4b', accent: '#818cf8' },
  tesouraria: { bg: '#422006', accent: '#facc15' },
  gerador: { bg: '#083344', accent: '#22d3ee' },
  laboratorio: { bg: '#042f2e', accent: '#2dd4bf' },
};

/**
 * Generates a crisp architectural pixel-art room thumbnail (zero emojis).
 */
export function getRoomThumbDataUrl(kind: CellKind): string {
  if (typeof document === 'undefined') return '';
  const cached = roomThumbCache.get(kind);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const palette = ROOM_COLORS[kind] ?? ROOM_COLORS.vazio;
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, 64, 64);

  // Subtle room walls frame
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 56, 56);

  // Floor perspective lines
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(8, 42, 48, 14);

  ctx.fillStyle = palette.accent;
  ctx.strokeStyle = palette.accent;

  if (kind === 'vazio') {
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(14, 14, 36, 36);
    ctx.setLineDash([]);
  } else if (kind === 'elevador') {
    // Vertical rails + cabin + arrows
    ctx.fillStyle = '#334155';
    ctx.fillRect(14, 8, 4, 48);
    ctx.fillRect(46, 8, 4, 48);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(20, 20, 24, 24);
    ctx.fillStyle = '#0c192a';
    ctx.fillRect(24, 24, 16, 16);
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.moveTo(32, 11);
    ctx.lineTo(26, 17);
    ctx.lineTo(38, 17);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(32, 53);
    ctx.lineTo(26, 47);
    ctx.lineTo(38, 47);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'escada') {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#d97706';
      ctx.fillRect(10 + i * 9, 44 - i * 7, 10, 6 + i * 7);
    }
  } else if (kind === 'dormitorio') {
    // Bunk bed
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(14, 16, 4, 36);
    ctx.fillRect(46, 16, 4, 36);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(18, 22, 28, 7);
    ctx.fillRect(18, 38, 28, 7);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(19, 19, 9, 4);
    ctx.fillRect(19, 35, 9, 4);
  } else if (kind === 'cozinha') {
    // Stove + pan
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(14, 24, 36, 26);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(18, 30, 28, 16);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(18, 18, 12, 6);
    ctx.fillRect(34, 20, 10, 4);
  } else if (kind === 'enfermaria') {
    // Medical cross
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(26, 14, 12, 36);
    ctx.fillRect(14, 26, 36, 12);
  } else if (kind === 'horta') {
    // Planter + sprouts
    ctx.fillStyle = '#78350f';
    ctx.fillRect(12, 38, 40, 14);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(18, 22, 8, 16);
    ctx.fillRect(28, 18, 8, 20);
    ctx.fillRect(38, 24, 8, 14);
  } else if (kind === 'seguranca') {
    // Shield + radar ring
    ctx.beginPath();
    ctx.arc(32, 32, 17, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(32, 32);
    ctx.lineTo(44, 22);
    ctx.stroke();
    ctx.fillStyle = '#a5b4fc';
    ctx.beginPath();
    ctx.arc(32, 32, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'tesouraria') {
    // Vault door
    ctx.fillStyle = '#eab308';
    ctx.fillRect(14, 14, 36, 36);
    ctx.fillStyle = '#422006';
    ctx.fillRect(19, 19, 26, 26);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(32, 32, 8, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === 'gerador') {
    // Power bolt
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(36, 12);
    ctx.lineTo(20, 34);
    ctx.lineTo(31, 34);
    ctx.lineTo(26, 52);
    ctx.lineTo(44, 28);
    ctx.lineTo(33, 28);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'laboratorio') {
    // Flask
    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.moveTo(26, 14);
    ctx.lineTo(38, 14);
    ctx.lineTo(36, 28);
    ctx.lineTo(48, 48);
    ctx.lineTo(16, 48);
    ctx.lineTo(28, 28);
    ctx.closePath();
    ctx.fill();
  }

  const url = canvas.toDataURL('image/png');
  roomThumbCache.set(kind, url);
  return url;
}

export type StatIconKind =
  | 'coins'
  | 'food'
  | 'energy'
  | 'morale'
  | 'day'
  | 'build'
  | 'style'
  | 'exit'
  | 'back'
  | 'random'
  | 'trash'
  | 'up'
  | 'down'
  | 'check'
  | 'alert';

export function getStatIconSvg(kind: StatIconKind): string {
  const base = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  switch (kind) {
    case 'coins':
      return `<svg ${base}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h6M9 14h6"/></svg>`;
    case 'food':
      return `<svg ${base}><path d="M7 3v18M4 3v6a3 3 0 0 0 6 0V3M17 3v18M17 3c2.5 2 3 5 3 8h-3"/></svg>`;
    case 'energy':
      return `<svg ${base}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
    case 'morale':
      return `<svg ${base}><path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9Z"/></svg>`;
    case 'day':
      return `<svg ${base}><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>`;
    case 'build':
      return `<svg ${base}><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>`;
    case 'style':
      return `<svg ${base}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`;
    case 'exit':
      return `<svg ${base}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`;
    case 'back':
      return `<svg ${base}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    case 'random':
      return `<svg ${base}><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>`;
    case 'trash':
      return `<svg ${base}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/></svg>`;
    case 'up':
      return `<svg ${base}><polyline points="18 15 12 9 6 15"/></svg>`;
    case 'down':
      return `<svg ${base}><polyline points="6 9 12 15 18 9"/></svg>`;
    case 'check':
      return `<svg ${base}><polyline points="20 6 9 17 4 12"/></svg>`;
    case 'alert':
      return `<svg ${base}><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  }
}
