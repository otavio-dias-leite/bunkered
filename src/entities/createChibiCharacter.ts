import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  addSmoothCartoonOutline,
  createMappedRoundedBox,
  loadArtTexture,
  type BoxFaceUVs,
  type UVRect,
} from '../render/textureAtlas';
import { createWeaponMesh, type WeaponId, type WeaponModel } from './weapons';
import { applyPlanetCurvature } from '../world/planetCurvature';
import {
  getHatOption,
  getJacketOption,
  getSkinOption,
  type CharacterAppearance,
  type HairId,
  type HatId,
  type JacketId,
  type SkinId,
} from './characterCatalog';

export type FaceExpression = 'normal' | 'happy' | 'angry' | 'surprised' | 'wink';

export interface ChibiCharacter {
  root: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  headGroup: THREE.Group;
  handMount: THREE.Group;
  setBodyVisible: (visible: boolean) => void;
  setWeapon: (id: WeaponId | 'none' | null) => void;
  hasWeapon: () => boolean;
  setJacketEquipped: (equipped: boolean) => void;
  setHairEquipped: (equipped: boolean) => void;
  setHatEquipped: (equipped: boolean) => void;
  setJacketStyle: (jacketId: JacketId) => void;
  setHatStyle: (hatId: HatId) => void;
  setHairStyle: (hairId: HairId, hairColor?: string) => void;
  setHairColor: (hex: string) => void;
  setSkinPreset: (skinId: SkinId) => void;
  applyAppearance: (appearance: Partial<CharacterAppearance>) => void;
  setExpression: (expr: FaceExpression) => void;
  setEyeColor: (hex: string) => void;
  setSkinColor: (hex: string) => void;
  setAiming: (aiming: boolean) => void;
  setAimPitch: (pitch: number) => void;
  setLookTwist: (twistYaw: number) => void;
  setClimbing: (climbing: boolean) => void;
  setCarrying: (carrying: boolean) => void;
  setCrouching: (crouching: boolean) => void;
  triggerRecoil: (amount: number) => void;
  triggerPunch: () => void;
  getMuzzleWorldPosition: (out: THREE.Vector3) => THREE.Vector3;
  getMuzzleWorldDirection: (out: THREE.Vector3) => THREE.Vector3;
  updateAnimation: (time: number, speedRatio: number, isGrounded: boolean, dt: number) => void;
}

export interface ChibiOptions {
  variant: 'player' | 'npc' | 'civilian';
  initialWeapon?: WeaponId | 'none' | null;
  appearance?: Partial<CharacterAppearance>;
}

const ATLAS_SIZE = 1024;

function cell(col: number, row: number): UVRect {
  return { x: col * 128, y: row * 128, w: 128, h: 128 };
}

function rowFaces(row: number): BoxFaceUVs {
  return {
    pz: cell(0, row),
    nz: cell(1, row),
    px: cell(2, row),
    nx: cell(3, row),
    py: cell(4, row),
    ny: cell(5, row),
  };
}

function uniformFaces(rect: UVRect): BoxFaceUVs {
  return { px: rect, nx: rect, py: rect, ny: rect, pz: rect, nz: rect };
}

