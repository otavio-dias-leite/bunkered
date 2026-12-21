import * as THREE from 'three';
import {
  getGraphicsSettings,
  getActiveQualityPreset,
  type GraphicsSettings,
  type QualityPreset,
} from './graphicsSettings';

export class HDGameRenderer {
  readonly renderer: THREE.WebGLRenderer;
  private pixelRatioCap = 1.5;
  private shadowUpdateInterval = 1;
  private frameCounter = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });

    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.applySettings(getGraphicsSettings(), getActiveQualityPreset());
    this.resize();
  }

  applySettings(settings: GraphicsSettings, preset: QualityPreset): void {
    this.pixelRatioCap = preset.pixelRatioCap;
    this.shadowUpdateInterval = preset.shadowUpdateInterval;

    this.renderer.toneMapping = settings.realisticLighting
      ? THREE.ACESFilmicToneMapping
      : THREE.NoToneMapping;
    this.renderer.toneMappingExposure = settings.realisticLighting ? 1.12 : 1.0;

    const wantShadows = preset.shadows !== 'off';
    const nextType = preset.shadows === 'soft' ? THREE.PCFSoftShadowMap : THREE.BasicShadowMap;
    if (this.renderer.shadowMap.enabled !== wantShadows || this.renderer.shadowMap.type !== nextType) {
      this.renderer.shadowMap.enabled = wantShadows;
      this.renderer.shadowMap.type = nextType;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.renderer.shadowMap.autoUpdate = preset.shadowUpdateInterval <= 1;
    if (wantShadows && !this.renderer.shadowMap.autoUpdate) {
      this.renderer.shadowMap.needsUpdate = true;
    }

    this.resize();
  }

  resize(): void {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.pixelRatioCap));
    this.renderer.setSize(width, height, false);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera): void {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    if (Math.abs(camera.aspect - aspect) > 0.001) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }
    this.frameCounter++;
    if (
      this.renderer.shadowMap.enabled &&
      this.shadowUpdateInterval > 1 &&
      this.frameCounter % this.shadowUpdateInterval === 0
    ) {
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.renderer.render(scene, camera);
  }

  dispose(): void {
    this.renderer.dispose();
  }
}
