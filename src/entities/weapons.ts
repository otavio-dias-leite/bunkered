import * as THREE from 'three';
import { addSmoothCartoonOutline, createMappedRoundedBox, loadArtTexture, type UVRect } from '../render/textureAtlas';

export type WeaponId = 'pistol' | 'emp_carbine' | 'pulse_shotgun';

export interface WeaponSpec {
  id: WeaponId;
  key: '1' | '2' | '3';
  label: string;
  cooldown: number;
  pellets: number;
  spread: number;
  projectileSpeed: number;
  projectileColor: string;
  recoilKick: number;
}

export const WEAPON_SPECS: Record<WeaponId, WeaponSpec> = {
  pistol: {
    id: 'pistol',
    key: '1',
    label: 'PISTOLA TÁTICA',
    cooldown: 0.22,
    pellets: 1,
    spread: 0.012,
    projectileSpeed: 46,
    projectileColor: '#ffd45c',
    recoilKick: 0.14,
  },
  emp_carbine: {
    id: 'emp_carbine',
    key: '2',
    label: 'CARABINA EMP',
    cooldown: 0.34,
    pellets: 1,
    spread: 0.006,
    projectileSpeed: 42,
    projectileColor: '#48eaff',
    recoilKick: 0.18,
  },
  pulse_shotgun: {
    id: 'pulse_shotgun',
    key: '3',
    label: 'ESCOPETA PULSO',
    cooldown: 0.64,
    pellets: 5,
    spread: 0.085,
    projectileSpeed: 36,
    projectileColor: '#ff8a3d',
    recoilKick: 0.32,
  },
};

export const WEAPON_ORDER: readonly WeaponId[] = ['pistol', 'emp_carbine', 'pulse_shotgun'];

function uniformFaces(rect: UVRect) {
  return { px: rect, nx: rect, py: rect, ny: rect, pz: rect, nz: rect };
}

let cachedTex: THREE.Texture | null = null;
function getWeaponTex(): THREE.Texture {
  if (!cachedTex) {
    cachedTex = loadArtTexture('/textures/emp_tool.png');
  }
  return cachedTex;
}

export interface WeaponModel {
  group: THREE.Group;
  muzzleAnchor: THREE.Object3D;
}