function enableShadows(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

// Proporção "Chibi de 3 Bolas" (3 cabeças de altura ~ 1.62m):
// - Bola 1 (Pernas + Botas): 0.00m .. 0.54m (0.54m)
// - Bola 2 (Tronco + Cinto): 0.54m .. 1.06m (0.52m)
// - Bola 3 (Cabeça + Cabelo): 1.06m .. 1.62m (0.56m)
const HEAD_BASE_Y = 1.35;

export function createChibiCharacter(options: ChibiOptions): ChibiCharacter {
  const isNpc = options.variant === 'npc';
  const isCivilian = options.variant === 'civilian';
  const root = new THREE.Group();

  const atlasUrl = isNpc
    ? '/assets/skins/police-warden.svg'
    : isCivilian
      ? '/assets/skins/civilian-engineer.svg'
      : '/assets/skins/player-survivor.svg';
  const atlasTex = loadArtTexture(atlasUrl);
  const mat = new THREE.MeshStandardMaterial({
    map: atlasTex,
    roughness: 0.72,
    metalness: 0.05,
  });
  applyPlanetCurvature(mat);

  // Pivô da parte superior (cintura y = 0.54) para inclinar torso + cabeça + braços ao mirar
  const upperBody = new THREE.Group();
  upperBody.position.y = 0.54;
  root.add(upperBody);

  // === BOLA 3: CABEÇA PROPORCIONAL (relativa ao upperBody) ===
  const headGroup = new THREE.Group();
  headGroup.position.y = HEAD_BASE_Y - 0.54;

  // A textura da expressão contém pele, olhos e boca. O shader aplica tom de pele
  // preservando o branco dos olhos, contornos escuros e cor personalizada das pupilas.
  const eyeTint = new THREE.Color('#11131a');
  const faceSkinTint = new THREE.Color('#ffffff');
  const faceExprMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture('/textures/expr_normal.png'),
    color: '#ffffff',
    roughness: 0.72,
    metalness: 0.05,
  });
  faceExprMat.onBeforeCompile = (shader) => {
    shader.uniforms.uEyeTint = { value: eyeTint };
    shader.uniforms.uFaceSkinTint = { value: faceSkinTint };
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      uniform vec3 uEyeTint;
      uniform vec3 uFaceSkinTint;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      vec2 eyeUv = vMapUv;
      float leftEye = 1.0 - smoothstep(0.105, 0.19,
        length((eyeUv - vec2(0.31, 0.58)) * vec2(1.0, 1.45)));
      float rightEye = 1.0 - smoothstep(0.105, 0.19,
        length((eyeUv - vec2(0.69, 0.58)) * vec2(1.0, 1.45)));
      float eyeRegion = max(leftEye, rightEye);
      float sourceLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
      float darkInk = 1.0 - smoothstep(0.12, 0.38, sourceLuma);
      float whiteSclera = smoothstep(0.84, 0.94, min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) * eyeRegion;
      float skinMask = (1.0 - darkInk) * (1.0 - whiteSclera);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uFaceSkinTint, skinMask);
      float eyeMask = eyeRegion * darkInk;
      diffuseColor.rgb = mix(diffuseColor.rgb, uEyeTint, eyeMask);`,
    );
  };
  faceExprMat.customProgramCacheKey = () => 'otv-eye-tint-v2';
  applyPlanetCurvature(faceExprMat);

  const headGeo = createMappedRoundedBox(0.60, 0.60, 0.60, 0.065, ATLAS_SIZE, ATLAS_SIZE, {
    pz: { x: 0, y: 0, w: ATLAS_SIZE, h: ATLAS_SIZE },
    px: cell(1, 0),
    nx: cell(2, 0),
    nz: cell(3, 0),
    py: cell(4, 0),
    ny: cell(5, 0),
  });
  // Slot de material estilo Blender: face +Z (4) usa textura de expressão separada; demais faces usam a skin
  const headCube = new THREE.Mesh(headGeo, [mat, mat, mat, mat, faceExprMat, mat]);
  addSmoothCartoonOutline(headCube, 0.021);
  headGroup.add(headCube);

  const leftEar = new THREE.Mesh(
    createMappedRoundedBox(
      0.08,
      0.16,
      0.11,
      0.03,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(6, 0)),
    ),
    mat,
  );
  leftEar.position.set(0.31, -0.04, 0.01);
  addSmoothCartoonOutline(leftEar, 0.013);

  const rightEar = new THREE.Mesh(
    createMappedRoundedBox(
      0.08,
      0.16,
      0.11,
      0.03,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(7, 0)),
    ),
    mat,
  );
  rightEar.position.set(-0.31, -0.04, 0.01);
  addSmoothCartoonOutline(rightEar, 0.013);
  headGroup.add(leftEar, rightEar);

  const makeStyleMat = (
    color: string,
    roughness = 0.72,
    metalness = 0.08,
    emissive?: string,
  ): THREE.MeshStandardMaterial => {
    const m = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      emissive: emissive ? new THREE.Color(emissive) : new THREE.Color('#000000'),
      emissiveIntensity: emissive ? 0.65 : 0,
    });
    applyPlanetCurvature(m);
    return m;
  };

  const addOutlinedMesh = (
    parent: THREE.Object3D,
    geo: THREE.BufferGeometry,
    material: THREE.Material,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    outline = 0.014,
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    if (outline > 0) addSmoothCartoonOutline(mesh, outline);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // Acessórios externos de cabeça (Cabelo e Chapéu/Boné — modulares!)
  const hairGroup = new THREE.Group();
  const hairTopGroup = new THREE.Group();
  const hairLowerGroup = new THREE.Group();
  hairGroup.add(hairTopGroup, hairLowerGroup);
  const hatGroup = new THREE.Group();
  headGroup.add(hairGroup, hatGroup);

  let isFirstPersonView = false;
  let currentHairId: HairId = 'classico';
  let currentHairColor = '#593625';
  let currentHatId: HatId = isNpc ? 'bone_tatico' : 'none';
  let currentJacketId: JacketId = isNpc
    ? 'colete_tatico'
    : isCivilian
      ? 'none'
      : 'vermelha_sobrevivente';

  const syncHeadLayering = (): void => {
    const hasHat = currentHatId !== 'none';
    hatGroup.visible = hasHat;
    if (currentHairId === 'careca') {
      hairGroup.visible = false;
      return;
    }
    hairGroup.visible = true;
    // Chapéus abertos (coroa e visor) mostram o topo do cabelo; chapéus fechados ocultam só o volume superior.
    const openCrownHat = currentHatId === 'coroa' || currentHatId === 'visor_cyber';
    hairTopGroup.visible = !hasHat || openCrownHat;
    hairLowerGroup.visible = true;
  };

  const rebuildHair = (hairId: HairId, colorHex: string): void => {
    currentHairId = hairId;
    currentHairColor = colorHex;
    hairTopGroup.clear();
    hairLowerGroup.clear();
    if (hairId === 'careca') {
      syncHeadLayering();
      return;
    }

    const hMat = makeStyleMat(colorHex, 0.78, 0.04);
    const bandMat = makeStyleMat('#e5b84b', 0.55, 0.15);

    // Base traseira e franja leve
    if (hairId === 'classico') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.66, 0.14, 0.62, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.016);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.65, 0.34, 0.14, 3, 0.045), hMat, [0, 0.08, -0.27], [0, 0, 0], 0.015);
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.24, 0.13, 0.24, 3, 0.045), hMat, [-0.12, 0.34, 0.06], [0, 0, 0.18], 0.013);
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.20, 0.11, 0.20, 3, 0.04), hMat, [0.14, 0.33, -0.04], [0, 0, -0.16], 0.013);
    } else if (hairId === 'moicano') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.16, 0.26, 0.58, 3, 0.04), hMat, [0, 0.36, -0.02], [0, 0, 0], 0.015);
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.14, 0.2, 0.18, 2, 0.03), hMat, [0, 0.44, 0.16], [0.22, 0, 0], 0.013);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.16, 0.28, 0.14, 2, 0.03), hMat, [0, 0.14, -0.28], [0, 0, 0], 0.013);
    } else if (hairId === 'afro') {
      addOutlinedMesh(hairTopGroup, new THREE.SphereGeometry(0.44, 16, 14), hMat, [0, 0.24, -0.04], [0, 0, 0], 0.017);
      addOutlinedMesh(hairLowerGroup, new THREE.SphereGeometry(0.24, 12, 10), hMat, [-0.26, 0.14, -0.08], [0, 0, 0], 0.013);
      addOutlinedMesh(hairLowerGroup, new THREE.SphereGeometry(0.24, 12, 10), hMat, [0.26, 0.14, -0.08], [0, 0, 0], 0.013);
    } else if (hairId === 'longo') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.67, 0.15, 0.64, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.016);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.66, 0.64, 0.16, 3, 0.05), hMat, [0, -0.05, -0.27], [0, 0, 0], 0.016);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.12, 0.48, 0.22, 2, 0.035), hMat, [0.31, -0.02, -0.06], [0, 0, -0.05], 0.013);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.12, 0.48, 0.22, 2, 0.035), hMat, [-0.31, -0.02, -0.06], [0, 0, 0.05], 0.013);
    } else if (hairId === 'coque') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.64, 0.14, 0.61, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.015);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.63, 0.26, 0.12, 2, 0.04), hMat, [0, 0.11, -0.27], [0, 0, 0], 0.013);
      addOutlinedMesh(hairTopGroup, new THREE.CylinderGeometry(0.13, 0.13, 0.06, 12), bandMat, [0, 0.34, -0.08], [0, 0, 0], 0.01);
      addOutlinedMesh(hairTopGroup, new THREE.SphereGeometry(0.17, 14, 12), hMat, [0, 0.44, -0.08], [0, 0, 0], 0.015);
    } else if (hairId === 'maria_chiquinha') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.65, 0.14, 0.62, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.015);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.64, 0.26, 0.13, 2, 0.04), hMat, [0, 0.10, -0.27], [0, 0, 0], 0.013);
      addOutlinedMesh(hairLowerGroup, new THREE.SphereGeometry(0.17, 12, 10), hMat, [0.39, 0.14, -0.06], [0, 0, 0], 0.014);
      addOutlinedMesh(hairLowerGroup, new THREE.SphereGeometry(0.17, 12, 10), hMat, [-0.39, 0.14, -0.06], [0, 0, 0], 0.014);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.13, 0.26, 0.13, 2, 0.04), hMat, [0.40, -0.04, -0.06], [0, 0, -0.14], 0.012);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.13, 0.26, 0.13, 2, 0.04), hMat, [-0.40, -0.04, -0.06], [0, 0, 0.14], 0.012);
    } else if (hairId === 'franja_emo') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.67, 0.15, 0.64, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.016);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.65, 0.36, 0.14, 2, 0.04), hMat, [0, 0.08, -0.27], [0, 0, 0], 0.014);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.36, 0.18, 0.10, 2, 0.03), hMat, [-0.15, 0.18, 0.30], [0, 0, -0.26], 0.012);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.12, 0.34, 0.16, 2, 0.03), hMat, [-0.30, 0.06, 0.08], [0, 0, 0.06], 0.012);
    } else if (hairId === 'espetado') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.64, 0.12, 0.60, 3, 0.04), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.015);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.62, 0.28, 0.13, 2, 0.04), hMat, [0, 0.10, -0.27], [0, 0, 0], 0.013);
      const spikes: Array<[[number, number, number], [number, number, number]]> = [
        [[0, 0.42, 0.08], [0.22, 0, 0]],
        [[-0.18, 0.39, 0.02], [0.1, 0, 0.36]],
        [[0.18, 0.39, 0.02], [0.1, 0, -0.36]],
        [[-0.12, 0.40, -0.15], [-0.24, 0, 0.2]],
        [[0.12, 0.40, -0.15], [-0.24, 0, -0.2]],
      ];
      for (const [pos, rot] of spikes) {
        addOutlinedMesh(hairTopGroup, new THREE.ConeGeometry(0.11, 0.26, 6), hMat, pos, rot, 0.012);
      }
    } else if (hairId === 'bob') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.68, 0.15, 0.65, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.016);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.68, 0.42, 0.15, 3, 0.045), hMat, [0, 0.04, -0.27], [0, 0, 0], 0.015);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.11, 0.36, 0.34, 2, 0.04), hMat, [0.32, 0.05, -0.06], [0, 0, 0], 0.013);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.11, 0.36, 0.34, 2, 0.04), hMat, [-0.32, 0.05, -0.06], [0, 0, 0], 0.013);
      addOutlinedMesh(hairLowerGroup, new RoundedBoxGeometry(0.54, 0.10, 0.08, 2, 0.025), hMat, [0, 0.22, 0.30], [0, 0, 0], 0.011);
    } else if (hairId === 'trancas') {
      addOutlinedMesh(hairTopGroup, new RoundedBoxGeometry(0.65, 0.14, 0.61, 3, 0.05), hMat, [0, 0.26, -0.01], [0, 0, 0], 0.015);
      for (let i = -2; i <= 2; i++) {
        addOutlinedMesh(hairLowerGroup, new THREE.CylinderGeometry(0.052, 0.042, 0.56, 8), hMat, [i * 0.125, -0.02, -0.29], [0.08, 0, 0], 0.011);
      }
      addOutlinedMesh(hairLowerGroup, new THREE.CylinderGeometry(0.05, 0.04, 0.42, 8), hMat, [0.31, -0.02, 0.0], [0, 0, -0.08], 0.011);
      addOutlinedMesh(hairLowerGroup, new THREE.CylinderGeometry(0.05, 0.04, 0.42, 8), hMat, [-0.31, -0.02, 0.0], [0, 0, 0.08], 0.011);
    }

    syncHeadLayering();
    if (isFirstPersonView) {
      hairGroup.traverse((c) => c.layers.set(1));
    }
  };

  const rebuildHat = (hatId: HatId): void => {
    currentHatId = hatId;
    hatGroup.clear();
    if (hatId === 'none') {
      syncHeadLayering();
      return;
    }

    const spec = getHatOption(hatId);
    const pMat = makeStyleMat(spec.primaryColor, 0.68, 0.1);
    const sMat = makeStyleMat(spec.secondaryColor, 0.72, 0.1);
    const aMat = makeStyleMat(
      spec.accentColor,
      hatId === 'coroa' ? 0.28 : 0.45,
      hatId === 'coroa' ? 0.65 : 0.2,
      hatId === 'visor_cyber' ? '#259eb0' : undefined,
    );

    if (hatId === 'bone_tatico') {
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.68, 0.20, 0.64, 3, 0.05), pMat, [0, 0.27, -0.01], [0, 0, 0], 0.017);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.58, 0.06, 0.24, 2, 0.025), sMat, [0, 0.19, 0.35], [0.05, 0, 0], 0.013);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.14, 0.12, 0.05, 2, 0.018), aMat, [0, 0.29, 0.32], [0, 0, 0], 0.01);
    } else if (hatId === 'capacete_bunker') {
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.39, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), pMat, [0, 0.19, 0], [0, 0, 0], 0.017);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.41, 0.43, 0.07, 16), sMat, [0, 0.20, 0], [0, 0, 0], 0.013);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.42, 0.09, 0.08, 2, 0.02), aMat, [0, 0.28, 0.34], [0, 0, 0], 0.011);
    } else if (hatId === 'gorro') {
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.36, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), pMat, [0, 0.20, -0.01], [0, 0, 0], 0.016);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.68, 0.11, 0.66, 3, 0.045), sMat, [0, 0.21, -0.01], [0, 0, 0], 0.014);
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.095, 10, 10), aMat, [0, 0.56, -0.02], [0, 0, 0], 0.012);
    } else if (hatId === 'cartola') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.46, 0.46, 0.05, 18), sMat, [0, 0.28, 0], [0, 0, 0], 0.014);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.28, 0.26, 0.42, 16), pMat, [0, 0.50, 0], [0, 0, 0], 0.016);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.275, 0.275, 0.08, 16), aMat, [0, 0.34, 0], [0, 0, 0], 0.01);
    } else if (hatId === 'cowboy') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.54, 0.56, 0.05, 18), pMat, [0, 0.26, 0], [0.06, 0, 0], 0.014);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.44, 0.24, 0.48, 3, 0.06), pMat, [0, 0.37, -0.01], [0, 0, 0], 0.015);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.47, 0.06, 0.50, 2, 0.02), aMat, [0, 0.29, -0.01], [0, 0, 0], 0.01);
    } else if (hatId === 'chef') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.32, 0.33, 0.16, 16), sMat, [0, 0.30, 0], [0, 0, 0], 0.014);
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.26, 14, 12), pMat, [0, 0.48, 0], [0, 0, 0], 0.015);
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.18, 12, 10), pMat, [-0.15, 0.46, 0.04], [0, 0, 0], 0.012);
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.18, 12, 10), pMat, [0.15, 0.46, -0.04], [0, 0, 0], 0.012);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.335, 0.335, 0.04, 16), aMat, [0, 0.24, 0], [0, 0, 0], 0.008);
    } else if (hatId === 'boina') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.42, 0.34, 0.14, 16), pMat, [0.05, 0.32, -0.02], [0.08, 0, -0.22], 0.016);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8), sMat, [0.08, 0.41, -0.02], [0, 0, -0.22], 0.008);
      addOutlinedMesh(hatGroup, new THREE.SphereGeometry(0.055, 10, 8), aMat, [-0.18, 0.30, 0.28], [0, 0, 0], 0.009);
    } else if (hatId === 'coroa') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.31, 0.29, 0.14, 12), pMat, [0, 0.36, 0], [0, 0, 0], 0.014);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        addOutlinedMesh(hatGroup, new THREE.ConeGeometry(0.075, 0.16, 4), pMat, [Math.sin(ang) * 0.26, 0.49, Math.cos(ang) * 0.26], [0, ang, 0], 0.01);
      }
      addOutlinedMesh(hatGroup, new THREE.OctahedronGeometry(0.065), aMat, [0, 0.37, 0.31], [0, 0, 0], 0.008);
    } else if (hatId === 'visor_cyber') {
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.68, 0.10, 0.64, 2, 0.03), pMat, [0, 0.14, 0], [0, 0, 0], 0.013);
      addOutlinedMesh(hatGroup, new RoundedBoxGeometry(0.58, 0.16, 0.10, 2, 0.03), aMat, [0, 0.08, 0.33], [0, 0, 0], 0.012);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.025, 0.025, 0.22, 8), sMat, [0.35, 0.24, 0.04], [0, 0, -0.15], 0.008);
    } else if (hatId === 'palha') {
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.60, 0.64, 0.05, 20), pMat, [0, 0.26, 0], [0.03, 0, 0], 0.015);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.30, 0.35, 0.20, 16), sMat, [0, 0.37, 0], [0, 0, 0], 0.015);
      addOutlinedMesh(hatGroup, new THREE.CylinderGeometry(0.355, 0.36, 0.06, 16), aMat, [0, 0.30, 0], [0, 0, 0], 0.01);
    }

    syncHeadLayering();
    if (isFirstPersonView) {
      hatGroup.traverse((c) => c.layers.set(1));
    }
  };

  upperBody.add(headGroup);

  // === BOLA 2: TRONCO + ROUPAS 3D MODULARES (10+ Jaquetas, Cinto, Mochila) ===
  const torso = new THREE.Mesh(
    createMappedRoundedBox(0.46, 0.5, 0.27, 0.05, ATLAS_SIZE, ATLAS_SIZE, rowFaces(1)),
    mat,
  );
  torso.position.y = 0.8 - 0.54;
  addSmoothCartoonOutline(torso, 0.018);
  upperBody.add(torso);

  const jacketTorsoGroup = new THREE.Group();
  upperBody.add(jacketTorsoGroup);
  const jacketParts: THREE.Object3D[] = [jacketTorsoGroup];
  const fpHiddenBackParts: THREE.Object3D[] = [];

  // Cinto e acessórios base da variante
  if (!isCivilian) {
    const belt3D = new THREE.Mesh(
      createMappedRoundedBox(0.5, 0.09, 0.31, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(isNpc ? 5 : 4, isNpc ? 1 : 7))),
      mat,
    );
    belt3D.position.set(0, 0.59 - 0.54, 0);
    addSmoothCartoonOutline(belt3D, 0.013);
    upperBody.add(belt3D);

    if (!isNpc) {
      const buckle3D = new THREE.Mesh(
        createMappedRoundedBox(0.1, 0.08, 0.04, 0.015, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 7))),
        mat,
      );
      buckle3D.position.set(0, 0.59 - 0.54, 0.16);
      upperBody.add(buckle3D);
    }
  }

  // === BRAÇOS EM PARTES (Manga 3D modular + Antebraço/Luva 3D) ===
  const leftArm = new THREE.Group();
  leftArm.position.set(0.30, 0.99 - 0.54, 0);
  const leftSleeveGroup = new THREE.Group();
  leftArm.add(leftSleeveGroup);
  jacketParts.push(leftSleeveGroup);

  const leftArmMesh = new THREE.Mesh(
    createMappedRoundedBox(0.16, 0.44, 0.16, 0.045, ATLAS_SIZE, ATLAS_SIZE, rowFaces(3)),
    mat,
  );
  leftArmMesh.position.y = -0.2;
  addSmoothCartoonOutline(leftArmMesh, 0.014);
  leftArm.add(leftArmMesh);
  upperBody.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(-0.30, 0.99 - 0.54, 0);
  const rightSleeveGroup = new THREE.Group();
  rightArm.add(rightSleeveGroup);
  jacketParts.push(rightSleeveGroup);

  const rightArmMesh = new THREE.Mesh(
    createMappedRoundedBox(0.16, 0.44, 0.16, 0.045, ATLAS_SIZE, ATLAS_SIZE, rowFaces(2)),
    mat,
  );
  rightArmMesh.position.y = -0.2;
  addSmoothCartoonOutline(rightArmMesh, 0.014);
  rightArm.add(rightArmMesh);

  const rebuildJacket = (jacketId: JacketId): void => {
    currentJacketId = jacketId;
    jacketTorsoGroup.clear();
    leftSleeveGroup.clear();
    rightSleeveGroup.clear();
    fpHiddenBackParts.length = 0;

    if (jacketId === 'none') {
      jacketTorsoGroup.visible = false;
      leftSleeveGroup.visible = false;
      rightSleeveGroup.visible = false;
      return;
    }

    jacketTorsoGroup.visible = true;
    leftSleeveGroup.visible = true;
    rightSleeveGroup.visible = true;

    const spec = getJacketOption(jacketId);
    const pMat = makeStyleMat(spec.primaryColor, 0.72, 0.08);
    const sMat = makeStyleMat(spec.secondaryColor, 0.78, 0.08);
    const tMat = makeStyleMat(spec.trimColor, 0.48, 0.2, spec.emissive);

    const addSleeves = (length = 0.27, withCuff = true): void => {
      for (const group of [leftSleeveGroup, rightSleeveGroup]) {
        addOutlinedMesh(group, new RoundedBoxGeometry(0.215, length, 0.215, 2, 0.042), pMat, [0, -length * 0.42, 0], [0, 0, 0], 0.013);
        if (withCuff) {
          addOutlinedMesh(group, new RoundedBoxGeometry(0.19, 0.06, 0.19, 2, 0.02), tMat, [0, -length * 0.88, 0], [0, 0, 0], 0.011);
        }
      }
    };

    const addOpenFrontShell = (coatHeight = 0.52, yCenter = 0.26): void => {
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.19, coatHeight, 0.085, 2, 0.03), pMat, [0.165, yCenter, 0.135], [0, 0, 0], 0.013);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.19, coatHeight, 0.085, 2, 0.03), pMat, [-0.165, yCenter, 0.135], [0, 0, 0], 0.013);
      const back = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.54, coatHeight, 0.08, 2, 0.03), pMat, [0, yCenter, -0.14], [0, 0, 0], 0.013);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.065, coatHeight, 0.29, 2, 0.025), pMat, [0.24, yCenter, 0], [0, 0, 0], 0.013);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.065, coatHeight, 0.29, 2, 0.025), pMat, [-0.24, yCenter, 0], [0, 0, 0], 0.013);
      fpHiddenBackParts.push(back);
    };

    if (jacketId === 'vermelha_sobrevivente') {
      addOpenFrontShell(0.52, 0.26);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.42, 0.09, 0.26, 2, 0.03), sMat, [0, 0.52, -0.02], [0, 0, 0], 0.012);
      const pack = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.36, 0.38, 0.17, 2, 0.04), sMat, [0, 0.28, -0.23], [0, 0, 0], 0.015);
      const pocket = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.28, 0.18, 0.07, 2, 0.025), tMat, [0, 0.20, -0.32], [0, 0, 0], 0.012);
      fpHiddenBackParts.push(pack, pocket);
      addSleeves(0.27, true);
    } else if (jacketId === 'colete_tatico') {
      const vest = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.52, 0.40, 0.33, 2, 0.04), pMat, [0, 0.28, 0], [0, 0, 0], 0.015);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.14, 0.12, 0.05, 2, 0.015), sMat, [-0.14, 0.18, 0.18], [0, 0, 0], 0.01);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.14, 0.12, 0.05, 2, 0.015), sMat, [0.14, 0.18, 0.18], [0, 0, 0], 0.01);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.09, 0.09, 0.04, 2, 0.015), tMat, [0.14, 0.36, 0.175], [0, 0, 0], 0.009);
      fpHiddenBackParts.push(vest);
      addSleeves(0.22, false);
    } else if (jacketId === 'jaleco_medico') {
      addOpenFrontShell(0.62, 0.21);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.10, 0.11, 0.04, 2, 0.012), tMat, [0.16, 0.34, 0.185], [0, 0, 0], 0.009);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.14, 0.10, 0.03, 2, 0.01), sMat, [-0.16, 0.10, 0.185], [0, 0, 0], 0.008);
      addSleeves(0.32, true);
    } else if (jacketId === 'couro_motociclista') {
      addOpenFrontShell(0.50, 0.27);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.13, 0.20, 0.04, 2, 0.015), sMat, [0.14, 0.42, 0.18], [0, 0, -0.25], 0.01);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.13, 0.20, 0.04, 2, 0.015), sMat, [-0.14, 0.42, 0.18], [0, 0, 0.25], 0.01);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.035, 0.36, 0.03, 1, 0.008), tMat, [-0.07, 0.25, 0.185], [0, 0, 0], 0.006);
      addSleeves(0.30, true);
    } else if (jacketId === 'bomber_oliva') {
      const body = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.54, 0.48, 0.34, 3, 0.055), pMat, [0, 0.27, 0], [0, 0, 0], 0.015);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.51, 0.07, 0.32, 2, 0.02), sMat, [0, 0.04, 0], [0, 0, 0], 0.011);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.12, 0.08, 0.04, 2, 0.012), tMat, [-0.15, 0.36, 0.18], [0, 0, 0], 0.009);
      fpHiddenBackParts.push(body);
      addSleeves(0.28, true);
    } else if (jacketId === 'parka_neve') {
      const body = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.57, 0.56, 0.36, 3, 0.065), pMat, [0, 0.24, 0], [0, 0, 0], 0.016);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.52, 0.12, 0.34, 3, 0.05), tMat, [0, 0.51, -0.02], [0, 0, 0], 0.013);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.07, 0.48, 0.04, 2, 0.015), sMat, [0, 0.24, 0.185], [0, 0, 0], 0.009);
      fpHiddenBackParts.push(body);
      addSleeves(0.31, true);
    } else if (jacketId === 'blazer_executivo') {
      addOpenFrontShell(0.54, 0.25);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.07, 0.26, 0.03, 1, 0.01), tMat, [0, 0.31, 0.155], [0, 0, 0], 0.008);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.11, 0.22, 0.035, 2, 0.012), sMat, [0.11, 0.40, 0.18], [0, 0, -0.18], 0.009);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.11, 0.22, 0.035, 2, 0.012), sMat, [-0.11, 0.40, 0.18], [0, 0, 0.18], 0.009);
      addSleeves(0.30, true);
    } else if (jacketId === 'avental_chef') {
      const coat = addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.52, 0.50, 0.32, 3, 0.045), pMat, [0, 0.26, 0], [0, 0, 0], 0.014);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.46, 0.28, 0.05, 2, 0.02), sMat, [0, 0.06, 0.165], [0, 0, 0], 0.011);
      for (const yBtn of [0.38, 0.28, 0.18]) {
        addOutlinedMesh(jacketTorsoGroup, new THREE.SphereGeometry(0.024, 8, 6), tMat, [-0.08, yBtn, 0.175], [0, 0, 0], 0);
        addOutlinedMesh(jacketTorsoGroup, new THREE.SphereGeometry(0.024, 8, 6), tMat, [0.08, yBtn, 0.175], [0, 0, 0], 0);
      }
      fpHiddenBackParts.push(coat);
      addSleeves(0.24, false);
    } else if (jacketId === 'neon_cyber') {
      addOpenFrontShell(0.52, 0.26);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.50, 0.14, 0.30, 2, 0.035), sMat, [0, 0.52, -0.02], [0, 0, 0], 0.013);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.52, 0.04, 0.32, 2, 0.01), tMat, [0, 0.54, -0.02], [0, 0, 0], 0.008);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.04, 0.42, 0.04, 1, 0.01), tMat, [0.19, 0.26, 0.185], [0, 0, 0], 0.007);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.04, 0.42, 0.04, 1, 0.01), tMat, [-0.19, 0.26, 0.185], [0, 0, 0], 0.007);
      addSleeves(0.29, true);
    } else if (jacketId === 'capa_explorador') {
      const poncho = addOutlinedMesh(jacketTorsoGroup, new THREE.CylinderGeometry(0.26, 0.44, 0.42, 12), pMat, [0, 0.30, 0], [0, 0, 0], 0.016);
      addOutlinedMesh(jacketTorsoGroup, new THREE.CylinderGeometry(0.42, 0.45, 0.07, 12), tMat, [0, 0.11, 0], [0, 0, 0], 0.011);
      addOutlinedMesh(jacketTorsoGroup, new RoundedBoxGeometry(0.46, 0.54, 0.06, 2, 0.025), sMat, [0, 0.24, -0.22], [0.16, 0, 0], 0.013);
      fpHiddenBackParts.push(poncho);
      addSleeves(0.18, false);
    }

    if (isFirstPersonView) {
      for (const part of fpHiddenBackParts) {
        part.traverse((c) => c.layers.set(1));
      }
    }
  };

  rebuildHair(currentHairId, currentHairColor);
  rebuildHat(currentHatId);
  rebuildJacket(currentJacketId);

  const handMount = new THREE.Group();
  handMount.position.set(0, -0.39, 0.08);
  handMount.rotation.x = Math.PI / 2 - 0.15;
  rightArm.add(handMount);

  let currentWeapon: WeaponModel | null = null;
  let recoilOffset = 0;
  let isAiming = false;
  let aimBlend = 0;
  let aimPitch = 0;
  let lookTwist = 0;
  let isClimbing = false;
  let isCarrying = false;
  let isCrouching = false;
  let wasGrounded = true;
  let jumpVariant = 0;
  let fireVariant = 0;
  let moveVariant = 0;
  let punchVariant = 0;
  let carryVariant = 0;
  let climbVariant = 0;
  let crouchVariant = 0;
  let moveVariantTimer = 0;

  const setAiming = (aiming: boolean): void => {
    isAiming = aiming;
  };

  const setAimPitch = (pitch: number): void => {
    aimPitch = pitch;
  };

  const setLookTwist = (twistYaw: number): void => {
    lookTwist = twistYaw;
  };

  const setClimbing = (climbing: boolean): void => {
    if (climbing && !isClimbing) {
      climbVariant = (climbVariant + 1 + Math.floor(Math.random() * 4)) % 5;
    }
    isClimbing = climbing;
  };

  const setCarrying = (carrying: boolean): void => {
    if (carrying && !isCarrying) {
      carryVariant = (carryVariant + 1 + Math.floor(Math.random() * 4)) % 5;
    }
    isCarrying = carrying;
    handMount.visible = !carrying;
  };

  const setCrouching = (crouching: boolean): void => {
    if (crouching && !isCrouching) {
      crouchVariant = (crouchVariant + 1 + Math.floor(Math.random() * 4)) % 5;
    }
    isCrouching = crouching;
  };

  /** Equipa ou remove a arma na mão direita, garantindo que nunca haja mais de uma arma montada. */
  const setWeapon = (id: WeaponId | 'none' | null): void => {
    handMount.clear();
    currentWeapon = null;
    if (!id || id === 'none') {
      rightArm.rotation.x = 0;
      return;
    }
    currentWeapon = createWeaponMesh(id);
    handMount.add(currentWeapon.group);
    rightArm.rotation.x = -1.25;
  };

  const hasWeapon = (): boolean => Boolean(currentWeapon);

  if (options.initialWeapon && options.initialWeapon !== 'none') {
    setWeapon(options.initialWeapon);
  }

  upperBody.add(rightArm);

  // === BOLA 1: PERNAS + BOTAS (0.54m altura) ===
  const pantGeo = createMappedRoundedBox(0.2, 0.34, 0.22, 0.042, ATLAS_SIZE, ATLAS_SIZE, rowFaces(4));
  const bootGeo = createMappedRoundedBox(0.215, 0.21, 0.28, 0.045, ATLAS_SIZE, ATLAS_SIZE, rowFaces(5));

  const leftLeg = new THREE.Group();
  leftLeg.position.set(0.125, 0.54, 0);
  const leftPant = new THREE.Mesh(pantGeo, mat);
  leftPant.position.y = -0.17;
  addSmoothCartoonOutline(leftPant, 0.015);
  const leftBoot = new THREE.Mesh(bootGeo, mat);
  leftBoot.position.set(0, -0.435, 0.025);
  addSmoothCartoonOutline(leftBoot, 0.015);
  leftLeg.add(leftPant, leftBoot);
  root.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(-0.125, 0.54, 0);
  const rightPant = new THREE.Mesh(pantGeo, mat);
  rightPant.position.y = -0.17;
  addSmoothCartoonOutline(rightPant, 0.015);
  const rightBoot = new THREE.Mesh(bootGeo, mat);
  rightBoot.position.set(0, -0.435, 0.025);
  addSmoothCartoonOutline(rightBoot, 0.015);
  rightLeg.add(rightPant, rightBoot);
  root.add(rightLeg);

  enableShadows(root);

  const setBodyVisible = (visible: boolean): void => {
    isFirstPersonView = !visible;
    // Em 1ª pessoa oculta cabeça e mochila traseira (camada 1), mantendo braços, pernas e arma reais visíveis
    headGroup.visible = visible;
    headGroup.traverse((c) => {
      if (visible) c.layers.enable(0);
      else c.layers.set(1);
    });
    for (const part of fpHiddenBackParts) {
      part.traverse((c) => {
        if (visible) c.layers.enable(0);
        else c.layers.set(1);
      });
    }
  };

  let lastNonNoneJacket: JacketId = currentJacketId !== 'none' ? currentJacketId : 'vermelha_sobrevivente';
  let lastNonNoneHat: HatId = currentHatId !== 'none' ? currentHatId : 'bone_tatico';

  const setJacketStyle = (jacketId: JacketId): void => {
    if (jacketId !== 'none') lastNonNoneJacket = jacketId;
    rebuildJacket(jacketId);
  };

  const setHatStyle = (hatId: HatId): void => {
    if (hatId !== 'none') lastNonNoneHat = hatId;
    rebuildHat(hatId);
  };

  const setHairStyle = (hairId: HairId, hairColor?: string): void => {
    rebuildHair(hairId, hairColor ?? currentHairColor);
  };

  const setHairColor = (hex: string): void => {
    rebuildHair(currentHairId, hex);
  };

  const setSkinPreset = (skinId: SkinId): void => {
    const skin = getSkinOption(skinId);
    const url = skin.variant === 'npc'
      ? '/assets/skins/police-warden.svg'
      : skin.variant === 'civilian'
        ? '/assets/skins/civilian-engineer.svg'
        : '/assets/skins/player-survivor.svg';
    mat.map = loadArtTexture(url);
    mat.color.set(skin.tint);
    mat.metalness = skin.metalness ?? 0.05;
    mat.roughness = skin.roughness ?? 0.72;
    mat.needsUpdate = true;
    faceSkinTint.set(skin.faceTint);
  };

  const setJacketEquipped = (equipped: boolean): void => {
    if (equipped) {
      if (currentJacketId === 'none') rebuildJacket(lastNonNoneJacket);
      for (const part of jacketParts) part.visible = true;
    } else {
      for (const part of jacketParts) part.visible = false;
    }
  };

  const setHairEquipped = (equipped: boolean): void => {
    hairGroup.visible = equipped && currentHairId !== 'careca';
    if (equipped) {
      currentHatId = 'none';
      hatGroup.visible = false;
      hairTopGroup.visible = true;
    }
  };

  const setHatEquipped = (equipped: boolean): void => {
    if (equipped) {
      if (currentHatId === 'none') rebuildHat(lastNonNoneHat);
      else syncHeadLayering();
    } else {
      rebuildHat('none');
    }
  };

  const setExpression = (expr: FaceExpression): void => {
    faceExprMat.map = loadArtTexture(`/textures/expr_${expr}.png`);
    faceExprMat.needsUpdate = true;
  };

  const setEyeColor = (hex: string): void => {
    // Atualiza apenas o uniforme do shader; a pele, sobrancelhas e boca
    // continuam usando as cores originais da textura de expressão.
    try {
      eyeTint.set(hex);
    } catch {
      eyeTint.set('#11131a');
    }
  };

  const applyAppearance = (appearance: Partial<CharacterAppearance>): void => {
    if (appearance.skinId) setSkinPreset(appearance.skinId);
    if (appearance.hairId || appearance.hairColor) {
      rebuildHair(appearance.hairId ?? currentHairId, appearance.hairColor ?? currentHairColor);
    }
    if (appearance.hatId) setHatStyle(appearance.hatId);
    if (appearance.jacketId) setJacketStyle(appearance.jacketId);
    if (appearance.expression) setExpression(appearance.expression);
    if (appearance.eyeColor) setEyeColor(appearance.eyeColor);
  };

  if (options.appearance) {
    applyAppearance(options.appearance);
  }

  const triggerRecoil = (amount: number): void => {
    recoilOffset = Math.min(0.65, recoilOffset + amount * 2.2);
    fireVariant = Math.floor(Math.random() * 10);
  };

  let punchTimer = 0;
  const triggerPunch = (): void => {
    punchTimer = 0.24;
    fireVariant = (fireVariant + 1) % 10;
    punchVariant = (punchVariant + 1 + Math.floor(Math.random() * 4)) % 5;
  };

  const getMuzzleWorldPosition = (out: THREE.Vector3): THREE.Vector3 => {
    root.updateWorldMatrix(true, true);
    if (currentWeapon) {
      return currentWeapon.muzzleAnchor.getWorldPosition(out);
    }
    return rightArm.getWorldPosition(out);
  };

  const getMuzzleWorldDirection = (out: THREE.Vector3): THREE.Vector3 => {
    root.updateWorldMatrix(true, true);
    if (currentWeapon) {
      return currentWeapon.muzzleAnchor.getWorldDirection(out).normalize();
    }
    return root.getWorldDirection(out).normalize();
  };

  const updateAnimation = (
    time: number,
    speedRatio: number,
    isGrounded: boolean,
    dt: number,
  ): void => {
    recoilOffset = THREE.MathUtils.lerp(recoilOffset, 0, 1 - Math.exp(-16 * dt));
    aimBlend = THREE.MathUtils.lerp(aimBlend, isAiming ? 1 : 0, 1 - Math.exp(-14 * dt));
    const smoothK = 1 - Math.exp(-14 * dt);
    const hasWeapon = currentWeapon !== null;

    if (wasGrounded && !isGrounded) {
      jumpVariant = Math.floor(Math.random() * 10);
    }
    wasGrounded = isGrounded;

    moveVariantTimer += dt;
    if (moveVariantTimer > 3.5) {
      moveVariantTimer = 0;
      moveVariant = Math.floor(Math.random() * 10);
    }

    const fireKickZ =
      recoilOffset * ((fireVariant % 2 === 0 ? 1 : -1) * (0.12 + (fireVariant % 5) * 0.03));
    const fireKickX = recoilOffset * (0.08 + (fireVariant % 3) * 0.04);

    // Inclinação do torso suave na 1ª pessoa (evita que o torso cruze a câmera ao olhar p/ cima)
    const runLean = isFirstPersonView ? 0 : speedRatio > 1.2 ? 0.12 : speedRatio > 0.05 ? 0.04 : 0;
    const clampedTorsoPitch = isFirstPersonView
      ? THREE.MathUtils.clamp(-aimPitch * 0.22, -0.18, 0.34)
      : THREE.MathUtils.clamp(-aimPitch * 0.8, -0.58, 0.68);
    const armK = isFirstPersonView ? 0.88 : smoothK;
    upperBody.rotation.x = THREE.MathUtils.lerp(
      upperBody.rotation.x,
      (hasWeapon ? clampedTorsoPitch + runLean * (1 - aimBlend) : runLean) - fireKickX,
      isFirstPersonView ? 0.78 : smoothK,
    );

    const remainingPitch = aimPitch + clampedTorsoPitch;
    // Em 1ª pessoa, acompanha 1:1 a inclinação para cima sem travar, e eleva levemente o ombro p/ a arma aparecer em qualquer ângulo
    const fpArmX = remainingPitch >= 0
      ? THREE.MathUtils.clamp(-1.38 - remainingPitch * 1.0, -3.12, -1.30)
      : THREE.MathUtils.clamp(-1.36 - remainingPitch * 0.32, -1.45, -1.00);
    if (isFirstPersonView && hasWeapon) {
      const upRatio = THREE.MathUtils.clamp(aimPitch / 1.36, 0, 1);
      // Em visão frontal, traz a arma para dentro do enquadramento sem mover
      // a câmera nem alterar a posição de disparo no mundo.
      // Ao olhar para cima, mantém a elevação adicional já existente.
      rightArm.position.set(
        -0.30,
        0.73 + upRatio * 0.28,
        0.16 + upRatio * 0.24,
      );
    } else {
      rightArm.position.set(-0.30, 0.45, 0);
    }
    const baseArmX = THREE.MathUtils.lerp(
      isFirstPersonView ? fpArmX : -1.25 - remainingPitch * 0.5,
      isFirstPersonView ? fpArmX - 0.05 : -1.57 - remainingPitch * 0.35,
      aimBlend,
    );
    headGroup.rotation.x = THREE.MathUtils.lerp(
      headGroup.rotation.x,
      hasWeapon ? -remainingPitch * 0.35 : 0,
      0.22,
    );

    const headLocalBaseY = HEAD_BASE_Y - 0.54;

    // Torção natural do torso e cabeça ao olhar para os lados / trás na 3ª pessoa
    const absTwist = Math.abs(lookTwist);
    const twistActive = absTwist > 0.35 ? THREE.MathUtils.clamp(lookTwist, -1.6, 1.6) : 0;
    const torsoTwist = THREE.MathUtils.clamp(twistActive * 0.28, -0.42, 0.42);
    const headTwist = THREE.MathUtils.clamp(twistActive * 0.38, -0.55, 0.55);
    upperBody.rotation.y = THREE.MathUtils.lerp(upperBody.rotation.y, torsoTwist, 0.14);
    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headTwist, 0.18);

    if (isCarrying) {
      // 5 variações de animação carregando objeto acima da cabeça
      const cTiltX = [0, -0.06, 0.05, -0.04, 0.08][carryVariant];
      const cTiltZ = [0, 0.05, -0.05, 0.03, -0.03][carryVariant];
      const bounce = speedRatio > 0.05 ? Math.abs(Math.sin(time * 10)) * 0.03 : 0;
      upperBody.position.y = THREE.MathUtils.lerp(upperBody.position.y, 0.54 + bounce, smoothK);
      upperBody.rotation.x = THREE.MathUtils.lerp(upperBody.rotation.x, cTiltX, smoothK);
      upperBody.rotation.z = THREE.MathUtils.lerp(upperBody.rotation.z, cTiltZ, smoothK);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -Math.PI, smoothK);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -Math.PI, smoothK);
      leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0, smoothK);
      rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, 0, smoothK);
      if (speedRatio > 0.05 && isGrounded) {
        const walkCycle = Math.sin(time * 10);
        leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, walkCycle * 0.55, smoothK);
        rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, -walkCycle * 0.55, smoothK);
      } else {
        leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0, smoothK);
        rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 0, smoothK);
      }
      return;
    }

    if (isClimbing) {
      // 5 variações de animação de escalada
      const cFreq = [18, 15, 21, 16, 20][climbVariant];
      const cAmp = [0.55, 0.72, 0.48, 0.65, 0.8][climbVariant];
      const climbCycle = Math.sin(time * cFreq);
      upperBody.rotation.x = THREE.MathUtils.lerp(upperBody.rotation.x, 0.22 + climbVariant * 0.03, smoothK);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -1.7 + climbCycle * cAmp, smoothK);
      rightArm.rotation.x = THREE.MathUtils.lerp(
        rightArm.rotation.x,
        hasWeapon ? baseArmX - recoilOffset : -1.7 - climbCycle * cAmp,
        smoothK,
      );
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0.65 - climbCycle * 0.45, smoothK);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 0.65 + climbCycle * 0.45, smoothK);
      return;
    }

    if (!isGrounded) {
      const jL = [0.48, 0.78, -0.25, 0.35, 0.55, 0.62, 0.22, 0.7, -0.4, 0.5][jumpVariant];
      const jR = [-0.35, -0.22, 0.78, 0.35, -0.45, 0.18, 0.22, -0.5, 0.65, -0.4][jumpVariant];
      const jArmL = [-0.48, -0.85, -0.3, -1.1, -0.6, -0.4, -0.75, -1.25, -0.5, -0.35][jumpVariant];
      const jTiltZ = [0, 0.08, -0.08, 0, 0.14, -0.12, 0, 0.06, -0.06, 0][jumpVariant];

      upperBody.position.y = THREE.MathUtils.lerp(upperBody.position.y, 0.54, smoothK);
      upperBody.rotation.z = THREE.MathUtils.lerp(upperBody.rotation.z, jTiltZ + fireKickZ, smoothK);
      headGroup.position.y = THREE.MathUtils.lerp(headGroup.position.y, headLocalBaseY + 0.02, smoothK);
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, jL, smoothK);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, jR, smoothK);
      leftArm.rotation.x = THREE.MathUtils.lerp(
        leftArm.rotation.x,
        isAiming ? -0.85 : jArmL,
        smoothK,
      );
      leftArm.rotation.y = THREE.MathUtils.lerp(leftArm.rotation.y, isAiming ? -0.42 : 0, smoothK);
      if (hasWeapon) {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, baseArmX - recoilOffset, armK);
      } else {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, jArmL, smoothK);
      }
      return;
    }

    if (speedRatio < 0.05) {
      const breathFreq = 2.1 + (moveVariant % 5) * 0.25;
      const breath = Math.sin(time * breathFreq) * 0.012;
      const crouchHeights = [0.36, 0.32, 0.39, 0.34, 0.37];
      const crouchY = isCrouching ? crouchHeights[crouchVariant] : 0.54 + breath * 0.6;
      upperBody.position.y = THREE.MathUtils.lerp(upperBody.position.y, crouchY, smoothK);
      upperBody.rotation.z = THREE.MathUtils.lerp(upperBody.rotation.z, fireKickZ, smoothK);
      headGroup.position.y = THREE.MathUtils.lerp(headGroup.position.y, headLocalBaseY + breath, smoothK);
      const cLegL = [-0.55, -0.7, -0.4, -0.65, -0.5][crouchVariant];
      const cLegR = [0.55, 0.45, 0.65, 0.35, 0.6][crouchVariant];
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, isCrouching ? cLegL : 0, smoothK);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, isCrouching ? cLegR : 0, smoothK);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -0.85 * aimBlend, smoothK);
      leftArm.rotation.y = THREE.MathUtils.lerp(leftArm.rotation.y, -0.42 * aimBlend, smoothK);
      if (!hasWeapon) {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, 0, smoothK);
      } else {
        rightArm.rotation.x = THREE.MathUtils.lerp(
          rightArm.rotation.x,
          baseArmX + breath * (1 - aimBlend * 0.7) - recoilOffset,
          armK,
        );
      }
      return;
    }

    const strideScale = 0.88 + (moveVariant % 5) * 0.06;
    const freq = speedRatio > 1.2 ? 15 : 11;
    const swing = Math.sin(time * freq) * Math.min(0.86, 0.58 * speedRatio * strideScale);
    const swayZ = Math.cos(time * freq) * (0.028 + (moveVariant % 3) * 0.008) * Math.min(1.2, speedRatio);
    upperBody.position.y = THREE.MathUtils.lerp(upperBody.position.y, 0.54, smoothK);
    upperBody.rotation.z = THREE.MathUtils.lerp(
      upperBody.rotation.z,
      swayZ * (1 - aimBlend * 0.7) + fireKickZ,
      smoothK,
    );
    headGroup.position.y = THREE.MathUtils.lerp(headGroup.position.y, headLocalBaseY, smoothK);

    leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, swing, smoothK);
    rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, -swing, smoothK);
    leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, THREE.MathUtils.lerp(-swing * 0.78, -0.85, aimBlend), smoothK);
    leftArm.rotation.y = THREE.MathUtils.lerp(leftArm.rotation.y, isAiming ? -0.42 : 0, smoothK);
    if (!hasWeapon) {
      const punchAlpha = punchTimer > 0 ? Math.sin((punchTimer / 0.24) * Math.PI) : 0;
      if (punchTimer > 0) punchTimer = Math.max(0, punchTimer - dt);
      const pArmX = [-1.65, -2.05, -1.45, -1.85, -2.35][punchVariant];
      const pTwist = [-0.35, 0.45, -0.5, 0.3, -0.2][punchVariant];
      if (speedRatio < 0.05) {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, pArmX * punchAlpha, smoothK);
        upperBody.rotation.y = THREE.MathUtils.lerp(upperBody.rotation.y, torsoTwist + pTwist * punchAlpha, 0.25);
        return;
      }
      rightArm.rotation.x = THREE.MathUtils.lerp(
        rightArm.rotation.x,
        punchAlpha > 0 ? pArmX * punchAlpha : swing * 0.78,
        smoothK,
      );
      if (punchAlpha > 0) {
        upperBody.rotation.y = THREE.MathUtils.lerp(upperBody.rotation.y, torsoTwist + pTwist * punchAlpha, 0.25);
      }
    } else {
      rightArm.rotation.x = THREE.MathUtils.lerp(
        rightArm.rotation.x,
        baseArmX + swing * 0.12 * (1 - aimBlend * 0.6) - recoilOffset,
        armK,
      );
    }
  };

  return {
    root,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    headGroup,
    handMount,
    setBodyVisible,
    setWeapon,
    hasWeapon,
    setJacketEquipped,
    setHairEquipped,
    setHatEquipped,
    setJacketStyle,
    setHatStyle,
    setHairStyle,
    setHairColor,
    setSkinPreset,
    applyAppearance,
    setExpression,
    setEyeColor,
    setSkinColor: (hex: string) => {
      mat.color.set(hex);
      faceSkinTint.set(hex);
    },
    setAiming,
    setAimPitch,
    setLookTwist,
    setClimbing,
    setCarrying,
    setCrouching,
    triggerRecoil,
    triggerPunch,
    getMuzzleWorldPosition,
    getMuzzleWorldDirection,
    updateAnimation,
  };
}
