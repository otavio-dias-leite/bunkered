import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ColliderBody } from '../physics/collision';
import { addSmoothCartoonOutline } from '../render/textureAtlas';
import {
  BUNKER_SLOTS,
  getRoomById,
  type BunkerBiome,
  type BunkerRoomPlacement,
  type BunkerSlotSpec,
  type Room,
} from './bunkeredData';

const HALF = 2.3; // Sala 4.6m x 4.6m
const WALL_HEIGHT = 2.35;
const WALL_THICK = 0.26;
const DOOR_WIDTH = 2.0;

export interface BuiltRoomHandle {
  slotIndex: number;
  room: Room;
  slot: BunkerSlotSpec;
  group: THREE.Group;
  workPoint: THREE.Vector3;
  animProgress: number;
}

export interface BunkerWorldHandle {
  group: THREE.Group;
  colliders: ColliderBody[];
  builtRooms: Map<number, BuiltRoomHandle>;
  addRoom: (slotIndex: number, roomId: string) => BuiltRoomHandle | null;
  update: (time: number, dt: number) => void;
  getNearestRoom: (pos: THREE.Vector3, maxDist?: number) => BuiltRoomHandle | null;
}

function makeMat(
  color: string,
  roughness = 0.82,
  metalness = 0.12,
  emissive?: string,
  emissiveIntensity = 0.7,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive: emissive ? new THREE.Color(emissive) : new THREE.Color('#000000'),
    emissiveIntensity: emissive ? emissiveIntensity : 0,
  });
}

