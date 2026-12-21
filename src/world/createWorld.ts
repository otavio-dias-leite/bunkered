import * as THREE from 'three';
import { loadArtTexture } from '../render/textureAtlas';

export interface WorldHandles {
  groundInst: THREE.InstancedMesh;
  update: (time: number, cameraPos: THREE.Vector3) => void;
  removeGroundBlockAt: (worldX: number, worldZ: number) => boolean;
  hasGroundAt: (worldX: number, worldZ: number) => boolean;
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

  // Chão baseado em quadrados 1x1x1 (BLOCK = 0.54m) com 45 camadas de profundidade
  const BLOCK = 0.54;
  const GRID_HALF = 14;
  const GRID_SPAN = GRID_HALF * 2 + 1;
  const DEPTH_LAYERS = 45;
  const groundBlockGeo = new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK);
  const groundBlockMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture('/textures/grass_ground.png', { repeatX: 1, repeatY: 1 }),
    roughness: 0.9,
    metalness: 0.0,
  });
  const groundInst = new THREE.InstancedMesh(
    groundBlockGeo,
    groundBlockMat,
    GRID_SPAN * GRID_SPAN * DEPTH_LAYERS,
  );
  groundInst.receiveShadow = true;
  const groundDummy = new THREE.Object3D();
  const groundRemoved = new Set<string>();
  const groundIndexMap = new Map<string, number>();

  let gIdx = 0;
  for (let layer = 0; layer < DEPTH_LAYERS; layer++) {
    const y = -BLOCK * (layer + 0.5);
    for (let gx = -GRID_HALF; gx <= GRID_HALF; gx++) {
      for (let gz = -GRID_HALF; gz <= GRID_HALF; gz++) {
        groundDummy.position.set(gx * BLOCK, y, gz * BLOCK);
        groundDummy.rotation.set(0, 0, 0);
        groundDummy.scale.set(1, 1, 1);
        groundDummy.updateMatrix();
        groundInst.setMatrixAt(gIdx, groundDummy.matrix);
        groundIndexMap.set(`${gx},${layer},${gz}`, gIdx);
        gIdx++;
      }
    }
  }
  groundInst.instanceMatrix.needsUpdate = true;
  scene.add(groundInst);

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
      const key = `${gx},0,${gz}`;
      if (groundRemoved.has(key)) return false;
      const idx = groundIndexMap.get(key);
      if (idx === undefined) return false;
      groundRemoved.add(key);
      groundDummy.position.set(gx * BLOCK, -999, gz * BLOCK);
      groundDummy.scale.set(0, 0, 0);
      groundDummy.updateMatrix();
      groundInst.setMatrixAt(idx, groundDummy.matrix);
      groundInst.instanceMatrix.needsUpdate = true;
      return true;
    },
    hasGroundAt(worldX: number, worldZ: number): boolean {
      const gx = Math.round(worldX / BLOCK);
      const gz = Math.round(worldZ / BLOCK);
      const key = `${gx},0,${gz}`;
      return groundIndexMap.has(key) && !groundRemoved.has(key);
    },
  };
}
