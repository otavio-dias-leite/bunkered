export type WorldQualityLevel = 'ultra_low' | 'low' | 'medium' | 'high' | 'ultra_high';

export interface GraphicsSettings {
  quality: WorldQualityLevel;
  realisticLighting: boolean;
}

export interface QualityPreset {
  id: WorldQualityLevel;
  pixelRatioCap: number;
  shadows: 'off' | 'hard' | 'soft';
  shadowMapSize: number;
  shadowExtent: number;
  shadowUpdateInterval: number; // 1 = todo frame, >1 = a cada N frames para economia extrema
  renderDistance: number;
  fogNear: number;
  fogFar: number;
  outlinesEnabled: boolean;
  cloudsEnabled: boolean;
  cloudCount: number;
  maxAnisotropy: number;
  maxParticles: number;
  lodAnimDistanceSq: number;
}

export const QUALITY_PRESETS: Record<WorldQualityLevel, QualityPreset> = {
  ultra_low: {
    id: 'ultra_low',
    pixelRatioCap: 0.65,
    shadows: 'off',
    shadowMapSize: 0,
    shadowExtent: 14,
    shadowUpdateInterval: 4,
    renderDistance: 26,
    fogNear: 12,
    fogFar: 25,
    outlinesEnabled: false,
    cloudsEnabled: false,
    cloudCount: 0,
    maxAnisotropy: 1,
    maxParticles: 10,
    lodAnimDistanceSq: 10 * 10,
  },
  low: {
    id: 'low',
    pixelRatioCap: 0.85,
    shadows: 'hard',
    shadowMapSize: 512,
    shadowExtent: 18,
    shadowUpdateInterval: 2,
    renderDistance: 36,
    fogNear: 16,
    fogFar: 35,
    outlinesEnabled: true,
    cloudsEnabled: true,
    cloudCount: 2,
    maxAnisotropy: 2,
    maxParticles: 24,
    lodAnimDistanceSq: 15 * 15,
  },
  medium: {
    id: 'medium',
    pixelRatioCap: 1.0,
    shadows: 'soft',
    shadowMapSize: 1024,
    shadowExtent: 22,
    shadowUpdateInterval: 1,
    renderDistance: 46,
    fogNear: 20,
    fogFar: 44,
    outlinesEnabled: true,
    cloudsEnabled: true,
    cloudCount: 4,
    maxAnisotropy: 4,
    maxParticles: 45,
    lodAnimDistanceSq: 20 * 20,
  },
  high: {
    id: 'high',
    pixelRatioCap: 1.5,
    shadows: 'soft',
    shadowMapSize: 2048,
    shadowExtent: 28,
    shadowUpdateInterval: 1,
    renderDistance: 56,
    fogNear: 24,
    fogFar: 54,
    outlinesEnabled: true,
    cloudsEnabled: true,
    cloudCount: 5,
    maxAnisotropy: 8,
    maxParticles: 70,
    lodAnimDistanceSq: 26 * 26,
  },
  ultra_high: {
    id: 'ultra_high',
    pixelRatioCap: 2.0,
    shadows: 'soft',
    shadowMapSize: 2048,
    shadowExtent: 34,
    shadowUpdateInterval: 1,
    renderDistance: 72,
    fogNear: 28,
    fogFar: 64,
    outlinesEnabled: true,
    cloudsEnabled: true,
    cloudCount: 5,
    maxAnisotropy: 16,
    maxParticles: 110,
    lodAnimDistanceSq: 36 * 36,
  },
};

export const QUALITY_ORDER: readonly WorldQualityLevel[] = [
  'ultra_low',
  'low',
  'medium',
  'high',
  'ultra_high',
];

const STORAGE_KEY = 'otv_graphics_settings_v1';

function loadInitialSettings(): GraphicsSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GraphicsSettings>;
      if (parsed.quality && parsed.quality in QUALITY_PRESETS) {
        return {
          quality: parsed.quality,
          realisticLighting: Boolean(parsed.realisticLighting ?? true),
        };
      }
    }
  } catch {
    // fallback padrão
  }
  return { quality: 'high', realisticLighting: true };
}

let currentSettings: GraphicsSettings = loadInitialSettings();
const listeners = new Set<(settings: GraphicsSettings, preset: QualityPreset) => void>();

export function getGraphicsSettings(): GraphicsSettings {
  return currentSettings;
}

export function getActiveQualityPreset(): QualityPreset {
  return QUALITY_PRESETS[currentSettings.quality];
}

export function updateGraphicsSettings(partial: Partial<GraphicsSettings>): void {
  currentSettings = {
    quality:
      partial.quality && partial.quality in QUALITY_PRESETS
        ? partial.quality
        : currentSettings.quality,
    realisticLighting:
      partial.realisticLighting !== undefined
        ? partial.realisticLighting
        : currentSettings.realisticLighting,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
  } catch {
    // ignore storage quota errors
  }
  const preset = QUALITY_PRESETS[currentSettings.quality];
  for (const fn of listeners) fn(currentSettings, preset);
}

export function onGraphicsSettingsChange(
  fn: (settings: GraphicsSettings, preset: QualityPreset) => void,
): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
