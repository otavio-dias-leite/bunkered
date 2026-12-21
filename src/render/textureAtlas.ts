import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { planetCurvatureUniforms } from '../world/planetCurvature';

export interface UVRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BoxFaceUVs {
  px: UVRect; // +X
  nx: UVRect; // -X
  py: UVRect; // +Y
  ny: UVRect; // -Y
  pz: UVRect; // +Z (Frente)
  nz: UVRect; // -Z (Costas)
}

const loader = new THREE.TextureLoader();
const textureCache = new Map<string, THREE.Texture>();

export function loadArtTexture(
  url: string,
  options?: { repeatX?: number; repeatY?: number; maxAnisotropy?: number },
): THREE.Texture {
  const rx = options?.repeatX;
  const ry = options?.repeatY;
  // Assets públicos precisam respeitar o base path do Vite (ex.: /nome-do-repo/ no GitHub Pages).
  const assetUrl = url.startsWith('/')
    ? new URL(url.replace(/^\/+/, ''), document.baseURI).href
    : url;
  const cacheKey = `${assetUrl}|${rx ?? ''}|${ry ?? ''}|${options?.maxAnisotropy ?? 12}`;
  const cached = textureCache.get(cacheKey);
  if (cached) return cached;

  const tex = loader.load(assetUrl, undefined, undefined, (error) => {
    console.error(`[OTV-IA] Falha ao carregar textura: ${assetUrl}`, error);
  });
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = options?.maxAnisotropy ?? 12;
  tex.colorSpace = THREE.SRGBColorSpace;

  if (rx || ry) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx ?? 1, ry ?? 1);
  }
  textureCache.set(cacheKey, tex);
  return tex;
}

export function setGlobalTextureAnisotropy(maxAnisotropy: number): void {
  const clamped = Math.max(1, maxAnisotropy);
  for (const tex of textureCache.values()) {
    if (tex.anisotropy !== clamped) {
      tex.anisotropy = clamped;
      // TextureLoader cria a textura antes de a imagem terminar de carregar.
      // Marcar needsUpdate nesse intervalo faz o WebGLRenderer tentar enviar
      // uma textura sem image data em todos os frames.
      if (tex.source.data) {
        tex.needsUpdate = true;
      }
    }
  }
}

let globalCartoonOutlinesEnabled = true;
const outlineMaterialCache = new Map<string, THREE.ShaderMaterial>();
const registeredOutlines = new Set<THREE.Mesh>();

export function setGlobalCartoonOutlinesEnabled(enabled: boolean): void {
  globalCartoonOutlinesEnabled = enabled;
  for (const mesh of registeredOutlines) {
    if (mesh.userData.nodeOutlineEnabled !== false) {
      mesh.visible = enabled;
    }
  }
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function createMappedRoundedBox(
  width: number,
  height: number,
  depth: number,
  radius: number,
  atlasWidth: number,
  atlasHeight: number,
  faces: BoxFaceUVs,
  segments = 3,
): RoundedBoxGeometry {
  const geo = new RoundedBoxGeometry(width, height, depth, segments, radius);
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const uvAttr = geo.attributes.uv as THREE.BufferAttribute;
  const order: UVRect[] = [faces.px, faces.nx, faces.py, faces.ny, faces.pz, faces.nz];
  const faceVertCount = uvAttr.count / 6;

  // Margem de 8px em atlas 1024px (ou proporcional) evita vazamento de mipmap nas bordas
  const pad = Math.min(8, Math.max(2, atlasWidth * 0.008));

  for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
    const r = order[faceIdx];
    const u0 = (r.x + pad) / atlasWidth;
    const u1 = (r.x + r.w - pad) / atlasWidth;
    const vBot = 1 - (r.y + r.h - pad) / atlasHeight;
    const vTop = 1 - (r.y + pad) / atlasHeight;

    const start = faceIdx * faceVertCount;
    for (let k = 0; k < faceVertCount; k++) {
      const idx = start + k;
      const px = posAttr.getX(idx);
      const py = posAttr.getY(idx);
      const pz = posAttr.getZ(idx);

      let uLocal = 0.5;
      let vLocal = 0.5;

      switch (faceIdx) {
        case 0: // +X (Direita): -Z é esquerda (cabelo), +Z é direita (rosto)
          uLocal = pz / depth + 0.5;
          vLocal = py / height + 0.5;
          break;
        case 1: // -X (Esquerda): +Z é esquerda (rosto), -Z é direita (cabelo)
          uLocal = -pz / depth + 0.5;
          vLocal = py / height + 0.5;
          break;
        case 2: // +Y (Topo)
          uLocal = px / width + 0.5;
          vLocal = -pz / depth + 0.5;
          break;
        case 3: // -Y (Base)
          uLocal = px / width + 0.5;
          vLocal = pz / depth + 0.5;
          break;
        case 4: // +Z (Frente)
          uLocal = px / width + 0.5;
          vLocal = py / height + 0.5;
          break;
        case 5: // -Z (Costas)
          uLocal = -px / width + 0.5;
          vLocal = py / height + 0.5;
          break;
      }

      uLocal = clamp01(uLocal);
      vLocal = clamp01(vLocal);
      uvAttr.setXY(idx, u0 + uLocal * (u1 - u0), vBot + vLocal * (vTop - vBot));
    }
  }

  uvAttr.needsUpdate = true;
  return geo;
}

export function addSmoothCartoonOutline(
  mesh: THREE.Mesh,
  thickness = 0.022,
  color = '#171b24',
): THREE.Mesh {
  const matKey = `${thickness}|${color}`;
  let outlineMat = outlineMaterialCache.get(matKey);
  if (!outlineMat) {
    outlineMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uThickness: { value: thickness },
        uColor: { value: new THREE.Color(color) },
        uPlanetOrigin: planetCurvatureUniforms.uPlanetOrigin,
        uCurvature: planetCurvatureUniforms.uCurvature,
      },
      vertexShader: `
        uniform float uThickness;
        uniform vec3 uPlanetOrigin;
        uniform float uCurvature;
        void main() {
          vec3 extruded = position + normalize(normal) * uThickness;
          vec4 worldPosCurv = modelMatrix * vec4(extruded, 1.0);
          float cdx = worldPosCurv.x - uPlanetOrigin.x;
          float cdz = worldPosCurv.z - uPlanetOrigin.z;
          worldPosCurv.y -= uCurvature * (cdx * cdx + cdz * cdz);
          gl_Position = projectionMatrix * viewMatrix * worldPosCurv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        void main() {
          gl_FragColor = vec4(uColor, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    outlineMaterialCache.set(matKey, outlineMat);
  }

  const outline = new THREE.Mesh(mesh.geometry, outlineMat);
  outline.userData.isCartoonOutline = true;
  outline.userData.nodeOutlineEnabled = true;
  outline.visible = globalCartoonOutlinesEnabled;
  outline.castShadow = false;
  outline.receiveShadow = false;
  registeredOutlines.add(outline);
  mesh.add(outline);
  return outline;
}
