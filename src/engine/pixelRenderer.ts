import * as THREE from 'three';
import {
  getGraphicsSettings,
  getActiveQualityPreset,
  type GraphicsSettings,
  type QualityPreset,
} from './graphicsSettings';

function detectSoftwareGl(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    );
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

export class HDGameRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly isSoftwareGl: boolean;
  private pixelRatioCap = 1.5;
  private shadowUpdateInterval = 1;
  private frameCounter = 0;

  constructor(canvas: HTMLCanvasElement) {
    // Probe renderer string without keeping a dangling context; Three creates its own WebGL2 context.
    let probeSoft = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (probeGl) probeSoft = detectSoftwareGl(probeGl);
    } catch {
      probeSoft = false;
    }

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !probeSoft,
      powerPreference: 'high-performance',
      stencil: false,
    });

    this.isSoftwareGl = probeSoft || detectSoftwareGl(this.renderer.getContext());
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.applySettings(getGraphicsSettings(), getActiveQualityPreset());
    this.resize();
  }

  applySettings(settings: GraphicsSettings, preset: QualityPreset): void {
    this.pixelRatioCap = this.isSoftwareGl ? 1 : preset.pixelRatioCap;
    this.shadowUpdateInterval = this.isSoftwareGl ? 8 : preset.shadowUpdateInterval;

    this.renderer.toneMapping = settings.realisticLighting
      ? THREE.ACESFilmicToneMapping
      : THREE.NoToneMapping;
    this.renderer.toneMappingExposure = settings.realisticLighting ? 1.12 : 1.0;

    const wantShadows = !this.isSoftwareGl && preset.shadows !== 'off';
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

  /**
   * Paces frames on software WebGL (SwiftShader/llvmpipe) so the GPU thread drains
   * before scheduling the next draw, preventing Playwright / screenshot timeouts.
   */
  afterDraw(cb: FrameRequestCallback): void {
    if (!this.isSoftwareGl) {
      requestAnimationFrame(cb);
      return;
    }
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = typeof gl.fenceSync === 'function' ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
    if (!sync) {
      setTimeout(() => requestAnimationFrame(cb), 80);
      return;
    }
    gl.flush();
    const wait = (): void => {
      const status = gl.clientWaitSync(sync, 0, 0);
      if (status === gl.TIMEOUT_EXPIRED) {
        setTimeout(wait, 16);
      } else {
        gl.deleteSync(sync);
        setTimeout(() => requestAnimationFrame(cb), 75);
      }
    };
    setTimeout(wait, 16);
  }

  dispose(): void {
    this.renderer.dispose();
  }
}
