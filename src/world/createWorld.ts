import * as THREE from 'three';
import { loadArtTexture } from '../render/textureAtlas';
import type { ColliderBody } from '../physics/collision';

export interface WorldHandles {
  groundInst: THREE.InstancedMesh;
  terrainInsts: THREE.InstancedMesh[];
  update: (time: number, cameraPos: THREE.Vector3) => void;
  removeGroundBlockAt: (worldX: number, worldZ: number) => boolean;
  hasGroundAt: (worldX: number, worldZ: number) => boolean;
  getGroundHeightAt: (worldX: number, worldZ: number) => number;
  getNearbyTerrainColliders: (worldX: number, worldZ: number) => ColliderBody[];
}

function createStylizedSkyDome(sunDir: THREE.Vector3): THREE.Mesh {
  const geo = new THREE.SphereGeometry(58, 36, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uZenithColor: { value: new THREE.Color('#2165c7') },
      uMidSkyColor: { value: new THREE.Color('#58abfa') },
      uHorizonColor: { value: new THREE.Color('#d6f0ff') },
      uGroundColor: { value: new THREE.Color('#b6dec7') },
      uSunDir: { value: sunDir.clone().normalize() },
      uSunColor: { value: new THREE.Color('#fff6cc') },
    },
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
          float lowT = smoothstep(0.0, -0.25, h);
          sky = mix(uHorizonColor, uGroundColor, lowT);
        }

        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 12.0) * 0.35;
        float sunCore = smoothstep(0.9965, 0.9988, sunDot);
        sky += uSunColor * sunHalo;
        sky = mix(sky, vec3(1.0, 0.98, 0.9), sunCore);

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  return new THREE.Mesh(geo, mat);
}

function createFluffyCloud(scale: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#dbeeff',
    emissiveIntensity: 0.35,
    roughness: 0.95,
    metalness: 0.0,
  });

  const puffs: Array<[number, number, number, number]> = [
    [0, 0.2, 0, 2.3],
    [-1.8, -0.2, 0.3, 1.6],
    [1.9, -0.15, -0.2, 1.75],
    [-0.7, 0.9, -0.3, 1.45],
    [0.9, 0.75, 0.4, 1.4],
  ];

  for (const [x, y, z, r] of puffs) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
    puff.position.set(x, y, z);
    puff.scale.set(1.25, 0.75, 1.0);
    group.add(puff);
  }

  group.scale.setScalar(scale);
  return group;
}

