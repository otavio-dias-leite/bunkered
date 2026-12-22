import * as THREE from 'three';
import { loadArtTexture } from '../render/textureAtlas';
import type { ColliderBody } from '../physics/collision';
import type { GraphicsSettings, QualityPreset } from '../engine/graphicsSettings';

export interface WorldHandles {
  groundInst: THREE.InstancedMesh;
  terrainInsts: THREE.InstancedMesh[];
  update: (time: number, cameraPos: THREE.Vector3) => void;
  applySettings: (settings: GraphicsSettings, preset: QualityPreset) => void;
  removeGroundBlockAt: (worldX: number, worldZ: number) => 'grass' | 'dirt' | 'stone' | null;
  hasGroundAt: (worldX: number, worldZ: number) => boolean;
  getGroundHeightAt: (worldX: number, worldZ: number) => number;
  getNearbyTerrainColliders: (worldX: number, worldZ: number, entityY?: number) => ColliderBody[];
  setTerrainEnabled: (enabled: boolean) => void;
  setTerrainStyle: (style: 'grass' | 'sand' | 'snow' | 'stone') => void;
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
  // Raio pequeno e SEM teste de profundidade: o domo é sempre desenhado primeiro, ao fundo, e nunca é cortado
  // pelo plano far da câmera (far = renderDistance + 8, que vai de 34 a 80 conforme a qualidade).
  // Antes o raio era 68, maior que o far de quase todos os presets, e o céu simplesmente sumia.
  const geo = new THREE.SphereGeometry(20, 16, 12);
  const uniforms = {
    uZenithColor: { value: new THREE.Color('#1d5ec2') },
    uMidSkyColor: { value: new THREE.Color('#58abfa') },
    uHorizonColor: { value: new THREE.Color('#d6f0ff') },
    uGroundColor: { value: new THREE.Color('#b6dec7') },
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
          // smoothstep exige edge0 < edge1; a ordem invertida gerava resultado indefinido no GLSL.
          float lowT = 1.0 - smoothstep(-0.25, 0.0, h);
          sky = mix(uHorizonColor, uGroundColor, lowT);
        }

        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 12.0) * 0.35;
        float sunCore = smoothstep(0.9965, 0.9988, sunDot);
        sky += uSunColor * sunHalo;
        sky = mix(sky, vec3(1.0, 0.98, 0.9), sunCore);

        gl_FragColor = vec4(sky, 1.0);
        // Mesmo pipeline de cor dos demais materiais: o horizonte passa a casar com a cor da neblina.
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  return { mesh: new THREE.Mesh(geo, mat), uniforms };
}