function createCanvasSprite(
  text: string,
  opts: { bg: string; border: string; textColor: string; fontSize?: number; width?: number; height?: number; scaleX?: number; scaleY?: number },
): THREE.Sprite {
  const w = opts.width ?? 512;
  const h = opts.height ?? 104;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const r = 18;
  ctx.fillStyle = opts.bg;
  ctx.beginPath();
  ctx.roundRect(6, 6, w - 12, h - 12, r);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = opts.border;
  ctx.stroke();

  ctx.fillStyle = opts.textColor;
  ctx.font = `800 ${opts.fontSize ?? 42}px Oxanium, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 2, w - 36);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
  sprite.scale.set(opts.scaleX ?? 2.0, opts.scaleY ?? 0.42, 1);
  return sprite;
}

export function createLabel(text: string, accent = '#42d9e8'): THREE.Sprite {
  return createCanvasSprite(text, {
    bg: 'rgba(14, 19, 25, 0.88)',
    border: accent,
    textColor: '#f8fafc',
    fontSize: 40,
    scaleX: 1.95,
    scaleY: 0.40,
  });
}

export function createSpeechBubble(text: string): THREE.Sprite {
  return createCanvasSprite(text, {
    bg: 'rgba(248, 250, 252, 0.96)',
    border: '#1e293b',
    textColor: '#0f172a',
    fontSize: 32,
    width: 560,
    height: 92,
    scaleX: 2.25,
    scaleY: 0.38,
  });
}

/** Mantido por compatibilidade com código existente. */
export function roomCenter(index: number): { x: number; z: number } {
  const slot = BUNKER_SLOTS[index % BUNKER_SLOTS.length];
  return { x: slot.x, z: slot.z };
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  outline = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (outline > 0) addSmoothCartoonOutline(mesh, outline);
  parent.add(mesh);
  return mesh;
}

function addWallWithCollider(
  parent: THREE.Object3D,
  colliders: ColliderBody[],
  wallMat: THREE.Material,
  trimMat: THREE.Material,
  wx: number,
  wz: number,
  sx: number,
  sz: number,
  baseY: number,
  height = WALL_HEIGHT,
  worldOffsetX = 0,
  worldOffsetZ = 0,
): void {
  addBox(parent, sx, height, sz, wallMat, wx, baseY + height / 2, wz);
  addBox(parent, sx + 0.04, 0.14, sz + 0.04, trimMat, wx, baseY + height + 0.05, wz);

  const absX = worldOffsetX + wx;
  const absZ = worldOffsetZ + wz;
  colliders.push({
    position: new THREE.Vector3(absX, baseY + height / 2, absZ),
    radius: Math.min(sx, sz) / 2,
    blocks: 4,
    boxBounds: {
      minX: absX - sx / 2,
      maxX: absX + sx / 2,
      minZ: absZ - sz / 2,
      maxZ: absZ + sz / 2,
      topY: baseY + height,
    },
    climbable: false,
    isStatic: true,
  });
}

function buildRoomInterior(
  room: Room,
  parent: THREE.Group,
  animatables: {
    turbines: THREE.Object3D[];
    radars: THREE.Object3D[];
    floaters: Array<{ obj: THREE.Object3D; baseY: number; phase: number }>;
    plants: Array<{ obj: THREE.Object3D; phase: number }>;
  },
): void {
  const darkMetal = makeMat('#2b3340', 0.55, 0.45);
  const lightMetal = makeMat('#8d9aa8', 0.45, 0.5);
  const woodMat = makeMat('#8b5a36', 0.85, 0.05);
  const cushionMat = makeMat('#e2e8f0', 0.9, 0);
  const accentMat = makeMat(room.cor, 0.65, 0.12);
  const glowCyan = makeMat('#42d9e8', 0.3, 0.1, '#22b8cf', 0.85);
  const glowAmber = makeMat('#f5b841', 0.3, 0.1, '#d97706', 0.8);
  const glowGreen = makeMat('#4ade80', 0.3, 0.1, '#16a34a', 0.8);

  if (room.id === 'dormitorio') {
    // Tapete central acolhedor
    addBox(parent, 2.2, 0.04, 2.4, makeMat('#264673', 0.92, 0), 0, 0.1, 0);
    // Dois beliches confortáveis com travesseiros e cobertores
    for (const bx of [-1.25, 1.25]) {
      addBox(parent, 1.05, 0.32, 1.85, woodMat, bx, 0.24, -0.85, 0.012);
      addBox(parent, 0.95, 0.18, 1.72, cushionMat, bx, 0.46, -0.85);
      addBox(parent, 0.96, 0.14, 1.15, accentMat, bx, 0.50, -0.58);
      addBox(parent, 0.64, 0.14, 0.38, makeMat('#f8fafc', 0.88, 0), bx, 0.58, -1.42);
      // Cabeceira
      addBox(parent, 1.05, 0.72, 0.1, woodMat, bx, 0.46, -1.75);
    }
    // Armário e abajur
    addBox(parent, 0.75, 1.35, 0.55, darkMetal, 0, 0.75, -1.65, 0.012);
    addBox(parent, 0.24, 0.28, 0.24, glowAmber, 0, 1.56, -1.65);
  } else if (room.id === 'cozinha') {
    // Bancada e fogão no fundo
    addBox(parent, 3.2, 0.84, 0.76, lightMetal, 0, 0.48, -1.55, 0.012);
    addBox(parent, 0.86, 0.08, 0.62, darkMetal, -0.55, 0.92, -1.55);
    // Bocas acesas + panela
    const burner1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12), glowAmber);
    burner1.position.set(-0.72, 0.97, -1.55);
    parent.add(burner1);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.24, 12), darkMetal);
    pot.position.set(-0.36, 1.08, -1.55);
    pot.castShadow = true;
    parent.add(pot);
    // Geladeira
    addBox(parent, 0.78, 1.72, 0.72, makeMat('#dbe4ee', 0.4, 0.2), 1.48, 0.92, -1.45, 0.014);
    // Mesa e banquetas
    addBox(parent, 1.45, 0.1, 1.05, woodMat, 0, 0.74, 0.45, 0.012);
    for (const [lx, lz] of [[-0.58, 0.05], [0.58, 0.05], [-0.58, 0.85], [0.58, 0.85]]) {
      addBox(parent, 0.1, 0.68, 0.1, darkMetal, lx, 0.36, lz);
    }
    for (const sx of [-0.95, 0.95]) {
      addBox(parent, 0.38, 0.44, 0.38, accentMat, sx, 0.28, 0.45);
    }
  } else if (room.id === 'enfermaria') {
    // Leito clínico
    addBox(parent, 1.15, 0.48, 2.0, lightMetal, -1.05, 0.32, -0.75, 0.012);
    addBox(parent, 1.05, 0.18, 1.88, makeMat('#f8fafc', 0.85, 0), -1.05, 0.64, -0.75);
    addBox(parent, 0.72, 0.14, 0.38, makeMat('#bae6fd', 0.85, 0), -1.05, 0.76, -1.42);
    // Armário com cruz médica brilhante
    addBox(parent, 1.15, 1.55, 0.56, makeMat('#f1f5f9', 0.6, 0.1), 1.15, 0.84, -1.55, 0.014);
    addBox(parent, 0.52, 0.16, 0.08, makeMat('#ef4444', 0.4, 0.1, '#dc2626', 0.6), 1.15, 1.18, -1.24);
    addBox(parent, 0.16, 0.52, 0.08, makeMat('#ef4444', 0.4, 0.1, '#dc2626', 0.6), 1.15, 1.18, -1.24);
    // Console monitor cardíaco
    addBox(parent, 0.68, 0.92, 0.55, darkMetal, 0.1, 0.52, -1.52);
    addBox(parent, 0.52, 0.34, 0.06, glowGreen, 0.1, 1.18, -1.52);
  } else if (room.id === 'horta') {
    const soilMat = makeMat('#4f3524', 0.95, 0);
    const leafMat = makeMat('#22c55e', 0.75, 0);
    const fruitMat = makeMat('#ef4444', 0.55, 0.05);
    // Dois grandes canteiros hidropônicos com iluminação de crescimento
    for (const px of [-1.05, 1.05]) {
      addBox(parent, 1.35, 0.46, 2.75, woodMat, px, 0.30, -0.25, 0.012);
      addBox(parent, 1.18, 0.12, 2.55, soilMat, px, 0.54, -0.25);
      // Arco com barra de luz
      addBox(parent, 0.08, 1.35, 0.08, darkMetal, px, 1.15, -1.45);
      addBox(parent, 0.08, 1.35, 0.08, darkMetal, px, 1.15, 0.95);
      addBox(parent, 0.22, 0.08, 2.45, glowCyan, px, 1.82, -0.25);

      for (let i = 0; i < 4; i++) {
        const plant = new THREE.Group();
        plant.position.set(px + (i % 2 === 0 ? -0.24 : 0.24), 0.60, -1.1 + i * 0.62);
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), leafMat);
        bush.position.y = 0.22;
        bush.castShadow = true;
        addSmoothCartoonOutline(bush, 0.012);
        plant.add(bush);
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), fruitMat);
        berry.position.set(0.14, 0.28, 0.12);
        plant.add(berry);
        parent.add(plant);
        animatables.plants.push({ obj: plant, phase: px * 2 + i * 0.8 });
      }
    }
  } else if (room.id === 'seguranca') {
    // Central de monitores táticos
    addBox(parent, 2.5, 0.82, 0.78, darkMetal, 0, 0.48, -1.45, 0.014);
    addBox(parent, 0.72, 0.46, 0.07, glowCyan, -0.78, 1.22, -1.52);
    addBox(parent, 0.72, 0.46, 0.07, glowGreen, 0, 1.22, -1.52);
    addBox(parent, 0.72, 0.46, 0.07, glowAmber, 0.78, 1.22, -1.52);
    // Mini-torre de radar giratória
    const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 1.1, 10), darkMetal);
    radarPole.position.set(1.45, 0.62, 0.45);
    parent.add(radarPole);
    const radarHead = new THREE.Group();
    radarHead.position.set(1.45, 1.28, 0.45);
    const dish = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.22, 12, 1, true), lightMetal);
    dish.rotation.x = Math.PI / 2.6;
    radarHead.add(dish);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), glowCyan);
    tip.position.set(0, 0.1, 0.2);
    radarHead.add(tip);
    parent.add(radarHead);
    animatables.radars.push(radarHead);
    // Barricadas / caixas táticas
    addBox(parent, 0.85, 0.56, 0.65, makeMat('#475569', 0.8, 0.2), -1.35, 0.35, 0.55, 0.012);
  } else if (room.id === 'tesouraria') {
    const goldMat = makeMat('#f5be3d', 0.26, 0.75, '#b45309', 0.25);
    // Cofre blindado principal
    addBox(parent, 1.55, 1.65, 1.05, darkMetal, 0, 0.90, -1.35, 0.016);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 16), lightMetal);
    wheel.position.set(0, 0.95, -0.80);
    parent.add(wheel);
    animatables.radars.push(wheel);
    // Pilhas de barras de ouro
    for (const [gx, gz] of [[-1.32, -0.65], [-1.32, 0.15], [1.32, -0.65], [1.32, 0.15]]) {
      addBox(parent, 0.68, 0.22, 0.44, goldMat, gx, 0.20, gz, 0.01);
      addBox(parent, 0.52, 0.20, 0.34, goldMat, gx, 0.41, gz, 0.01);
      addBox(parent, 0.34, 0.18, 0.24, goldMat, gx, 0.60, gz, 0.009);
    }
    // Mesa de contagem
    addBox(parent, 1.15, 0.78, 0.62, woodMat, 0, 0.46, 0.75);
    addBox(parent, 0.42, 0.16, 0.28, goldMat, 0, 0.92, 0.75);
  } else if (room.id === 'gerador') {
    // Base do núcleo energético + turbina giratória
    addBox(parent, 1.75, 0.45, 1.75, darkMetal, 0, 0.30, -0.65, 0.015);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.25, 14), glowCyan);
    core.position.set(0, 1.05, -0.65);
    core.castShadow = true;
    parent.add(core);
    const rotor = new THREE.Group();
    rotor.position.set(0, 1.20, -0.65);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.07, 8, 18), lightMetal);
    ring1.rotation.x = Math.PI / 2;
    const ring2 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.10, 0.14), glowAmber);
    rotor.add(ring1, ring2);
    parent.add(rotor);
    animatables.turbines.push(rotor);
    // Painéis de bateria laterais
    addBox(parent, 0.62, 1.15, 0.85, darkMetal, -1.42, 0.65, -0.65);
    addBox(parent, 0.62, 1.15, 0.85, darkMetal, 1.42, 0.65, -0.65);
    addBox(parent, 0.22, 0.65, 0.10, glowGreen, -1.42, 0.75, -0.20);
    addBox(parent, 0.22, 0.65, 0.10, glowGreen, 1.42, 0.75, -0.20);
  } else if (room.id === 'laboratorio') {
    // Bancada de pesquisa + tubos brilhantes
    addBox(parent, 2.8, 0.82, 0.78, makeMat('#e2e8f0', 0.45, 0.15), 0, 0.48, -1.48, 0.013);
    for (const tx of [-0.95, -0.45, 0.45, 0.95]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.68, 12), tx < 0 ? glowCyan : glowGreen);
      tube.position.set(tx, 1.22, -1.52);
      parent.add(tube);
    }
    // Pedestal com cristal flutuante de pesquisa
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.56, 0.62, 12), darkMetal);
    pedestal.position.set(0, 0.38, 0.35);
    parent.add(pedestal);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), glowCyan);
    crystal.position.set(0, 1.18, 0.35);
    addSmoothCartoonOutline(crystal, 0.012);
    parent.add(crystal);
    animatables.floaters.push({ obj: crystal, baseY: 1.18, phase: 0.7 });
  }
}

function buildSingleRoomModule(
  slot: BunkerSlotSpec,
  room: Room,
  baseY: number,
  colliders: ColliderBody[],
  animatables: {
    turbines: THREE.Object3D[];
    radars: THREE.Object3D[];
    floaters: Array<{ obj: THREE.Object3D; baseY: number; phase: number }>;
    plants: Array<{ obj: THREE.Object3D; phase: number }>;
  },
  initialProgress = 0,
): BuiltRoomHandle {
  const roomGroup = new THREE.Group();
  roomGroup.position.set(slot.x, baseY, slot.z);

  const wallMat = makeMat('#c8ced6', 0.86, 0.08);
  const trimMat = makeMat('#3a4452', 0.65, 0.3);
  const floorBaseMat = makeMat('#222a35', 0.88, 0.1);
  const floorAccentMat = makeMat(room.cor, 0.82, 0.05);

  // Piso em 2 camadas (borda estrutural + piso temático)
  addBox(roomGroup, HALF * 2, 0.10, HALF * 2, floorBaseMat, 0, 0.05, 0);
  addBox(roomGroup, HALF * 2 - 0.36, 0.04, HALF * 2 - 0.36, floorAccentMat, 0, 0.11, 0);

  // Paredes (3 fechadas + 1 com porta aberta de 2.0m para o Átrio Central)
  const sideLen = HALF - DOOR_WIDTH / 2; // 1.3m cada folha lateral da porta
  const sideOffset = DOOR_WIDTH / 2 + sideLen / 2; // 1.65m

  const addFullWall = (lx: number, lz: number, sx: number, sz: number) =>
    addWallWithCollider(roomGroup, colliders, wallMat, trimMat, lx, lz, sx, sz, 0, WALL_HEIGHT, slot.x, slot.z);

  if (slot.doorFacing === 'east') {
    // Oeste, Norte e Sul fechadas; Leste (+X) tem porta aberta
    addFullWall(-HALF, 0, WALL_THICK, HALF * 2);
    addFullWall(0, -HALF, HALF * 2, WALL_THICK);
    addFullWall(0, HALF, HALF * 2, WALL_THICK);
    addFullWall(HALF, -sideOffset, WALL_THICK, sideLen);
    addFullWall(HALF, sideOffset, WALL_THICK, sideLen);
    // Verga superior da porta
    addBox(roomGroup, WALL_THICK + 0.08, 0.36, DOOR_WIDTH + 0.16, trimMat, HALF, WALL_HEIGHT - 0.12, 0);
  } else if (slot.doorFacing === 'west') {
    // Leste, Norte e Sul fechadas; Oeste (-X) tem porta aberta
    addFullWall(HALF, 0, WALL_THICK, HALF * 2);
    addFullWall(0, -HALF, HALF * 2, WALL_THICK);
    addFullWall(0, HALF, HALF * 2, WALL_THICK);
    addFullWall(-HALF, -sideOffset, WALL_THICK, sideLen);
    addFullWall(-HALF, sideOffset, WALL_THICK, sideLen);
    addBox(roomGroup, WALL_THICK + 0.08, 0.36, DOOR_WIDTH + 0.16, trimMat, -HALF, WALL_HEIGHT - 0.12, 0);
  } else {
    // Norte, Oeste e Leste fechadas; Sul (+Z) tem porta aberta
    addFullWall(0, -HALF, HALF * 2, WALL_THICK);
    addFullWall(-HALF, 0, WALL_THICK, HALF * 2);
    addFullWall(HALF, 0, WALL_THICK, HALF * 2);
    addFullWall(-sideOffset, HALF, sideLen, WALL_THICK);
    addFullWall(sideOffset, HALF, sideLen, WALL_THICK);
    addBox(roomGroup, DOOR_WIDTH + 0.16, 0.36, WALL_THICK + 0.08, trimMat, 0, WALL_HEIGHT - 0.12, HALF);
  }

  // Mobília 3D detalhada orientada para a porta da sala
  const interiorGroup = new THREE.Group();
  if (slot.doorFacing === 'east') interiorGroup.rotation.y = Math.PI / 2;
  else if (slot.doorFacing === 'west') interiorGroup.rotation.y = -Math.PI / 2;
  buildRoomInterior(room, interiorGroup, animatables);
  roomGroup.add(interiorGroup);

  // Placa luminosa da sala sobre a porta
  const label = createLabel(`${room.emoji} ${room.nome}`, room.cor);
  if (slot.doorFacing === 'east') label.position.set(HALF - 0.1, WALL_HEIGHT + 0.42, 0);
  else if (slot.doorFacing === 'west') label.position.set(-HALF + 0.1, WALL_HEIGHT + 0.42, 0);
  else label.position.set(0, WALL_HEIGHT + 0.42, HALF - 0.1);
  roomGroup.add(label);

  // Começa comprimida se estiver em animação de montagem
  const startScale = initialProgress >= 1 ? 1 : 0.05;
  roomGroup.scale.set(1, startScale, 1);

  return {
    slotIndex: slot.index,
    room,
    slot,
    group: roomGroup,
    workPoint: new THREE.Vector3(slot.x, baseY + 0.13, slot.z),
    animProgress: initialProgress,
  };
}

function buildEmptySlotPad(slot: BunkerSlotSpec, baseY: number): THREE.Group {
  const pad = new THREE.Group();
  pad.position.set(slot.x, baseY, slot.z);

  const concrete = makeMat('#2b3440', 0.92, 0.08);
  const hazard = makeMat('#e5a935', 0.6, 0.15, '#996515', 0.35);

  addBox(pad, HALF * 1.9, 0.07, HALF * 1.9, concrete, 0, 0.035, 0);
  // Quatro cantoneiras de obra
  for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    addBox(pad, 0.62, 0.12, 0.14, hazard, cx * (HALF - 0.45), 0.08, cz * (HALF - 0.22));
    addBox(pad, 0.14, 0.12, 0.62, hazard, cx * (HALF - 0.22), 0.08, cz * (HALF - 0.45));
  }
  const sign = createLabel(`+ Espaço ${slot.index + 1}`, '#e5a935');
  sign.scale.set(1.45, 0.30, 1);
  sign.position.set(0, 0.85, 0);
  pad.add(sign);
  return pad;
}

function buildEnvironmentProps(group: THREE.Group, biome: BunkerBiome, groundAt: (x: number, z: number) => number): void {
  const trunkMat = makeMat(biome === 'sand' ? '#3d7a47' : '#6e472b', 0.88, 0);
  const crownColor = biome === 'snow' ? '#dceeff' : biome === 'sand' ? '#4d8c4a' : biome === 'stone' ? '#64748b' : '#2f7d44';
  const crownMat = makeMat(crownColor, 0.82, 0);
  const rockMat = makeMat(biome === 'sand' ? '#c5a269' : '#6d7582', 0.92, 0.05);

  const spots: Array<[number, number, number]> = [
    [-12.2, 8.8, 1.15],
    [12.2, 8.6, 1.05],
    [-12.8, -1.5, 1.2],
    [12.8, -2.0, 1.1],
    [-11.8, -12.6, 1.3],
    [11.6, -12.4, 1.15],
    [-5.8, 11.4, 0.95],
    [6.2, 11.2, 1.05],
  ];

  for (const [x, z, s] of spots) {
    const y = groundAt(x, z);
    const prop = new THREE.Group();
    prop.position.set(x, y, z);
    if (biome === 'sand') {
      // Cacto estilizado
      const body = new THREE.Mesh(new RoundedBoxGeometry(0.42 * s, 1.7 * s, 0.42 * s, 2, 0.1), trunkMat);
      body.position.y = 0.85 * s;
      body.castShadow = true;
      addSmoothCartoonOutline(body, 0.016);
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.32 * s, 0.72 * s, 0.32 * s, 2, 0.08), trunkMat);
      arm.position.set(0.38 * s, 1.05 * s, 0);
      addSmoothCartoonOutline(arm, 0.014);
      prop.add(body, arm);
    } else if (biome === 'stone') {
      // Formação rochosa
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 * s, 0), rockMat);
      rock.position.y = 0.65 * s;
      rock.scale.set(1.2, 0.85, 1.0);
      rock.castShadow = true;
      addSmoothCartoonOutline(rock, 0.018);
      prop.add(rock);
    } else {
      // Árvore estilizada de pinheiro/copa em camadas
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.26 * s, 1.1 * s, 8), trunkMat);
      trunk.position.y = 0.55 * s;
      trunk.castShadow = true;
      const tier1 = new THREE.Mesh(new THREE.ConeGeometry(1.05 * s, 1.45 * s, 8), crownMat);
      tier1.position.y = 1.65 * s;
      tier1.castShadow = true;
      addSmoothCartoonOutline(tier1, 0.018);
      const tier2 = new THREE.Mesh(new THREE.ConeGeometry(0.76 * s, 1.15 * s, 8), crownMat);
      tier2.position.y = 2.45 * s;
      tier2.castShadow = true;
      addSmoothCartoonOutline(tier2, 0.016);
      prop.add(trunk, tier1, tier2);
    }
    group.add(prop);
  }
}

export function buildBunkerComplex(options: {
  name: string;
  biome: BunkerBiome;
  placements: BunkerRoomPlacement[];
  groundAt: (x: number, z: number) => number;
  instant?: boolean;
}): BunkerWorldHandle {
  const { name, biome, placements, groundAt, instant = false } = options;
  const group = new THREE.Group();
  const colliders: ColliderBody[] = [];
  const builtRooms = new Map<number, BuiltRoomHandle>();
  const emptyPads = new Map<number, THREE.Group>();

  const animatables = {
    turbines: [] as THREE.Object3D[],
    radars: [] as THREE.Object3D[],
    floaters: [] as Array<{ obj: THREE.Object3D; baseY: number; phase: number }>,
    plants: [] as Array<{ obj: THREE.Object3D; phase: number }>,
    beacons: [] as THREE.MeshStandardMaterial[],
  };

  const baseY = groundAt(0, 0);
  const foundationMat = makeMat('#27303c', 0.9, 0.1);
  const corridorMat = makeMat('#394556', 0.84, 0.12);
  const stripeMat = makeMat('#f5b841', 0.55, 0.12, '#996515', 0.25);
  const steelMat = makeMat('#506074', 0.62, 0.24);
  const doorMat = makeMat('#68798f', 0.54, 0.28);
  const glowCyan = makeMat('#42d9e8', 0.25, 0.1, '#22b8cf', 0.9);
  const beaconMat = makeMat('#f59e0b', 0.25, 0.1, '#f59e0b', 1.1);
  animatables.beacons.push(beaconMat);

  // 1. Plataforma / Fundação de concreto armado de todo o complexo
  addBox(group, 17.4, 0.12, 21.0, foundationMat, 0, baseY - 0.02, -3.0);
  // Piso do Átrio Central
  addBox(group, 6.6, 0.08, 15.0, corridorMat, 0, baseY + 0.04, -0.8);
  // Faixas-guia luminosas sutis no corredor central
  addBox(group, 0.12, 0.03, 13.4, stripeMat, -1.65, baseY + 0.085, -0.6);
  addBox(group, 0.12, 0.03, 13.4, stripeMat, 1.65, baseY + 0.085, -0.6);

  // 2. Comporta Principal Blindada (Entrada Sul do Bunker em z = +6.75)
  const gateZ = 6.75;
  addWallWithCollider(group, colliders, steelMat, doorMat, -2.55, gateZ, 1.7, 0.55, baseY, 2.95);
  addWallWithCollider(group, colliders, steelMat, doorMat, 2.55, gateZ, 1.7, 0.55, baseY, 2.95);
  // Viga superior da comporta
  addBox(group, 6.9, 0.72, 0.76, steelMat, 0, baseY + 3.15, gateZ, 0.016);
  addBox(group, 6.5, 0.14, 0.80, stripeMat, 0, baseY + 2.80, gateZ);
  // Portas blindadas recolhidas nas laterais da abertura
  addBox(group, 0.42, 2.55, 0.22, doorMat, -1.55, baseY + 1.32, gateZ + 0.24);
  addBox(group, 0.42, 2.55, 0.22, doorMat, 1.55, baseY + 1.32, gateZ + 0.24);
  // Faróis de alerta nas torres da comporta
  for (const bx of [-2.95, 2.95]) {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.24, 12), beaconMat);
    lamp.position.set(bx, baseY + 3.62, gateZ);
    group.add(lamp);
  }
  // Letreiro luminoso principal com o nome do Bunker
  const bunkerSign = createCanvasSprite(`🛡️ ${name.toUpperCase()}`, {
    bg: 'rgba(13, 18, 24, 0.94)',
    border: '#f5a623',
    textColor: '#f8fafc',
    fontSize: 44,
    width: 640,
    height: 112,
    scaleX: 3.4,
    scaleY: 0.62,
  });
  bunkerSign.position.set(0, baseY + 4.18, gateZ + 0.15);
  group.add(bunkerSign);

  // Torre de rádio & painéis solares no topo da comporta
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 2.1, 8), steelMat);
  tower.position.set(-2.55, baseY + 4.4, gateZ);
  group.add(tower);
  const dishGroup = new THREE.Group();
  dishGroup.position.set(-2.55, baseY + 5.25, gateZ);
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.24, 12, 1, true), doorMat);
  dish.rotation.x = Math.PI / 2.5;
  dishGroup.add(dish);
  group.add(dishGroup);
  animatables.radars.push(dishGroup);

  for (const sx of [1.25, 2.35]) {
    const panel = addBox(group, 0.92, 0.08, 0.68, makeMat('#1d4ed8', 0.25, 0.6), sx, baseY + 3.68, gateZ);
    panel.rotation.x = 0.35;
  }

  // 3. Mesa Holográfica Central no Átrio (ponto de encontro da equipe)
  const hubZ = -1.2;
  const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.72, 14), steelMat);
  tableBase.position.set(0, baseY + 0.42, hubZ);
  tableBase.castShadow = true;
  tableBase.receiveShadow = true;
  group.add(tableBase);
  colliders.push({
    position: new THREE.Vector3(0, baseY + 0.42, hubZ),
    radius: 1.05,
    blocks: 2,
    boxBounds: { minX: -1.0, maxX: 1.0, minZ: hubZ - 1.0, maxZ: hubZ + 1.0, topY: baseY + 0.82 },
    climbable: false,
    isStatic: true,
  });
  const holoRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.05, 8, 24), glowCyan);
  holoRing.rotation.x = Math.PI / 2;
  holoRing.position.set(0, baseY + 0.85, hubZ);
  group.add(holoRing);
  const holoCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), glowCyan);
  holoCore.position.set(0, baseY + 1.25, hubZ);
  group.add(holoCore);
  animatables.floaters.push({ obj: holoCore, baseY: baseY + 1.25, phase: 0 });
  animatables.radars.push(holoCore);

  // 4. Monta as salas escolhidas e marca os espaços livres de expansão
  const placementMap = new Map<number, string>();
  placements.forEach((p) => {
    if (p.slotIndex >= 0 && p.slotIndex < BUNKER_SLOTS.length) {
      placementMap.set(p.slotIndex, p.roomId);
    }
  });

  const addRoom = (slotIndex: number, roomId: string, startProgress = 0): BuiltRoomHandle | null => {
    const slot = BUNKER_SLOTS[slotIndex];
    const room = getRoomById(roomId);
    if (!slot || !room || builtRooms.has(slotIndex)) return null;

    const oldPad = emptyPads.get(slotIndex);
    if (oldPad) {
      group.remove(oldPad);
      emptyPads.delete(slotIndex);
    }

    const handle = buildSingleRoomModule(slot, room, baseY, colliders, animatables, startProgress);
    group.add(handle.group);
    builtRooms.set(slotIndex, handle);
    return handle;
  };

  BUNKER_SLOTS.forEach((slot, i) => {
    const roomId = placementMap.get(slot.index);
    if (roomId) {
      // Escalonamento suave de entrada: cada sala se ergue em sequência rápida ao criar o bunker!
      const stagger = instant ? 1 : -i * 0.14;
      addRoom(slot.index, roomId, stagger);
    } else {
      const pad = buildEmptySlotPad(slot, baseY);
      group.add(pad);
      emptyPads.set(slot.index, pad);
    }
  });

  // 5. Cenário ao redor do bunker (árvores / cactos / rochas do bioma)
  buildEnvironmentProps(group, biome, groundAt);

  return {
    group,
    colliders,
    builtRooms,
    addRoom: (slotIndex: number, roomId: string) => addRoom(slotIndex, roomId, 0),
    update(time: number, dt: number): void {
      // Animação real de montagem das salas (efeito pop-in estrutural)
      for (const built of builtRooms.values()) {
        if (built.animProgress < 1) {
          built.animProgress = Math.min(1, built.animProgress + dt * 2.1);
          const t = Math.max(0, built.animProgress);
          // Ease-out back sutil para sensação tátil de construção
          const eased = t >= 1 ? 1 : 1 - Math.pow(1 - t, 3);
          built.group.scale.set(1, Math.max(0.04, eased), 1);
        }
      }
      for (const rotor of animatables.turbines) {
        rotor.rotation.y += dt * 3.4;
      }
      for (const radar of animatables.radars) {
        radar.rotation.y += dt * 1.1;
      }
      for (const fl of animatables.floaters) {
        fl.obj.position.y = fl.baseY + Math.sin(time * 2.4 + fl.phase) * 0.11;
      }
      for (const pl of animatables.plants) {
        pl.obj.rotation.z = Math.sin(time * 2.2 + pl.phase) * 0.06;
      }
      const pulse = 0.7 + Math.sin(time * 4.2) * 0.45;
      for (const b of animatables.beacons) {
        b.emissiveIntensity = pulse;
      }
    },
    getNearestRoom(pos: THREE.Vector3, maxDist = 2.85): BuiltRoomHandle | null {
      let best: BuiltRoomHandle | null = null;
      let bestDist = maxDist;
      for (const built of builtRooms.values()) {
        const d = Math.hypot(pos.x - built.slot.x, pos.z - built.slot.z);
        if (d < bestDist) {
          bestDist = d;
          best = built;
        }
      }
      return best;
    },
  };
}

/** Mantido por compatibilidade com importações simples. */
export function buildBunkerRooms(roomIds: string[], groundAt: (x: number, z: number) => number) {
  const placements: BunkerRoomPlacement[] = roomIds.slice(0, BUNKER_SLOTS.length).map((roomId, i) => ({
    slotIndex: i,
    roomId,
  }));
  return buildBunkerComplex({
    name: 'BUNKERED',
    biome: 'grass',
    placements,
    groundAt,
  });
}
