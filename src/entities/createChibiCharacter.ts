import * as THREE from 'three';
import {
  addSmoothCartoonOutline,
  createMappedRoundedBox,
  loadArtTexture,
  type BoxFaceUVs,
  type UVRect,
} from '../render/textureAtlas';
import { createWeaponMesh, type WeaponId, type WeaponModel } from './weapons';
import { applyPlanetCurvature } from '../world/planetCurvature';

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
    ? '/textures/npc_police.png'
    : isCivilian
      ? '/textures/npc_man.png'
      : '/textures/player_skin.png';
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

  // A textura da expressão contém pele, olhos e boca. A cor do material
  // multiplicava a textura inteira e tingia o rosto; agora o shader colore
  // somente os pixels escuros dentro das duas regiões dos olhos.
  const eyeTint = new THREE.Color('#11131a');
  const faceExprMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture('/textures/expr_normal.png'),
    color: '#ffffff',
    roughness: 0.72,
    metalness: 0.05,
  });
  faceExprMat.onBeforeCompile = (shader) => {
    shader.uniforms.uEyeTint = { value: eyeTint };
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      uniform vec3 uEyeTint;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      // Coordenadas locais da face frontal: duas máscaras independentes.
      vec2 eyeUv = vMapUv;
      float leftEye = 1.0 - smoothstep(0.105, 0.19,
        length((eyeUv - vec2(0.31, 0.58)) * vec2(1.0, 1.45)));
      float rightEye = 1.0 - smoothstep(0.105, 0.19,
        length((eyeUv - vec2(0.69, 0.58)) * vec2(1.0, 1.45)));
      float eyeRegion = max(leftEye, rightEye);
      float sourceLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
      float darkInk = 1.0 - smoothstep(0.12, 0.38, sourceLuma);
      float eyeMask = eyeRegion * darkInk;
      diffuseColor.rgb = mix(diffuseColor.rgb, uEyeTint, eyeMask);`,
    );
  };
  faceExprMat.customProgramCacheKey = () => 'otv-eye-tint-v1';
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

  // Acessórios externos de cabeça (Cabelo e Chapéu/Boné)
  const hairGroup = new THREE.Group();
  const hatGroup = new THREE.Group();
  headGroup.add(hairGroup, hatGroup);

  const hairTop = new THREE.Mesh(
    createMappedRoundedBox(
      0.66,
      0.14,
      0.62,
      0.05,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(0, 7)),
    ),
    mat,
  );
  hairTop.position.set(0, 0.26, -0.01);
  addSmoothCartoonOutline(hairTop, 0.018);

  const hairBackCrown = new THREE.Mesh(
    createMappedRoundedBox(
      0.65,
      0.34,
      0.14,
      0.045,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(1, 7)),
    ),
    mat,
  );
  hairBackCrown.position.set(0, 0.08, -0.27);
  addSmoothCartoonOutline(hairBackCrown, 0.016);

  const tuftGeo = createMappedRoundedBox(
    0.24,
    0.13,
    0.24,
    0.045,
    ATLAS_SIZE,
    ATLAS_SIZE,
    uniformFaces(cell(0, 7)),
  );
  const tuft1 = new THREE.Mesh(tuftGeo, mat);
  tuft1.position.set(-0.12, 0.34, 0.06);
  tuft1.rotation.z = 0.18;
  addSmoothCartoonOutline(tuft1, 0.014);

  const tuft2 = new THREE.Mesh(tuftGeo, mat);
  tuft2.scale.set(0.85, 0.85, 0.85);
  tuft2.position.set(0.14, 0.33, -0.04);
  tuft2.rotation.z = -0.16;
  addSmoothCartoonOutline(tuft2, 0.014);
  hairGroup.add(hairTop, hairBackCrown, tuft1, tuft2);

  // Chapéu / Boné externo 3D
  const capCrown = new THREE.Mesh(
    createMappedRoundedBox(0.68, 0.19, 0.64, 0.05, ATLAS_SIZE, ATLAS_SIZE, rowFaces(6)),
    mat,
  );
  capCrown.position.set(0, 0.27, -0.01);
  addSmoothCartoonOutline(capCrown, 0.018);

  const capVisor = new THREE.Mesh(
    createMappedRoundedBox(
      0.58,
      0.065,
      0.22,
      0.026,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(2, 7)),
    ),
    mat,
  );
  capVisor.position.set(0, 0.19, 0.34);
  addSmoothCartoonOutline(capVisor, 0.014);

  const capBadge = new THREE.Mesh(
    createMappedRoundedBox(
      0.13,
      0.13,
      0.05,
      0.018,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(3, 7)),
    ),
    mat,
  );
  capBadge.position.set(0, 0.29, 0.33);
  addSmoothCartoonOutline(capBadge, 0.01);
  hatGroup.add(capCrown, capVisor, capBadge);

  hairGroup.visible = !isNpc;
  hatGroup.visible = isNpc;

  upperBody.add(headGroup);

  // === BOLA 2: TRONCO + ROUPAS 3D EM PARTES (Jaqueta/Colete, Cinto, Fivela, Mochila) ===
  const torso = new THREE.Mesh(
    createMappedRoundedBox(0.46, 0.5, 0.27, 0.05, ATLAS_SIZE, ATLAS_SIZE, rowFaces(1)),
    mat,
  );
  torso.position.y = 0.8 - 0.54;
  addSmoothCartoonOutline(torso, 0.018);
  upperBody.add(torso);

  const jacketParts: THREE.Object3D[] = [];
  const fpHiddenBackParts: THREE.Object3D[] = [];

  if (isNpc) {
    // Colete/Jaqueta tática 3D em tecido uniforme (5,7) sobre a camisa azul base
    const vest3D = new THREE.Mesh(
      createMappedRoundedBox(0.51, 0.36, 0.32, 0.04, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    vest3D.position.set(0, 0.82 - 0.54, 0);
    addSmoothCartoonOutline(vest3D, 0.016);

    const belt3D = new THREE.Mesh(
      createMappedRoundedBox(0.5, 0.09, 0.31, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 1))),
      mat,
    );
    belt3D.position.set(0, 0.59 - 0.54, 0);
    addSmoothCartoonOutline(belt3D, 0.013);

    const badge3D = new THREE.Mesh(
      createMappedRoundedBox(0.08, 0.09, 0.04, 0.015, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 7))),
      mat,
    );
    badge3D.position.set(0.13, 0.88 - 0.54, 0.16);
    upperBody.add(vest3D, belt3D, badge3D);
  } else if (!isCivilian) {
    // Jaqueta vermelha 3D maior que a regata (cobre ombros, laterais e desce até o cinto)
    const jacketLeft = new THREE.Mesh(
      createMappedRoundedBox(0.19, 0.52, 0.085, 0.03, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    jacketLeft.position.set(0.17, 0.8 - 0.54, 0.135);
    addSmoothCartoonOutline(jacketLeft, 0.014);

    const jacketRight = new THREE.Mesh(
      createMappedRoundedBox(0.19, 0.52, 0.085, 0.03, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    jacketRight.position.set(-0.17, 0.8 - 0.54, 0.135);
    addSmoothCartoonOutline(jacketRight, 0.014);

    const jacketBack = new THREE.Mesh(
      createMappedRoundedBox(0.54, 0.52, 0.08, 0.03, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    jacketBack.position.set(0, 0.8 - 0.54, -0.14);
    addSmoothCartoonOutline(jacketBack, 0.014);

    // Painéis laterais da jaqueta fechando os lados (+X e -X) sem vãos
    const jacketSideLeft = new THREE.Mesh(
      createMappedRoundedBox(0.065, 0.52, 0.29, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    jacketSideLeft.position.set(0.24, 0.8 - 0.54, 0);
    addSmoothCartoonOutline(jacketSideLeft, 0.014);

    const jacketSideRight = new THREE.Mesh(
      createMappedRoundedBox(0.065, 0.52, 0.29, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 7))),
      mat,
    );
    jacketSideRight.position.set(-0.24, 0.8 - 0.54, 0);
    addSmoothCartoonOutline(jacketSideRight, 0.014);

    jacketParts.push(jacketLeft, jacketRight, jacketBack, jacketSideLeft, jacketSideRight);
    fpHiddenBackParts.push(jacketBack);

    // Cinto 3D + fivela prateada 3D
    const belt3D = new THREE.Mesh(
      createMappedRoundedBox(0.5, 0.09, 0.31, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(4, 7))),
      mat,
    );
    belt3D.position.set(0, 0.59 - 0.54, 0);
    addSmoothCartoonOutline(belt3D, 0.013);

    const buckle3D = new THREE.Mesh(
      createMappedRoundedBox(0.1, 0.08, 0.04, 0.015, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 7))),
      mat,
    );
    buckle3D.position.set(0, 0.59 - 0.54, 0.16);

    // Mochila cáqui-oliva com bolso externo saliente
    const backpack = new THREE.Mesh(
      createMappedRoundedBox(0.4, 0.44, 0.19, 0.045, ATLAS_SIZE, ATLAS_SIZE, rowFaces(6)),
      mat,
    );
    backpack.position.set(0, 0.83 - 0.54, -0.23);
    addSmoothCartoonOutline(backpack, 0.018);

    const packPocket = new THREE.Mesh(
      createMappedRoundedBox(0.31, 0.22, 0.07, 0.03, ATLAS_SIZE, ATLAS_SIZE, rowFaces(6)),
      mat,
    );
    packPocket.position.set(0, 0.74 - 0.54, -0.34);
    addSmoothCartoonOutline(packPocket, 0.014);

    // Pochetes laterais do cinto
    const pouchGeo = createMappedRoundedBox(
      0.11,
      0.14,
      0.13,
      0.03,
      ATLAS_SIZE,
      ATLAS_SIZE,
      uniformFaces(cell(4, 7)),
    );
    const leftPouch = new THREE.Mesh(pouchGeo, mat);
    leftPouch.position.set(0.26, 0.6 - 0.54, 0.04);
    addSmoothCartoonOutline(leftPouch, 0.013);

    const rightPouch = new THREE.Mesh(pouchGeo, mat);
    rightPouch.position.set(-0.26, 0.6 - 0.54, 0.04);
    addSmoothCartoonOutline(rightPouch, 0.013);

    upperBody.add(
      jacketLeft,
      jacketRight,
      jacketBack,
      jacketSideLeft,
      jacketSideRight,
      belt3D,
      buckle3D,
      backpack,
      packPocket,
      leftPouch,
      rightPouch,
    );
    fpHiddenBackParts.push(backpack, packPocket);
  }

  // === BRAÇOS EM PARTES (Manga 3D + Antebraço/Luva 3D) ===
  const leftArm = new THREE.Group();
  leftArm.position.set(0.30, 0.99 - 0.54, 0);
  if (!isCivilian) {
    const leftSleeve3D = new THREE.Mesh(
      createMappedRoundedBox(
        0.215,
        0.27,
        0.215,
        0.045,
        ATLAS_SIZE,
        ATLAS_SIZE,
        uniformFaces(cell(5, 7)),
      ),
      mat,
    );
    leftSleeve3D.position.y = -0.11;
    addSmoothCartoonOutline(leftSleeve3D, 0.014);
    leftArm.add(leftSleeve3D);
    if (!isNpc) {
      const leftCuff3D = new THREE.Mesh(
        createMappedRoundedBox(0.185, 0.06, 0.185, 0.02, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 1))),
        mat,
      );
      leftCuff3D.position.y = -0.25;
      addSmoothCartoonOutline(leftCuff3D, 0.012);
      leftArm.add(leftCuff3D);
      jacketParts.push(leftSleeve3D, leftCuff3D);
    }
  }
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
  if (!isCivilian) {
    const rightSleeve3D = new THREE.Mesh(
      createMappedRoundedBox(
        0.215,
        0.27,
        0.215,
        0.045,
        ATLAS_SIZE,
        ATLAS_SIZE,
        uniformFaces(cell(5, 7)),
      ),
      mat,
    );
    rightSleeve3D.position.y = -0.11;
    addSmoothCartoonOutline(rightSleeve3D, 0.014);
    rightArm.add(rightSleeve3D);
    if (!isNpc) {
      const rightCuff3D = new THREE.Mesh(
        createMappedRoundedBox(0.185, 0.06, 0.185, 0.02, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(5, 1))),
        mat,
      );
      rightCuff3D.position.y = -0.25;
      addSmoothCartoonOutline(rightCuff3D, 0.012);
      rightArm.add(rightCuff3D);
      jacketParts.push(rightSleeve3D, rightCuff3D);
    }
  }
  const rightArmMesh = new THREE.Mesh(
    createMappedRoundedBox(0.16, 0.44, 0.16, 0.045, ATLAS_SIZE, ATLAS_SIZE, rowFaces(2)),
    mat,
  );
  rightArmMesh.position.y = -0.2;
  addSmoothCartoonOutline(rightArmMesh, 0.014);
  rightArm.add(rightArmMesh);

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

  let isFirstPersonView = false;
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

  const setJacketEquipped = (equipped: boolean): void => {
    for (const part of jacketParts) {
      part.visible = equipped;
    }
  };

  const setHairEquipped = (equipped: boolean): void => {
    hairGroup.visible = equipped;
    if (equipped) hatGroup.visible = false;
  };

  const setHatEquipped = (equipped: boolean): void => {
    hatGroup.visible = equipped;
    hairGroup.visible = !equipped;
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
    setExpression,
    setEyeColor,
    setSkinColor: (hex: string) => { mat.color.set(hex); },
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
