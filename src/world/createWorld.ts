import * as THREE from 'three';
import type { ColliderBody } from '../physics/collision';
import type { GraphicsSettings, QualityPreset } from '../engine/graphicsSettings';
import {
  BIOME_VISUALS,
  getGroundPlaneTexture,
  type TerrainTheme,
} from '../game/bunkerTextures';

export interface WorldHandles {
  groundInst: THREE.Mesh;
  terrainInsts: THREE.InstancedMesh[];
  update: (time: number, cameraPos: THREE.Vector3) => void;
  applySettings: (settings: GraphicsSettings, preset: QualityPreset) => void;
  removeGroundBlockAt: (worldX: number, worldZ: number) => 'grass' | 'dirt' | 'stone' | null;
  hasGroundAt: (worldX: number, worldZ: number) => boolean;
  getGroundHeightAt: (worldX: number, worldZ: number) => number;
  getNearbyTerrainColliders: (worldX: number, worldZ: number, entityY?: number) => ColliderBody[];
  setTerrainEnabled: (enabled: boolean) => void;
  setTerrainStyle: (style: TerrainTheme) => void;
  setGroundCutaway: (mode: 'solid' | 'shaft' | 'builder') => void;
  setFogMode: (mode: 'bunker' | 'builder' | 'wasteland') => void;
}

function createStylizedSkyDome(sunDir: THREE.Vector3): {
  mesh: THREE.Mesh;
  uniforms: {
    uZenithColor: { value: THREE.Color };
    uMidSkyColor: { value: THREE.Color };
    uHorizonColor: { value: THREE.Color };
    uGroundColor: { value: THREE.Color };
    uSunDir: { value: THREE.Vector3 };
    uSunColor: { value: THREE.Color };
  };
} {
  const geo = new THREE.SphereGeometry(24, 16, 12);
  const uniforms = {
    uZenithColor: { value: new THREE.Color('#2563eb') },
    uMidSkyColor: { value: new THREE.Color('#60a5fa') },
    uHorizonColor: { value: new THREE.Color('#d6ecff') },
    uGroundColor: { value: new THREE.Color('#94a3b8') },
    uSunDir: { value: sunDir.clone().normalize() },
    uSunColor: { value: new THREE.Color('#fff6cc') },
  };

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms,
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uGroundColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = dir.y;

        vec3 sky;
        if (h >= 0.0) {
          float midT = smoothstep(0.0, 0.24, h);
          float zenT = smoothstep(0.18, 0.78, h);
          sky = mix(uHorizonColor, uMidSkyColor, midT);
          sky = mix(sky, uZenithColor, zenT);
        } else {
          float lowT = 1.0 - smoothstep(-0.25, 0.0, h);
          sky = mix(uHorizonColor, uGroundColor, lowT);
        }

        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 12.0) * 0.35;
        float sunCore = smoothstep(0.9965, 0.9988, sunDot);
        sky += uSunColor * sunHalo;
        sky = mix(sky, vec3(1.0, 0.98, 0.9), sunCore);

        gl_FragColor = vec4(sky, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  return { mesh: new THREE.Mesh(geo, mat), uniforms };
}

/**
 * Builds a flat world-aligned horizontal plane with a rectangular cutout in the center
 * so the underground bunker shaft or 3D cutaway builder opens cleanly without clipping.
 */
