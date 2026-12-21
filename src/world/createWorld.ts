import * as THREE from 'three';
import { loadArtTexture } from '../render/textureAtlas';
import { applyPlanetCurvature } from './planetCurvature';

export interface WorldHandles {
  update: (time: number, cameraPos: THREE.Vector3) => void;
}

function createStylizedSkyDome(sunDir: THREE.Vector3): THREE.Mesh {
  const geo = new THREE.SphereGeometry(145, 48, 32);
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

  // Skybox atmosférico + nuvens (sempre centrado na câmera, sem ponto cego)
  const skyDome = createStylizedSkyDome(sunPosition);
  skyDome.frustumCulled = false;
  scene.add(skyDome);
  scene.fog = new THREE.Fog('#d6f0ff', 55, 145);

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

  // Chão verde subdividido com curvatura planetária suave
  const groundGeo = new THREE.PlaneGeometry(140, 140, 64, 64);
  const groundMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture('/textures/grass_ground.png', { repeatX: 28, repeatY: 28 }),
    roughness: 0.92,
    metalness: 0.0,
  });
  applyPlanetCurvature(groundMat);
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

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
  };
}