export function createWorld(scene: THREE.Scene): WorldHandles {
  const sunPosition = new THREE.Vector3(26, 36, -24);

  // Skybox atmosférico + neblina suave para ocultar a borda de renderização
  const skyDome = createStylizedSkyDome(sunPosition);
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -1000;
  scene.add(skyDome);
  scene.fog = new THREE.Fog('#d6f0ff', 24, 54);

  // Iluminação
  const hemi = new THREE.HemisphereLight('#e3f4ff', '#4b7d39', 1.05);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff6de', 1.55);
  sun.position.copy(sunPosition);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 110;
  const shadowExtent = 28;
  sun.shadow.camera.left = -shadowExtent;
  sun.shadow.camera.right = shadowExtent;
  sun.shadow.camera.top = shadowExtent;
  sun.shadow.camera.bottom = -shadowExtent;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(sun.target);

  // Mundo em Chunks (8x8) com 10 camadas: Fundação reta no fundo (0), Pedra (1..6), Terra (7..8) e Grama (9)
  const BLOCK = 0.60;
  const CHUNK_SIZE = 8;
  const CHUNK_RADIUS = 2; // 5x5 chunks = 40x40 blocos
  const TOTAL_LAYERS = 10;
  const GRID_HALF = CHUNK_RADIUS * CHUNK_SIZE + CHUNK_SIZE / 2;
  const groundBlockGeo = new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK);

  const layerMats = [
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_foundation.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_stone.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_dirt.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_grass.png', { repeatX: 1, repeatY: 1 }), roughness: 0.85 }),
  ];

  const perMatCapacity = [1, 6, 2, 1].map((mult) => (GRID_HALF * 2 + 1) * (GRID_HALF * 2 + 1) * mult);
  const layerInsts = layerMats.map((m, i) => {
    const inst = new THREE.InstancedMesh(groundBlockGeo, m, perMatCapacity[i]);
    inst.receiveShadow = true;
    inst.castShadow = true;
    scene.add(inst);
    return inst;
  });
  const groundInst = layerInsts[3];
  const groundDummy = new THREE.Object3D();
  const groundRemoved = new Set<string>();
  const blockMap = new Map<string, { matIdx: number; idx: number; gy: number }>();
  const layerCounts = [0, 0, 0, 0];

  const matIndexForLayer = (layer: number): number =>
    layer === 0 ? 0 : layer <= 6 ? 1 : layer <= 8 ? 2 : 3;

  const terrainHeight = (gx: number, gz: number): number => {
    if (Math.abs(gx) < 6 && Math.abs(gz) < 6) return 0; // Área de spawn plana
    const h = Math.sin(gx * 0.22) * Math.cos(gz * 0.22) + Math.sin((gx + gz) * 0.14) * 0.6;
    return h > 0.65 ? 1 : h < -0.75 ? -1 : 0;
  };

  for (let cx = -CHUNK_RADIUS; cx <= CHUNK_RADIUS; cx++) {
    for (let cz = -CHUNK_RADIUS; cz <= CHUNK_RADIUS; cz++) {
      for (let lx = 0; lx < CHUNK_SIZE; lx++) {
        for (let lz = 0; lz < CHUNK_SIZE; lz++) {
          const gx = cx * CHUNK_SIZE + lx - CHUNK_SIZE / 2;
          const gz = cz * CHUNK_SIZE + lz - CHUNK_SIZE / 2;
          const hOff = terrainHeight(gx, gz);
          for (let layer = 0; layer < TOTAL_LAYERS; layer++) {
            const matIdx = matIndexForLayer(layer);
            // Fundação (layer 0) sempre reta no fundo (gy = -9); camadas superiores seguem o relevo até y = 0
            const gy = layer === 0 ? -(TOTAL_LAYERS - 1) : layer - (TOTAL_LAYERS - 1) + hOff;
            const idx = layerCounts[matIdx]++;
            groundDummy.position.set(gx * BLOCK, (gy - 0.5) * BLOCK, gz * BLOCK);
            groundDummy.rotation.set(0, 0, 0);
            groundDummy.scale.set(1, 1, 1);
            groundDummy.updateMatrix();
            layerInsts[matIdx].setMatrixAt(idx, groundDummy.matrix);
            blockMap.set(`${gx},${layer},${gz}`, { matIdx, idx, gy });
          }
        }
      }
    }
  }
  layerInsts.forEach((inst, l) => {
    inst.count = layerCounts[l];
    inst.instanceMatrix.needsUpdate = true;
  });

  // Nuvens suaves no céu
  const clouds: Array<{ mesh: THREE.Group; baseX: number; speed: number }> = [];
  const cloudLayout: Array<[number, number, number, number, number]> = [
    [-32, 28, -55, 1.8, 0.3],
    [18, 32, -62, 2.2, 0.22],
    [48, 25, -18, 1.6, 0.36],
    [-44, 30, 24, 1.9, 0.28],
    [10, 29, 52, 1.7, 0.24],
  ];

  for (const [x, y, z, scale, speed] of cloudLayout) {
    const c = createFluffyCloud(scale);
    c.position.set(x, y, z);
    scene.add(c);
    clouds.push({ mesh: c, baseX: x, speed });
  }

  return {
    groundInst,
    terrainInsts: layerInsts,
    update(time: number, cameraPos: THREE.Vector3): void {
      // Mantém a câmera de sombra alinhada aos texels ao redor do jogador (sem piscar/bugar ao andar)
      const texelSize = (shadowExtent * 2) / 2048;
      const sx = Math.round(cameraPos.x / texelSize) * texelSize;
      const sz = Math.round(cameraPos.z / texelSize) * texelSize;
      sun.target.position.set(sx, 0, sz);
      sun.position.set(sx + sunPosition.x, sunPosition.y, sz + sunPosition.z);
      sun.target.updateMatrixWorld();

      skyDome.position.copy(cameraPos);
      for (const cloud of clouds) {
        cloud.mesh.position.x = cloud.baseX + Math.sin(time * cloud.speed * 0.12) * 5.0;
      }
    },
    removeGroundBlockAt(worldX: number, worldZ: number): boolean {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      // Quebra da camada mais alta (9=Grama -> 8..7=Terra -> 6..1=Pedra); camada 0 (Fundação) é inquebrável!
      for (let layer = TOTAL_LAYERS - 1; layer >= 1; layer--) {
        const key = `${gx},${layer},${gz}`;
        if (groundRemoved.has(key)) continue;
        const entry = blockMap.get(key);
        if (!entry) continue;
        groundRemoved.add(key);
        groundDummy.position.set(gx * BLOCK, -999, gz * BLOCK);
        groundDummy.scale.set(0, 0, 0);
        groundDummy.updateMatrix();
        layerInsts[entry.matIdx].setMatrixAt(entry.idx, groundDummy.matrix);
        layerInsts[entry.matIdx].instanceMatrix.needsUpdate = true;
        return true;
      }
      return false;
    },
    hasGroundAt(worldX: number, worldZ: number): boolean {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      return blockMap.has(`${gx},0,${gz}`);
    },
    getGroundHeightAt(worldX: number, worldZ: number): number {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      for (let layer = TOTAL_LAYERS - 1; layer >= 0; layer--) {
        if (layer > 0 && groundRemoved.has(`${gx},${layer},${gz}`)) continue;
        const entry = blockMap.get(`${gx},${layer},${gz}`);
        if (entry) {
          return entry.gy * BLOCK;
        }
      }
      return -12;
    },
    getNearbyTerrainColliders(worldX: number, worldZ: number): ColliderBody[] {
      const cx = Math.round(worldX / BLOCK);
      const cz = Math.round(worldZ / BLOCK);
      const half = BLOCK * 0.5;
      const out: ColliderBody[] = [];
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const gx = cx + dx;
          const gz = cz + dz;
          for (let layer = TOTAL_LAYERS - 1; layer >= 0; layer--) {
            if (layer > 0 && groundRemoved.has(`${gx},${layer},${gz}`)) continue;
            const entry = blockMap.get(`${gx},${layer},${gz}`);
            if (entry) {
              const topY = entry.gy * BLOCK;
              if (topY > 0.01) {
                const wx = gx * BLOCK;
                const wz = gz * BLOCK;
                out.push({
                  position: new THREE.Vector3(wx, topY, wz),
                  radius: half,
                  blocks: 1,
                  boxBounds: { minX: wx - half, maxX: wx + half, minZ: wz - half, maxZ: wz + half, topY },
                  climbable: true,
                  isStatic: true,
                });
              }
              break;
            }
          }
        }
      }
      return out;
    },
  };
}