function buildGroundRingMesh(
  outerHalf: number,
  holeHalfX: number,
  holeHalfZ: number,
  uvScale: number,
  material: THREE.MeshStandardMaterial,
): THREE.Mesh {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pushQuad = (x0: number, z0: number, x1: number, z1: number): void => {
    if (x1 <= x0 || z1 <= z0) return;
    const base = positions.length / 3;
    positions.push(x0, 0, z0, x0, 0, z1, x1, 0, z1, x1, 0, z0);
    normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    uvs.push(
      x0 / uvScale,
      z0 / uvScale,
      x0 / uvScale,
      z1 / uvScale,
      x1 / uvScale,
      z1 / uvScale,
      x1 / uvScale,
      z0 / uvScale,
    );
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  if (holeHalfX <= 0 || holeHalfZ <= 0) {
    pushQuad(-outerHalf, -outerHalf, outerHalf, outerHalf);
  } else {
    // North & South full strips
    pushQuad(-outerHalf, -outerHalf, outerHalf, -holeHalfZ);
    pushQuad(-outerHalf, holeHalfZ, outerHalf, outerHalf);
    // West & East middle strips
    pushQuad(-outerHalf, -holeHalfZ, -holeHalfX, holeHalfZ);
    pushQuad(holeHalfX, -holeHalfZ, outerHalf, holeHalfZ);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}

export function createWorld(scene: THREE.Scene): WorldHandles {
  const sunPosition = new THREE.Vector3(26, 36, -24);

  const { mesh: skyDome, uniforms: skyUniforms } = createStylizedSkyDome(sunPosition);
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -1000;
  scene.add(skyDome);

  const fog = new THREE.Fog('#e6cfa8', 14, 32);
  scene.fog = fog;

  const hemi = new THREE.HemisphereLight('#bfe4ff', '#6c5a44', 0.95);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff2d6', 1.85);
  sun.position.copy(sunPosition);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 96;
  let shadowExtent = 26;
  let currentShadowSize = 1024;
  sun.shadow.camera.left = -shadowExtent;
  sun.shadow.camera.right = shadowExtent;
  sun.shadow.camera.top = shadowExtent;
  sun.shadow.camera.bottom = -shadowExtent;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(sun.target);

  const skyFill = new THREE.DirectionalLight('#8ac8ff', 0.4);
  skyFill.position.set(-18, 22, 20);
  skyFill.castShadow = false;
  scene.add(skyFill);

  // Seamless flat textured ground plane (NO voxel world blocks)
  const groundMat = new THREE.MeshStandardMaterial({
    map: getGroundPlaneTexture('desert'),
    roughness: 0.9,
    metalness: 0.05,
  });

  const GROUND_OUTER = 130;
  const UV_TILE_SIZE = 7.5;

  const groundGroup = new THREE.Group();
  const solidPlane = buildGroundRingMesh(GROUND_OUTER, 0, 0, UV_TILE_SIZE, groundMat);
  const shaftPlane = buildGroundRingMesh(GROUND_OUTER, 1.75, 1.75, UV_TILE_SIZE, groundMat);
  const builderPlane = buildGroundRingMesh(GROUND_OUTER, 18, 14, UV_TILE_SIZE, groundMat);
  solidPlane.visible = false;
  shaftPlane.visible = true;
  builderPlane.visible = false;
  groundGroup.add(solidPlane, shaftPlane, builderPlane);
  scene.add(groundGroup);

  let currentTheme: TerrainTheme = 'desert';
  let currentFogMode: 'bunker' | 'builder' | 'wasteland' = 'bunker';
  let terrainEnabled = true;

  const applyThemeVisuals = (): void => {
    const vis = BIOME_VISUALS[currentTheme] ?? BIOME_VISUALS.desert;
    const tex = getGroundPlaneTexture(currentTheme);
    groundMat.map = tex;
    groundMat.metalness = currentTheme === 'ship' ? 0.35 : 0.04;
    groundMat.roughness = currentTheme === 'ship' ? 0.52 : 0.9;
    groundMat.needsUpdate = true;

    skyUniforms.uZenithColor.value.set(vis.skyZenith);
    skyUniforms.uMidSkyColor.value.set(vis.skyMid);
    skyUniforms.uHorizonColor.value.set(vis.skyHorizon);
    skyUniforms.uGroundColor.value.set(vis.fogColor);
    fog.color.set(vis.fogColor);
    hemi.color.set(vis.skyMid);
    hemi.groundColor.set(vis.hemiGround);
    sun.color.set(vis.sunColor);

    if (currentFogMode === 'builder') {
      fog.near = 42;
      fog.far = 110;
    } else if (currentFogMode === 'wasteland') {
      fog.near = 14;
      fog.far = 44;
    } else {
      // Dense fog wrapping the bunker perimeter
      fog.near = vis.fogNear;
      fog.far = vis.fogFar;
    }
  };

  applyThemeVisuals();

  const setTerrainStyle = (style: TerrainTheme): void => {
    currentTheme = style;
    applyThemeVisuals();
  };

  const setGroundCutaway = (mode: 'solid' | 'shaft' | 'builder'): void => {
    solidPlane.visible = mode === 'solid';
    shaftPlane.visible = mode === 'shaft';
    builderPlane.visible = mode === 'builder';
  };

  const setFogMode = (mode: 'bunker' | 'builder' | 'wasteland'): void => {
    currentFogMode = mode;
    applyThemeVisuals();
  };

  const applySettings = (settings: GraphicsSettings, preset: QualityPreset): void => {
    if (settings.realisticLighting) {
      hemi.intensity = 0.95;
      sun.intensity = 1.9;
      skyFill.intensity = 0.42;
    } else {
      hemi.intensity = 1.3;
      sun.intensity = 1.1;
      skyFill.intensity = 0.12;
    }

    const wantShadows = preset.shadows !== 'off' && preset.shadowMapSize > 0;
    sun.castShadow = wantShadows;
    shadowExtent = preset.shadowExtent;
    sun.shadow.camera.left = -shadowExtent;
    sun.shadow.camera.right = shadowExtent;
    sun.shadow.camera.top = shadowExtent;
    sun.shadow.camera.bottom = -shadowExtent;
    sun.shadow.camera.updateProjectionMatrix();

    if (wantShadows && currentShadowSize !== preset.shadowMapSize) {
      currentShadowSize = preset.shadowMapSize;
      sun.shadow.mapSize.set(currentShadowSize, currentShadowSize);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
    }

    solidPlane.receiveShadow = wantShadows;
    shaftPlane.receiveShadow = wantShadows;
    builderPlane.receiveShadow = wantShadows;
    applyThemeVisuals();
  };

  let lastShadowTick = 0;

  return {
    groundInst: solidPlane,
    terrainInsts: [],
    setTerrainEnabled(enabled: boolean): void {
      terrainEnabled = enabled;
      groundGroup.visible = enabled;
    },
    setTerrainStyle,
    setGroundCutaway,
    setFogMode,
    applySettings,
    update(time: number, cameraPos: THREE.Vector3): void {
      if (sun.castShadow && Math.abs(time - lastShadowTick) > 0.02) {
        lastShadowTick = time;
        const texelSize = (shadowExtent * 2) / Math.max(256, currentShadowSize);
        const sx = Math.round(cameraPos.x / texelSize) * texelSize;
        const sz = Math.round(cameraPos.z / texelSize) * texelSize;
        sun.target.position.set(sx, 0, sz);
        sun.position.set(sx + sunPosition.x, sunPosition.y, sz + sunPosition.z);
        sun.target.updateMatrixWorld();
      }
      skyDome.position.copy(cameraPos);
      // In wasteland mode, shift solid ground plane snapped to UV stride so terrain feels infinite
      if (solidPlane.visible) {
        solidPlane.position.x = Math.round(cameraPos.x / UV_TILE_SIZE) * UV_TILE_SIZE;
        solidPlane.position.z = Math.round(cameraPos.z / UV_TILE_SIZE) * UV_TILE_SIZE;
      } else {
        solidPlane.position.set(0, 0, 0);
      }
    },
    removeGroundBlockAt(): 'grass' | 'dirt' | 'stone' | null {
      return null;
    },
    hasGroundAt(): boolean {
      return terrainEnabled;
    },
    getGroundHeightAt(): number {
      return terrainEnabled ? 0 : -12;
    },
    getNearbyTerrainColliders(): ColliderBody[] {
      return [];
    },
  };
}