export function createWorld(scene: THREE.Scene): WorldHandles {
  const sunPosition = new THREE.Vector3(26, 36, -24);

  // Skybox atmosférico + neblina suave ajustável pela qualidade
  const { mesh: skyDome, uniforms: skyUniforms } = createStylizedSkyDome(sunPosition);
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -1000;
  scene.add(skyDome);
  const fog = new THREE.Fog('#d6f0ff', 24, 54);
  scene.fog = fog;

  // Iluminação configurável (Realista vs Estilizada Leve)
  const hemi = new THREE.HemisphereLight('#bfe4ff', '#3a572c', 0.9);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff2d6', 1.95);
  sun.position.copy(sunPosition);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 110;
  let shadowExtent = 28;
  let currentShadowSize = 2048;
  sun.shadow.camera.left = -shadowExtent;
  sun.shadow.camera.right = shadowExtent;
  sun.shadow.camera.top = shadowExtent;
  sun.shadow.camera.bottom = -shadowExtent;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(sun.target);

  // Luz de preenchimento celeste (sem sombra, super leve, ativa na iluminação realista)
  const skyFill = new THREE.DirectionalLight('#8ac8ff', 0.42);
  skyFill.position.set(-18, 22, 20);
  skyFill.castShadow = false;
  scene.add(skyFill);

  // Mundo em Chunks (8x8) com 10 camadas (y = -9..0/1) + Culling de Oclusão (renderiza apenas blocos visíveis!)
  const BLOCK = 0.60;
  const CHUNK_SIZE = 8;
  const CHUNK_RADIUS = 3; // 7x7 chunks = 56x56 blocos (33.6m x 33.6m)
  const FOUNDATION_GY = -9;
  const GRID_HALF = CHUNK_RADIUS * CHUNK_SIZE + CHUNK_SIZE / 2;
  const groundBlockGeo = new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK);

  const layerMats = [
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_foundation.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_stone.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_dirt.jpg', { repeatX: 1, repeatY: 1 }), roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ map: loadArtTexture('/textures/block_grass.png', { repeatX: 1, repeatY: 1 }), roughness: 0.85 }),
  ];

  // Capacidade segura para todos os blocos visíveis/reveláveis conforme o terreno é escavado
  const colCount = (GRID_HALF * 2 + 1) * (GRID_HALF * 2 + 1);
  const perMatCapacity = [1, 7, 2, 1].map((mult) => colCount * mult);
  const layerInsts = layerMats.map((m, i) => {
    const inst = new THREE.InstancedMesh(groundBlockGeo, m, perMatCapacity[i]);
    inst.receiveShadow = true;
    inst.castShadow = i >= 2; // Apenas superfície/terra exposta precisam projetar sombra
    inst.frustumCulled = false;
    scene.add(inst);
    return inst;
  });
  const groundInst = layerInsts[3];
  let terrainEnabled = false;
  layerInsts.forEach((inst) => { inst.visible = false; });
  const terrainStyleColors: Record<'grass' | 'sand' | 'snow' | 'stone', string> = {
    grass: '#ffffff', sand: '#d9c18a', snow: '#dcecff', stone: '#9aa2ad',
  };
  const setTerrainStyle = (style: 'grass' | 'sand' | 'snow' | 'stone'): void => {
    layerMats.forEach((material) => material.color.set(terrainStyleColors[style]));
  };
  const groundDummy = new THREE.Object3D();

  interface VoxelCell {
    gx: number;
    gy: number;
    gz: number;
    matIdx: number;
    instIdx: number; // -1 = bloco subterrâneo oculto (occlusion culled!)
  }
  const voxelMap = new Map<string, VoxelCell>();
  const columnTopMap = new Map<string, number>();
  const layerCounts = [0, 0, 0, 0];

  const vKey = (gx: number, gy: number, gz: number): string => `${gx},${gy},${gz}`;
  const cKey = (gx: number, gz: number): string => `${gx},${gz}`;

  const terrainHeight = (gx: number, gz: number): number => {
    // Platô plano amplo para montagem real do bunker sem desníveis ou blocos atravessando o piso
    if (Math.abs(gx) <= 18 && gz >= -24 && gz <= 16) return 0;
    const h = Math.sin(gx * 0.22) * Math.cos(gz * 0.22) + Math.sin((gx + gz) * 0.14) * 0.6;
    return h > 0.65 ? 1 : h < -0.75 ? -1 : 0;
  };

  let minGx = Infinity;
  let maxGx = -Infinity;
  let minGz = Infinity;
  let maxGz = -Infinity;

  // Passo 1: preenche mapa lógico contínuo sem buracos nem z-fighting (fundação sempre reta em gy = -9)
  for (let cx = -CHUNK_RADIUS; cx <= CHUNK_RADIUS; cx++) {
    for (let cz = -CHUNK_RADIUS; cz <= CHUNK_RADIUS; cz++) {
      for (let lx = 0; lx < CHUNK_SIZE; lx++) {
        for (let lz = 0; lz < CHUNK_SIZE; lz++) {
          const gx = cx * CHUNK_SIZE + lx - CHUNK_SIZE / 2;
          const gz = cz * CHUNK_SIZE + lz - CHUNK_SIZE / 2;
          if (gx < minGx) minGx = gx;
          if (gx > maxGx) maxGx = gx;
          if (gz < minGz) minGz = gz;
          if (gz > maxGz) maxGz = gz;

          const topGy = terrainHeight(gx, gz);
          columnTopMap.set(cKey(gx, gz), topGy);

          for (let gy = FOUNDATION_GY; gy <= topGy; gy++) {
            const matIdx =
              gy === FOUNDATION_GY ? 0 : gy === topGy ? 3 : gy >= topGy - 2 ? 2 : 1;
            voxelMap.set(vKey(gx, gy, gz), { gx, gy, gz, matIdx, instIdx: -1 });
          }
        }
      }
    }
  }

  const revealVoxel = (cell: VoxelCell): void => {
    if (cell.instIdx !== -1) return;
    const idx = layerCounts[cell.matIdx];
    if (idx >= perMatCapacity[cell.matIdx]) return;
    layerCounts[cell.matIdx]++;
    cell.instIdx = idx;
    groundDummy.position.set(cell.gx * BLOCK, (cell.gy - 0.5) * BLOCK, cell.gz * BLOCK);
    groundDummy.rotation.set(0, 0, 0);
    groundDummy.scale.set(1, 1, 1);
    groundDummy.updateMatrix();
    layerInsts[cell.matIdx].setMatrixAt(idx, groundDummy.matrix);
  };

  // Passo 2 (Occlusion Culling): envia para a GPU apenas blocos expostos ao ar! (~10x mais rápido)
  for (const cell of voxelMap.values()) {
    const { gx, gy, gz } = cell;
    const onOuterRim = gx === minGx || gx === maxGx || gz === minGz || gz === maxGz;
    const exposed =
      onOuterRim ||
      !voxelMap.has(vKey(gx, gy + 1, gz)) ||
      !voxelMap.has(vKey(gx + 1, gy, gz)) ||
      !voxelMap.has(vKey(gx - 1, gy, gz)) ||
      !voxelMap.has(vKey(gx, gy, gz + 1)) ||
      !voxelMap.has(vKey(gx, gy, gz - 1)) ||
      (gy > FOUNDATION_GY && !voxelMap.has(vKey(gx, gy - 1, gz)));
    if (exposed) {
      revealVoxel(cell);
    }
  }

  layerInsts.forEach((inst, l) => {
    inst.count = layerCounts[l];
    inst.instanceMatrix.needsUpdate = true;
  });

  // Nuvens compartilhando geometria e material únicos (máxima eficiência GPU)
  const sharedCloudGeo = new THREE.SphereGeometry(1, 12, 8);
  const sharedCloudMat = new THREE.MeshLambertMaterial({
    color: '#ffffff',
    emissive: '#dbeeff',
    emissiveIntensity: 0.32,
  });
  const puffsLayout: Array<[number, number, number, number]> = [
    [0, 0.2, 0, 2.3],
    [-1.8, -0.2, 0.3, 1.6],
    [1.9, -0.15, -0.2, 1.75],
    [-0.7, 0.9, -0.3, 1.45],
    [0.9, 0.75, 0.4, 1.4],
  ];
  const cloudLayout: Array<[number, number, number, number, number]> = [
    [-32, 28, -55, 1.8, 0.3],
    [18, 32, -62, 2.2, 0.22],
    [48, 25, -18, 1.6, 0.36],
    [-44, 30, 24, 1.9, 0.28],
    [10, 29, 52, 1.7, 0.24],
  ];
  const clouds: Array<{ mesh: THREE.Group; baseX: number; speed: number }> = [];
  for (const [x, y, z, scale, speed] of cloudLayout) {
    const group = new THREE.Group();
    for (const [px, py, pz, r] of puffsLayout) {
      const puff = new THREE.Mesh(sharedCloudGeo, sharedCloudMat);
      puff.position.set(px, py, pz);
      puff.scale.set(r * 1.25, r * 0.75, r);
      group.add(puff);
    }
    group.scale.setScalar(scale);
    group.position.set(x, y, z);
    scene.add(group);
    clouds.push({ mesh: group, baseX: x, speed });
  }

  let cloudsEnabled = true;

  const applySettings = (settings: GraphicsSettings, preset: QualityPreset): void => {
    // Neblina adaptativa à distância de renderização da qualidade
    fog.near = preset.fogNear;
    fog.far = preset.fogFar;
    fog.color.set(settings.realisticLighting ? '#cde9ff' : '#d6f0ff');

    // Nuvens
    cloudsEnabled = preset.cloudsEnabled;
    for (let i = 0; i < clouds.length; i++) {
      clouds[i].mesh.visible = preset.cloudsEnabled && i < preset.cloudCount;
    }

    // Iluminação Realista vs Iluminação Estilizada Leve
    if (settings.realisticLighting) {
      hemi.color.set('#bfe4ff');
      hemi.groundColor.set('#3d5c2e');
      hemi.intensity = 0.85;
      sun.color.set('#fff0d1');
      sun.intensity = 2.05;
      skyFill.intensity = 0.45;
      skyUniforms.uZenithColor.value.set('#1a57ba');
      skyUniforms.uMidSkyColor.value.set('#4ea3f5');
      skyUniforms.uHorizonColor.value.set('#cde9ff');
    } else {
      hemi.color.set('#eef8ff');
      hemi.groundColor.set('#66994d');
      hemi.intensity = 1.32;
      sun.color.set('#ffffff');
      sun.intensity = 0.98;
      skyFill.intensity = 0;
      skyUniforms.uZenithColor.value.set('#2c76e0');
      skyUniforms.uMidSkyColor.value.set('#6cc0ff');
      skyUniforms.uHorizonColor.value.set('#ddf4ff');
    }

    // Sombras do sol & blocos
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

    const castBlockShadows = wantShadows && preset.id !== 'low';
    for (let i = 0; i < layerInsts.length; i++) {
      layerInsts[i].receiveShadow = wantShadows;
      layerInsts[i].castShadow = castBlockShadows && i >= 2;
    }
  };

  let lastShadowTick = 0;

  return {
    groundInst,
    terrainInsts: layerInsts,
    setTerrainEnabled(enabled: boolean): void {
      terrainEnabled = enabled;
      layerInsts.forEach((inst) => { inst.visible = enabled; });
    },
    setTerrainStyle,
    applySettings,
    update(time: number, cameraPos: THREE.Vector3): void {
      if (sun.castShadow && Math.abs(time - lastShadowTick) > 0.01) {
        lastShadowTick = time;
        const texelSize = (shadowExtent * 2) / Math.max(256, currentShadowSize);
        const sx = Math.round(cameraPos.x / texelSize) * texelSize;
        const sz = Math.round(cameraPos.z / texelSize) * texelSize;
        sun.target.position.set(sx, 0, sz);
        sun.position.set(sx + sunPosition.x, sunPosition.y, sz + sunPosition.z);
        sun.target.updateMatrixWorld();
      }

      skyDome.position.copy(cameraPos);
      if (cloudsEnabled) {
        for (const cloud of clouds) {
          if (cloud.mesh.visible) {
            cloud.mesh.position.x = cloud.baseX + Math.sin(time * cloud.speed * 0.12) * 5.0;
          }
        }
      }
    },
    removeGroundBlockAt(worldX: number, worldZ: number): 'grass' | 'dirt' | 'stone' | null {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      const ck = cKey(gx, gz);
      const topGy = columnTopMap.get(ck);
      if (!terrainEnabled || topGy === undefined || topGy <= FOUNDATION_GY) return null; // Camada Fundação inquebrável!

      const key = vKey(gx, topGy, gz);
      const cell = voxelMap.get(key);
      if (!cell) return null;

      voxelMap.delete(key);
      if (cell.instIdx !== -1) {
        groundDummy.position.set(gx * BLOCK, -999, gz * BLOCK);
        groundDummy.scale.set(0, 0, 0);
        groundDummy.updateMatrix();
        layerInsts[cell.matIdx].setMatrixAt(cell.instIdx, groundDummy.matrix);
        layerInsts[cell.matIdx].instanceMatrix.needsUpdate = true;
      }

      // Revela vizinhos subterrâneos adjacentes agora expostos ao ar
      const neighbors: Array<[number, number, number]> = [
        [gx, topGy - 1, gz],
        [gx + 1, topGy, gz],
        [gx - 1, topGy, gz],
        [gx, topGy, gz + 1],
        [gx, topGy, gz - 1],
      ];
      let touched = false;
      for (const [nx, ny, nz] of neighbors) {
        const nb = voxelMap.get(vKey(nx, ny, nz));
        if (nb && nb.instIdx === -1) {
          revealVoxel(nb);
          touched = true;
        }
      }
      if (touched) {
        layerInsts.forEach((inst, idx) => {
          if (inst.count !== layerCounts[idx]) {
            inst.count = layerCounts[idx];
            inst.instanceMatrix.needsUpdate = true;
          }
        });
      }

      // Atualiza topo real da coluna em O(1)
      let nextTop = FOUNDATION_GY;
      for (let gy = topGy - 1; gy >= FOUNDATION_GY; gy--) {
        if (voxelMap.has(vKey(gx, gy, gz))) {
          nextTop = gy;
          break;
        }
      }
      columnTopMap.set(ck, nextTop);

      return cell.matIdx === 3 ? 'grass' : cell.matIdx === 2 ? 'dirt' : 'stone';
    },
    hasGroundAt(worldX: number, worldZ: number): boolean {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      return terrainEnabled && columnTopMap.has(cKey(gx, gz));
    },
    getGroundHeightAt(worldX: number, worldZ: number): number {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      const topGy = columnTopMap.get(cKey(gx, gz));
      return terrainEnabled && topGy !== undefined ? topGy * BLOCK : -12;
    },
    getNearbyTerrainColliders: (() => {
      const half = BLOCK * 0.5;
      const pool: ColliderBody[] = Array.from({ length: 9 }, () => ({
        position: new THREE.Vector3(),
        radius: half,
        blocks: 1,
        boxBounds: { minX: 0, maxX: 0, minZ: 0, maxZ: 0, topY: 0 },
        climbable: true,
        isStatic: true,
      }));
      const out: ColliderBody[] = [];

      return (worldX: number, worldZ: number, entityY = 0): ColliderBody[] => {
        const cx = Math.round(worldX / BLOCK);
        const cz = Math.round(worldZ / BLOCK);
        out.length = 0;
        if (!terrainEnabled) return out;
        let used = 0;
        for (let dx = -1; dx <= 1; dx++) {
          for (let dz = -1; dz <= 1; dz++) {
            const gx = cx + dx;
            const gz = cz + dz;
            const topGy = columnTopMap.get(cKey(gx, gz));
            if (topGy === undefined) continue;
            const topY = topGy * BLOCK;
            // Inclui também o bloco em que a entidade está pisando (até 0.25 abaixo dos pés).
            // Antes só entravam blocos acima dela; ao ficar na borda, com o centro fora do bloco, o suporte
            // aparecia e sumia a cada poucos frames (pop-up/queda) e o player tremia.
            if (topY > entityY - 0.25) {
              const wx = gx * BLOCK;
              const wz = gz * BLOCK;
              const item = pool[used++];
              item.position.set(wx, topY, wz);
              const b = item.boxBounds!;
              b.minX = wx - half;
              b.maxX = wx + half;
              b.minZ = wz - half;
              b.maxZ = wz + half;
              b.topY = topY;
              out.push(item);
            }
          }
        }
        return out;
      };
    })(),
  };
}