export function createWeaponMesh(id: WeaponId): WeaponModel {
  const group = new THREE.Group();
  const muzzleAnchor = new THREE.Object3D();
  const tex = getWeaponTex();
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.48,
    metalness: 0.22,
  });

  if (id === 'pistol') {
    const slide = new THREE.Mesh(
      createMappedRoundedBox(0.085, 0.09, 0.28, 0.02, 512, 512, uniformFaces({ x: 256, y: 384, w: 128, h: 128 })),
      mat,
    );
    slide.position.set(0, 0.02, 0.11);
    addSmoothCartoonOutline(slide, 0.009);

    const barrel = new THREE.Mesh(
      createMappedRoundedBox(0.05, 0.05, 0.12, 0.014, 512, 512, uniformFaces({ x: 256, y: 0, w: 256, h: 256 })),
      mat,
    );
    barrel.position.set(0, 0.025, 0.27);
    addSmoothCartoonOutline(barrel, 0.008);

    const grip = new THREE.Mesh(
      createMappedRoundedBox(0.072, 0.14, 0.085, 0.018, 512, 512, uniformFaces({ x: 256, y: 256, w: 128, h: 128 })),
      mat,
    );
    grip.position.set(0, -0.07, 0.01);
    grip.rotation.x = 0.25;
    addSmoothCartoonOutline(grip, 0.008);

    muzzleAnchor.position.set(0, 0.025, 0.34);
    group.add(slide, barrel, grip, muzzleAnchor);
  } else if (id === 'emp_carbine') {
    const body = new THREE.Mesh(
      createMappedRoundedBox(0.115, 0.135, 0.38, 0.025, 512, 512, uniformFaces({ x: 0, y: 0, w: 256, h: 256 })),
      mat,
    );
    body.position.set(0, 0, 0.12);
    addSmoothCartoonOutline(body, 0.011);

    const barrel = new THREE.Mesh(
      createMappedRoundedBox(0.07, 0.07, 0.22, 0.02, 512, 512, uniformFaces({ x: 256, y: 0, w: 256, h: 256 })),
      mat,
    );
    barrel.position.set(0, 0.02, 0.38);
    addSmoothCartoonOutline(barrel, 0.009);

    const coil = new THREE.Mesh(
      createMappedRoundedBox(0.125, 0.095, 0.095, 0.02, 512, 512, uniformFaces({ x: 0, y: 256, w: 256, h: 256 })),
      mat,
    );
    coil.position.set(0, 0.015, 0.26);
    addSmoothCartoonOutline(coil, 0.008);

    const coreMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#27cde3',
      emissiveIntensity: 1.3,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(
      createMappedRoundedBox(0.12, 0.068, 0.11, 0.018, 512, 512, uniformFaces({ x: 384, y: 256, w: 128, h: 256 })),
      coreMat,
    );
    core.position.set(0, 0.03, 0.11);

    const grip = new THREE.Mesh(
      createMappedRoundedBox(0.082, 0.135, 0.09, 0.02, 512, 512, uniformFaces({ x: 256, y: 256, w: 128, h: 128 })),
      mat,
    );
    grip.position.set(0, -0.09, -0.01);
    grip.rotation.x = 0.25;
    addSmoothCartoonOutline(grip, 0.009);

    muzzleAnchor.position.set(0, 0.02, 0.5);
    group.add(body, barrel, coil, core, grip, muzzleAnchor);
  } else {
    // Escopeta de Pulso
    const receiver = new THREE.Mesh(
      createMappedRoundedBox(0.13, 0.14, 0.36, 0.026, 512, 512, uniformFaces({ x: 384, y: 384, w: 128, h: 128 })),
      mat,
    );
    receiver.position.set(0, 0, 0.12);
    addSmoothCartoonOutline(receiver, 0.011);

    const upperBarrel = new THREE.Mesh(
      createMappedRoundedBox(0.085, 0.065, 0.32, 0.02, 512, 512, uniformFaces({ x: 256, y: 0, w: 256, h: 256 })),
      mat,
    );
    upperBarrel.position.set(0, 0.04, 0.4);
    addSmoothCartoonOutline(upperBarrel, 0.009);

    const lowerTube = new THREE.Mesh(
      createMappedRoundedBox(0.075, 0.055, 0.26, 0.02, 512, 512, uniformFaces({ x: 256, y: 384, w: 128, h: 128 })),
      mat,
    );
    lowerTube.position.set(0, -0.025, 0.36);
    addSmoothCartoonOutline(lowerTube, 0.008);

    const glowMat = new THREE.MeshStandardMaterial({
      color: '#ff9642',
      emissive: '#ff6a1a',
      emissiveIntensity: 1.35,
      roughness: 0.25,
    });
    const energyCell = new THREE.Mesh(
      createMappedRoundedBox(0.135, 0.06, 0.12, 0.016, 512, 512, uniformFaces({ x: 384, y: 384, w: 128, h: 128 })),
      glowMat,
    );
    energyCell.position.set(0, 0.02, 0.16);

    const grip = new THREE.Mesh(
      createMappedRoundedBox(0.088, 0.145, 0.095, 0.02, 512, 512, uniformFaces({ x: 256, y: 256, w: 128, h: 128 })),
      mat,
    );
    grip.position.set(0, -0.09, -0.01);
    grip.rotation.x = 0.28;
    addSmoothCartoonOutline(grip, 0.009);

    muzzleAnchor.position.set(0, 0.03, 0.57);
    group.add(receiver, upperBarrel, lowerTube, energyCell, grip, muzzleAnchor);
  }

  group.traverse((child) => {
    if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return { group, muzzleAnchor };
}
