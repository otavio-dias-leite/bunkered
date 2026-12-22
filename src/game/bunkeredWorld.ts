import * as THREE from 'three';
import type { ColliderBody } from '../physics/collision';
import {
  BORDER_RADIUS,
  CELL_SIZE,
  ENTRY_CELL,
  FLOOR_HEIGHT,
  cellKey,
  cellToWorld,
  computeCellOpenings,
  getBuildableCandidateCoords,
  isVerticalConnector,
  type BunkerCell,
  type CellCoord,
  type CellKind,
} from './bunkerGrid';
import { getRoomById, type BunkerBiome, type BunkerConfig } from './bunkeredData';

const STAIR_HALF_RUN = Math.min(CELL_SIZE * 0.3, 2.45);
const STAIR_HALF_WIDTH = 1.35;
const ROOM_FURNITURE_SCALE = 1.28;

export interface RoomWorkSpot {
  cell: BunkerCell;
  roomId: CellKind;
  nome: string;
  acaoLabel: string;
  position: THREE.Vector3;
  doorPos: THREE.Vector3;
  accentColor: string;
}

export interface ElevatorColumn {
  gx: number;
  gz: number;
  levels: number[]; // sorted descending e.g. [0, -1, -2] where 0 is surface if connected to entry
  platform: THREE.Group;
  currentY: number;
  targetY: number;
}

export interface BunkerWorldHandle {
  group: THREE.Group;
  colliders: ColliderBody[];
  workSpots: RoomWorkSpot[];
  elevatorColumns: ElevatorColumn[];
  spawnPoint: THREE.Vector3;
  surfaceEntrancePoint: THREE.Vector3;
  builderPickMeshes: THREE.Mesh[];
  update: (time: number, dt: number) => void;
  setBuilderMode: (active: boolean, activeLevel: number, selectedKind: CellKind | 'erase') => void;
  setHoveredCoord: (coord: CellCoord | null) => void;
  getFloorHeightAt: (x: number, currentY: number, z: number) => number;
  findCellAtWorld: (x: number, y: number, z: number) => BunkerCell | null;
  findElevatorAt: (x: number, z: number) => ElevatorColumn | null;
  moveElevator: (col: ElevatorColumn, direction: 1 | -1) => number | null;
  dispose: () => void;
}

export interface DestroyedWorldHandle {
  group: THREE.Group;
  colliders: ColliderBody[];
  returnPortalPos: THREE.Vector3;
  spiderSpawns: THREE.Vector3[];
  update: (time: number, dt: number) => void;
  dispose: () => void;
}

function makeWallSignTexture(title: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0c121e';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 256, 7);
  ctx.fillRect(0, 57, 256, 7);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 9, 248, 46);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 26px Oxanium, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase().slice(0, 14), 128, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#243041';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 62, 62);
  ctx.strokeRect(65, 1, 62, 62);
  ctx.strokeRect(1, 65, 62, 62);
  ctx.strokeRect(65, 65, 62, 62);
  for (let i = 0; i < 160; i++) {
    const x = (i * 47) % 128;
    const y = (i * 83) % 128;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#3f4d61';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillRect(64, 64, 64, 64);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 64, 64);
  ctx.strokeRect(64, 0, 64, 64);
  ctx.strokeRect(0, 64, 64, 64);
  ctx.strokeRect(64, 64, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHazardStripeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, 128, 32);
  ctx.fillStyle = '#111827';
  for (let x = -32; x < 160; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 12, 0);
    ctx.lineTo(x + 2, 32);
    ctx.lineTo(x - 10, 32);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addBoxCollider(
  colliders: ColliderBody[],
  cx: number,
  cz: number,
  w: number,
  d: number,
  topY: number,
  minY = topY - 3.0,
): void {
  colliders.push({
    position: new THREE.Vector3(cx, topY, cz),
    radius: Math.max(w, d) * 0.5,
    blocks: 1,
    boxBounds: {
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      topY,
      minY,
    },
    climbable: false,
    isStatic: true,
  });
}

function addSurfaceProps(group: THREE.Group, biome: BunkerBiome, colliders: ColliderBody[]): void {
  const positions: Array<[number, number, number]> = [
    [-10, 0, -9],
    [11, 0, -8],
    [-12, 0, 6],
    [12, 0, 7],
    [-7, 0, -14],
    [8, 0, -13],
    [-14, 0, -1],
    [14, 0, -2],
  ];

  const woodMat = new THREE.MeshStandardMaterial({ color: '#784c2e', roughness: 0.9 });
  const rockMat = new THREE.MeshStandardMaterial({ color: '#7c766c', roughness: 0.95 });

  for (let i = 0; i < positions.length; i++) {
    const [x, y, z] = positions[i];
    if (biome === 'desert') {
      if (i % 2 === 0) {
        // Low-poly cactus
        const cactusMat = new THREE.MeshStandardMaterial({ color: '#2f7a44', roughness: 0.85 });
        const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 0.45), cactusMat);
        trunk.position.set(x, y + 1.1, z);
        const armL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.32, 0.32), cactusMat);
        armL.position.set(x - 0.42, y + 1.35, z);
        const armLUp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.32), cactusMat);
        armLUp.position.set(x - 0.62, y + 1.68, z);
        const armR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.32), cactusMat);
        armR.position.set(x + 0.38, y + 1.05, z);
        group.add(trunk, armL, armLUp, armR);
        addBoxCollider(colliders, x, z, 0.9, 0.9, 2.2, 0);
      } else {
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.95 + (i % 3) * 0.25, 0),
          new THREE.MeshStandardMaterial({ color: '#c49059', roughness: 0.94 }),
        );
        rock.position.set(x, y + 0.55, z);
        rock.scale.set(1.2, 0.75, 1.0);
        group.add(rock);
        addBoxCollider(colliders, x, z, 1.6, 1.4, 1.3, 0);
      }
    } else if (biome === 'beach') {
      if (i % 2 === 0) {
        // Palm tree
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 3.6, 6), woodMat);
        trunk.position.set(x, y + 1.8, z);
        trunk.rotation.z = (i % 4 === 0 ? 1 : -1) * 0.12;
        const leafMat = new THREE.MeshStandardMaterial({ color: '#2ca04c', roughness: 0.8 });
        group.add(trunk);
        for (let f = 0; f < 5; f++) {
          const ang = (f / 5) * Math.PI * 2;
          const frond = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.55), leafMat);
          frond.position.set(x + Math.cos(ang) * 0.75, y + 3.55, z + Math.sin(ang) * 0.75);
          frond.rotation.y = -ang;
          frond.rotation.z = -0.25;
          group.add(frond);
        }
        addBoxCollider(colliders, x, z, 0.7, 0.7, 3.6, 0);
      } else {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), rockMat);
        rock.position.set(x, y + 0.4, z);
        rock.scale.set(1.3, 0.6, 1.1);
        group.add(rock);
      }
    } else if (biome === 'ship') {
      // Sci-fi deck crate / antenna pylon
      const hullMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.45, roughness: 0.45 });
      const glowMat = new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.9,
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.3), hullMat);
      base.position.set(x, y + 0.55, z);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.14, 1.34), glowMat);
      stripe.position.set(x, y + 0.85, z);
      group.add(base, stripe);
      if (i % 2 === 0) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.2, 6), hullMat);
        mast.position.set(x, y + 2.1, z);
        const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), glowMat);
        beacon.position.set(x, y + 3.25, z);
        group.add(mast, beacon);
      }
      addBoxCollider(colliders, x, z, 1.35, 1.35, 1.3, 0);
    } else {
      // Grass or Snow stylized pine
      const leafColor = biome === 'snow' ? '#dceeff' : '#2d7a47';
      const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.85 });
      const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.2, 0.36), woodMat);
      trunk.position.set(x, y + 0.6, z);
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.8, 6), leafMat);
      c1.position.set(x, y + 1.8, z);
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.5, 6), leafMat);
      c2.position.set(x, y + 2.8, z);
      group.add(trunk, c1, c2);
      addBoxCollider(colliders, x, z, 0.9, 0.9, 3.0, 0);
    }
  }
}

function addRoomFurniture(
  roomGroup: THREE.Group,
  kind: CellKind,
  accentHex: string,
  animatables: Array<(time: number) => void>,
): void {
  const metalMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.4 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.6 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.25,
    roughness: 0.45,
  });

  if (kind === 'dormitorio') {
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 1.0), metalMat);
    bedFrame.position.set(-1.1, 0.35, -1.1);
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.2, 0.92),
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.8 }),
    );
    mattress.position.set(-1.1, 0.56, -1.1);
    const pillow = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.14, 0.68),
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.85 }),
    );
    pillow.position.set(-1.62, 0.72, -1.1);
    const locker = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.7, 0.6), darkMat);
    locker.position.set(1.4, 0.85, -1.35);
    roomGroup.add(bedFrame, mattress, pillow, locker);
  } else if (kind === 'cozinha') {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.88, 0.85), metalMat);
    counter.position.set(0, 0.44, -1.45);
    const stove = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.65), darkMat);
    stove.position.set(-0.5, 0.95, -1.45);
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.18, 8), accentMat);
    pan.position.set(-0.5, 1.1, -1.45);
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.72, 0.85), new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.8 }));
    table.position.set(1.1, 0.36, 0.9);
    roomGroup.add(counter, stove, pan, table);
  } else if (kind === 'enfermaria') {
    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.48, 0.95),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.7 }),
    );
    bed.position.set(-1.05, 0.44, -1.1);
    const crossH = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.18, 0.08),
      new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.5 }),
    );
    crossH.position.set(0.95, 1.7, -1.92);
    const crossV = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.66, 0.08),
      new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.5 }),
    );
    crossV.position.set(0.95, 1.7, -1.92);
    const medCab = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.3, 0.55), metalMat);
    medCab.position.set(1.35, 0.65, -1.4);
    roomGroup.add(bed, crossH, crossV, medCab);
  } else if (kind === 'horta') {
    const soilMat = new THREE.MeshStandardMaterial({ color: '#4c321d', roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.75 });
    for (const sx of [-1.05, 1.05]) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.55, 1.6), metalMat);
      box.position.set(sx, 0.28, -0.95);
      const soil = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.14, 1.46), soilMat);
      soil.position.set(sx, 0.56, -0.95);
      roomGroup.add(box, soil);
      for (let p = 0; p < 3; p++) {
        const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), leafMat);
        plant.position.set(sx + (p - 1) * 0.38, 0.82, -0.95 + (p % 2 === 0 ? 0.25 : -0.25));
        roomGroup.add(plant);
      }
    }
  } else if (kind === 'seguranca') {
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.9), darkMat);
    desk.position.set(0, 0.42, -1.35);
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.72, 0.12),
      new THREE.MeshStandardMaterial({ color: '#4f46e5', emissive: '#3730a3', emissiveIntensity: 0.75 }),
    );
    screen.position.set(0, 1.32, -1.55);
    const radarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.45, 8), metalMat);
    radarBase.position.set(1.35, 0.22, -1.2);
    const radarDish = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.25, 8), accentMat);
    radarDish.position.set(1.35, 0.72, -1.2);
    radarDish.rotation.x = Math.PI * 0.35;
    roomGroup.add(desk, screen, radarBase, radarDish);
    animatables.push((t) => {
      radarDish.rotation.y = t * 1.9;
    });
  } else if (kind === 'tesouraria') {
    const vault = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.85, 1.1), darkMat);
    vault.position.set(0, 0.92, -1.3);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 14), accentMat);
    wheel.position.set(0, 0.98, -0.72);
    const goldStack = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.42, 0.55),
      new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.75, roughness: 0.25 }),
    );
    goldStack.position.set(1.35, 0.21, -1.2);
    roomGroup.add(vault, wheel, goldStack);
    animatables.push((t) => {
      wheel.rotation.z = Math.sin(t * 0.9) * 0.6;
    });
  } else if (kind === 'gerador') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.35, 1.1), darkMat);
    body.position.set(0, 0.68, -1.2);
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 1.45, 10),
      new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#0891b2', emissiveIntensity: 0.95 }),
    );
    core.position.set(0, 0.8, -1.2);
    roomGroup.add(body, core);
    animatables.push((t) => {
      core.rotation.y = t * 2.6;
    });
  } else if (kind === 'laboratorio') {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 0.85), metalMat);
    bench.position.set(0, 0.42, -1.4);
    const flask1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 0.52, 8),
      new THREE.MeshStandardMaterial({ color: '#2dd4bf', emissive: '#0d9488', emissiveIntensity: 0.8 }),
    );
    flask1.position.set(-0.5, 1.12, -1.35);
    const flask2 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.85 }),
    );
    flask2.position.set(0.55, 1.25, -1.35);
    roomGroup.add(bench, flask1, flask2);
    animatables.push((t) => {
      flask2.rotation.y = t * 1.5;
      flask2.position.y = 1.22 + Math.sin(t * 2.4) * 0.08;
    });
  }
}

export function buildBunkerWorld(config: BunkerConfig): BunkerWorldHandle {
  const group = new THREE.Group();
  const colliders: ColliderBody[] = [];
  const workSpots: RoomWorkSpot[] = [];
  const elevatorColumns: ElevatorColumn[] = [];
  const animatables: Array<(time: number) => void> = [];
  const builderPickMeshes: THREE.Mesh[] = [];
  const ceilingMeshes: Array<{ level: number; mesh: THREE.Object3D }> = [];
  const southCutawayWalls: Array<{ level: number; mesh: THREE.Object3D }> = [];

  const concreteTex = makeConcreteTexture();
  const floorTex = makeFloorTileTexture();
  const hazardTex = makeHazardStripeTexture();

  const wallMat = new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.88, metalness: 0.12 });
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.8, metalness: 0.15 });
  const ceilingMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.55, roughness: 0.35 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.45, roughness: 0.45 });
  const hazardMat = new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.7 });

  // =========================================================================
  // 1. SURFACE EXTERIOR ENTRANCE (ONLY A SMALL BLOCK PAD + ARMORED BLAST DOOR)
  // =========================================================================
  const surfaceGroup = new THREE.Group();
  group.add(surfaceGroup);

  // Small concrete perimeter pad framing the 3.5x3.5 shaft opening (no building above door!)
  const padStrips: Array<[number, number, number, number]> = [
    [0, -2.95, 8.4, 2.5], // north
    [0, 2.95, 8.4, 2.5], // south
    [-2.95, 0, 2.5, 3.4], // west
    [2.95, 0, 2.5, 3.4], // east
  ];
  for (const [px, pz, pw, pd] of padStrips) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.24, pd), wallMat);
    slab.position.set(px, -0.07, pz);
    slab.receiveShadow = true;
    surfaceGroup.add(slab);
  }

  // Hazard border around the shaft opening
  const hazardRimN = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 0.24), hazardMat);
  hazardRimN.position.set(0, 0.04, -1.82);
  const hazardRimS = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 0.24), hazardMat);
  hazardRimS.position.set(0, 0.04, 1.82);
  const hazardRimW = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 3.4), hazardMat);
  hazardRimW.position.set(-1.82, 0.04, 0);
  const hazardRimE = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 3.4), hazardMat);
  hazardRimE.position.set(1.82, 0.04, 0);
  surfaceGroup.add(hazardRimN, hazardRimS, hazardRimW, hazardRimE);

  // Armored exterior bunker door frame at the south entry edge (nothing built above it)
  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.75, 0.65), darkSteelMat);
  pillarL.position.set(-1.9, 1.38, 1.95);
  const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.75, 0.65), darkSteelMat);
  pillarR.position.set(1.9, 1.38, 1.95);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.62, 0.72), darkSteelMat);
  lintel.position.set(0, 2.82, 1.95);
  const signTex = makeWallSignTexture(config.name || 'BUNKER', '#38bdf8');
  const signPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.56),
    new THREE.MeshBasicMaterial({ map: signTex }),
  );
  signPlane.position.set(0, 2.82, 2.33);

  // Open armored blast doors hinged to left & right sides
  const doorLeafL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 1.35), steelMat);
  doorLeafL.position.set(-2.22, 1.18, 2.65);
  doorLeafL.rotation.y = 0.25;
  const doorLeafR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 1.35), steelMat);
  doorLeafR.position.set(2.22, 1.18, 2.65);
  doorLeafR.rotation.y = -0.25;

  // Low safety railing on north, west, east edges of shaft opening so player enters from south door
  const railN = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.92, 0.14), steelMat);
  railN.position.set(0, 0.46, -1.86);
  const railW = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 3.8), steelMat);
  railW.position.set(-1.86, 0.46, 0);
  const railE = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 3.8), steelMat);
  railE.position.set(1.86, 0.46, 0);

  surfaceGroup.add(pillarL, pillarR, lintel, signPlane, doorLeafL, doorLeafR, railN, railW, railE);

  // Surface door pillars & back railing colliders (only at y >= 0)
  addBoxCollider(colliders, -1.9, 1.95, 0.6, 0.7, 2.9, 0);
  addBoxCollider(colliders, 1.9, 1.95, 0.6, 0.7, 2.9, 0);
  addBoxCollider(colliders, 0, -1.86, 3.9, 0.24, 1.2, 0);
  addBoxCollider(colliders, -1.86, 0, 0.24, 3.9, 1.2, 0);
  addBoxCollider(colliders, 1.86, 0, 0.24, 3.9, 1.2, 0);

  // Subtle surface perimeter fog boundary ring at BORDER_RADIUS
  const borderRingMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
  });
  const borderRing = new THREE.Mesh(
    new THREE.RingGeometry(BORDER_RADIUS - 0.18, BORDER_RADIUS + 0.18, 48),
    borderRingMat,
  );
  borderRing.rotation.x = -Math.PI / 2;
  borderRing.position.y = 0.04;
  surfaceGroup.add(borderRing);

  // Biome surface props around the concrete pad
  addSurfaceProps(surfaceGroup, config.biome, colliders);

  // =========================================================================
  // 2. UNDERGROUND 3D BUNKER CELLS (level = -1, -2, -3)
  // =========================================================================
  const cells = config.cells;
  const cellMap = new Map<string, BunkerCell>();
  for (const c of cells) {
    cellMap.set(cellKey(c.gx, c.level, c.gz), c);
  }

  const HALF = CELL_SIZE / 2;
  const WALL_T = 0.26;
  const DOOR_W = 2.65;
  const DOOR_H = 2.95;
  const SHAFT_HALF = 1.48;
  let activeLights = 0;

  // Track vertical elevator columns by (gx, gz)
  const elevatorByCol = new Map<string, Set<number>>();

  for (const cell of cells) {
    const pos = cellToWorld(cell.gx, cell.level, cell.gz);
    const openings = computeCellOpenings(cell, cellMap);
    const roomInfo = getRoomById(cell.kind);
    const accentHex = roomInfo?.cor ?? '#38bdf8';

    const cellGroup = new THREE.Group();
    cellGroup.position.set(pos.x, pos.y, pos.z);
    group.add(cellGroup);

    // --- Floor slab (with shaft hole if vertical connector goes down) ---
    if (openings.floorShaft) {
      const stripW = HALF - SHAFT_HALF;
      const stripLen = CELL_SIZE;
      const fN = new THREE.Mesh(new THREE.BoxGeometry(stripLen, 0.2, stripW), floorMat);
      fN.position.set(0, -0.1, -(SHAFT_HALF + stripW / 2));
      const fS = new THREE.Mesh(new THREE.BoxGeometry(stripLen, 0.2, stripW), floorMat);
      fS.position.set(0, -0.1, SHAFT_HALF + stripW / 2);
      const fW = new THREE.Mesh(new THREE.BoxGeometry(stripW, 0.2, SHAFT_HALF * 2), floorMat);
      fW.position.set(-(SHAFT_HALF + stripW / 2), -0.1, 0);
      const fE = new THREE.Mesh(new THREE.BoxGeometry(stripW, 0.2, SHAFT_HALF * 2), floorMat);
      fE.position.set(SHAFT_HALF + stripW / 2, -0.1, 0);
      cellGroup.add(fN, fS, fW, fE);
    } else {
      const floor = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE, 0.2, CELL_SIZE), floorMat);
      floor.position.set(0, -0.1, 0);
      floor.receiveShadow = true;
      cellGroup.add(floor);
    }

    // Recess Subsolo 1 ceilings/walls slightly below y = 0 so they never Z-fight with the surface plane
    const topInset = cell.level === -1 ? 0.18 : 0;
    const wallH = FLOOR_HEIGHT - topInset;

    // --- Ceiling slab (hidden in cutaway builder mode) ---
    const ceilingHolder = new THREE.Group();
    if (openings.ceilingShaft) {
      const stripW = HALF - SHAFT_HALF;
      const cN = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE, 0.16, stripW), ceilingMat);
      cN.position.set(0, wallH - 0.08, -(SHAFT_HALF + stripW / 2));
      const cS = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE, 0.16, stripW), ceilingMat);
      cS.position.set(0, wallH - 0.08, SHAFT_HALF + stripW / 2);
      const cW = new THREE.Mesh(new THREE.BoxGeometry(stripW, 0.16, SHAFT_HALF * 2), ceilingMat);
      cW.position.set(-(SHAFT_HALF + stripW / 2), wallH - 0.08, 0);
      const cE = new THREE.Mesh(new THREE.BoxGeometry(stripW, 0.16, SHAFT_HALF * 2), ceilingMat);
      cE.position.set(SHAFT_HALF + stripW / 2, wallH - 0.08, 0);
      ceilingHolder.add(cN, cS, cW, cE);
    } else {
      const ceil = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE, 0.16, CELL_SIZE), ceilingMat);
      ceil.position.set(0, wallH - 0.08, 0);
      ceilingHolder.add(ceil);
    }

    // Emissive ceiling LED bar
    const ledBar = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.08, 0.24),
      new THREE.MeshBasicMaterial({ color: accentHex }),
    );
    ledBar.position.set(0, wallH - 0.2, 0);
    ceilingHolder.add(ledBar);
    cellGroup.add(ceilingHolder);
    ceilingMeshes.push({ level: cell.level, mesh: ceilingHolder });

    if (activeLights < 4) {
      const pt = new THREE.PointLight('#dbeafe', 2.8, 16, 1.5);
      pt.position.set(0, wallH - 0.5, 0);
      cellGroup.add(pt);
      activeLights++;
    }

    // --- Helper to build solid wall or wide open doorway ---
    const buildWall = (
      side: 'north' | 'south' | 'west' | 'east',
      isOpen: boolean,
    ): void => {
      const wallHolder = new THREE.Group();
      const isZ = side === 'north' || side === 'south';
      const offset = side === 'north' || side === 'west' ? -HALF + WALL_T / 2 : HALF - WALL_T / 2;

      if (!isOpen) {
        const geo = isZ
          ? new THREE.BoxGeometry(CELL_SIZE, wallH, WALL_T)
          : new THREE.BoxGeometry(WALL_T, wallH, CELL_SIZE);
        const mesh = new THREE.Mesh(geo, wallMat);
        mesh.position.set(isZ ? 0 : offset, wallH / 2, isZ ? offset : 0);
        wallHolder.add(mesh);

        // Add collider for solid wall inside this floor's Y range
        const wx = pos.x + (isZ ? 0 : offset);
        const wz = pos.z + (isZ ? offset : 0);
        addBoxCollider(
          colliders,
          wx,
          wz,
          isZ ? CELL_SIZE : WALL_T + 0.14,
          isZ ? WALL_T + 0.14 : CELL_SIZE,
          pos.y + wallH,
          pos.y,
        );
      } else {
        // Open doorway: left jamb + right jamb + top lintel
        const sideW = (CELL_SIZE - DOOR_W) / 2;
        const lintelH = wallH - DOOR_H;
        const j1 = new THREE.Mesh(
          isZ
            ? new THREE.BoxGeometry(sideW, wallH, WALL_T)
            : new THREE.BoxGeometry(WALL_T, wallH, sideW),
          wallMat,
        );
        const j2 = new THREE.Mesh(
          isZ
            ? new THREE.BoxGeometry(sideW, wallH, WALL_T)
            : new THREE.BoxGeometry(WALL_T, wallH, sideW),
          wallMat,
        );
        const top = new THREE.Mesh(
          isZ
            ? new THREE.BoxGeometry(DOOR_W, lintelH, WALL_T)
            : new THREE.BoxGeometry(WALL_T, lintelH, DOOR_W),
          darkSteelMat,
        );
        const sideCenter = DOOR_W / 2 + sideW / 2;
        if (isZ) {
          j1.position.set(-sideCenter, wallH / 2, offset);
          j2.position.set(sideCenter, wallH / 2, offset);
          top.position.set(0, DOOR_H + lintelH / 2, offset);
        } else {
          j1.position.set(offset, wallH / 2, -sideCenter);
          j2.position.set(offset, wallH / 2, sideCenter);
          top.position.set(offset, DOOR_H + lintelH / 2, 0);
        }
        wallHolder.add(j1, j2, top);

        // Colliders for doorway jambs only (center doorway remains wide open!)
        if (isZ) {
          addBoxCollider(colliders, pos.x - sideCenter, pos.z + offset, sideW, WALL_T + 0.1, pos.y + wallH, pos.y);
          addBoxCollider(colliders, pos.x + sideCenter, pos.z + offset, sideW, WALL_T + 0.1, pos.y + wallH, pos.y);
        } else {
          addBoxCollider(colliders, pos.x + offset, pos.z - sideCenter, WALL_T + 0.1, sideW, pos.y + FLOOR_HEIGHT, pos.y);
          addBoxCollider(colliders, pos.x + offset, pos.z + sideCenter, WALL_T + 0.1, sideW, pos.y + FLOOR_HEIGHT, pos.y);
        }
      }

      cellGroup.add(wallHolder);
      if (side === 'south' && !isOpen) {
        southCutawayWalls.push({ level: cell.level, mesh: wallHolder });
      }
    };

    buildWall('north', openings.north);
    buildWall('south', openings.south);
    buildWall('west', openings.west);
    buildWall('east', openings.east);

    // Room wall title plate (north wall if solid, else high lintel)
    if (roomInfo && cell.kind !== 'vazio') {
      const plateTex = makeWallSignTexture(roomInfo.nome, accentHex);
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 0.56),
        new THREE.MeshBasicMaterial({ map: plateTex }),
      );
      plate.position.set(0, FLOOR_HEIGHT - 0.72, -HALF + WALL_T + 0.03);
      cellGroup.add(plate);
    }

    // --- Cell-specific interiors ---
    if (cell.kind === 'elevador') {
      // Four steel vertical elevator rails
      for (const [rx, rz] of [
        [-1.32, -1.32],
        [1.32, -1.32],
        [-1.32, 1.32],
        [1.32, 1.32],
      ]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, FLOOR_HEIGHT, 0.14), steelMat);
        rail.position.set(rx, FLOOR_HEIGHT / 2, rz);
        cellGroup.add(rail);
      }
      const glowBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, FLOOR_HEIGHT - 0.3, 0.08),
        new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
      );
      glowBar.position.set(-1.38, FLOOR_HEIGHT / 2, -1.38);
      cellGroup.add(glowBar);

      const colKey = `${cell.gx},${cell.gz}`;
      const lvSet = elevatorByCol.get(colKey) ?? new Set<number>();
      lvSet.add(cell.level);
      if (cell.gx === ENTRY_CELL.gx && cell.gz === ENTRY_CELL.gz && cell.level === ENTRY_CELL.level) {
        lvSet.add(0); // Connects all the way to exterior surface door!
      }
      elevatorByCol.set(colKey, lvSet);
    } else if (cell.kind === 'escada') {
      // Escada dimensionada pela célula: acompanha o novo pé-direito sem ocupar toda a sala.
      const stepCount = 12;
      const stairRun = STAIR_HALF_RUN * 2;
      const stepDepth = stairRun / stepCount + 0.06;
      const stepMat = new THREE.MeshStandardMaterial({ color: '#d97706', metalness: 0.35, roughness: 0.5 });
      for (let s = 0; s < stepCount; s++) {
        const t = (s + 0.5) / stepCount;
        const sy = t * FLOOR_HEIGHT;
        const sz = STAIR_HALF_RUN - t * stairRun;
        const step = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, stepDepth), stepMat);
        step.position.set(0, sy - 0.11, sz);
        cellGroup.add(step);
      }
      // Corrimãos acompanham a inclinação e a extensão dos degraus.
      for (const sx of [-1.28, 1.28]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, stairRun + 1.1), steelMat);
        rail.position.set(sx, FLOOR_HEIGHT * 0.5 + 0.55, 0);
        rail.rotation.x = Math.atan2(FLOOR_HEIGHT, stairRun);
        cellGroup.add(rail);
      }
    } else if (cell.kind !== 'vazio') {
      const furnitureGroup = new THREE.Group();
      furnitureGroup.scale.setScalar(ROOM_FURNITURE_SCALE);
      cellGroup.add(furnitureGroup);
      addRoomFurniture(furnitureGroup, cell.kind, accentHex, animatables);
    }

    // Register workable room spot for NPC AI & [E] action
    if (roomInfo && cell.kind !== 'vazio' && cell.kind !== 'elevador' && cell.kind !== 'escada') {
      workSpots.push({
        cell,
        roomId: cell.kind,
        nome: roomInfo.nome,
        acaoLabel: roomInfo.acaoLabel,
        position: new THREE.Vector3(pos.x, pos.y, pos.z + 0.3),
        doorPos: new THREE.Vector3(pos.x, pos.y, pos.z + 0.8),
        accentColor: accentHex,
      });
    }
  }

  // Create animated elevator cabin platforms for each vertical elevator column
  for (const [colKey, lvSet] of elevatorByCol.entries()) {
    const [gx, gz] = colKey.split(',').map(Number);
    const levels = Array.from(lvSet).sort((a, b) => b - a); // descending: [0, -1, -2]
    const startLevel = levels.includes(0) ? 0 : levels[0];
    const startY = startLevel * FLOOR_HEIGHT;

    const platform = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.18, 2.55), steelMat);
    deck.position.y = -0.09;
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(2.62, 0.08, 2.62),
      new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
    );
    trim.position.y = -0.02;
    const backGuard = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.85, 0.08), darkSteelMat);
    backGuard.position.set(0, 0.42, -1.24);
    platform.add(deck, trim, backGuard);

    const worldXZ = cellToWorld(gx, -1, gz);
    platform.position.set(worldXZ.x, startY, worldXZ.z);
    group.add(platform);

    elevatorColumns.push({
      gx,
      gz,
      levels,
      platform,
      currentY: startY,
      targetY: startY,
    });
  }

  // =========================================================================
  // 3. INTERACTIVE 3D BUILDER OVERLAY (GHOST SLOTS + HOVER HIGHLIGHT)
  // =========================================================================
  const builderOverlayGroup = new THREE.Group();
  builderOverlayGroup.visible = false;
  group.add(builderOverlayGroup);

  const hoverOutline = new THREE.Mesh(
    new THREE.BoxGeometry(CELL_SIZE - 0.12, FLOOR_HEIGHT - 0.12, CELL_SIZE - 0.12),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      wireframe: true,
    }),
  );
  hoverOutline.visible = false;
  builderOverlayGroup.add(hoverOutline);

  const rebuildBuilderOverlay = (active: boolean, activeLevel: number, selectedKind: CellKind | 'erase'): void => {
    // Clear previous ghost meshes
    for (const m of builderPickMeshes) {
      builderOverlayGroup.remove(m);
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
    builderPickMeshes.length = 0;

    // Cutaway ceilings and south walls on or above activeLevel during builder mode
    for (const item of ceilingMeshes) {
      item.mesh.visible = !active || item.level < activeLevel;
    }
    for (const item of southCutawayWalls) {
      item.mesh.visible = !active || item.level < activeLevel;
    }
    surfaceGroup.visible = !active || activeLevel === -1;

    builderOverlayGroup.visible = active;
    if (!active) {
      hoverOutline.visible = false;
      return;
    }

    // Add selectable translucent blocks for existing cells on activeLevel (replace or erase)
    for (const cell of cells) {
      if (cell.level !== activeLevel) continue;
      const wp = cellToWorld(cell.gx, cell.level, cell.gz);
      const isEntry =
        cell.gx === ENTRY_CELL.gx && cell.level === ENTRY_CELL.level && cell.gz === ENTRY_CELL.gz;
      const mat = new THREE.MeshBasicMaterial({
        color: selectedKind === 'erase' ? (isEntry ? '#94a3b8' : '#ef4444') : '#60a5fa',
        transparent: true,
        opacity: selectedKind === 'erase' ? 0.24 : 0.08,
        depthWrite: false,
      });
      const hitMesh = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE - 0.3, FLOOR_HEIGHT - 0.3, CELL_SIZE - 0.3), mat);
      hitMesh.position.set(wp.x, wp.y + FLOOR_HEIGHT * 0.5, wp.z);
      hitMesh.userData.builderCell = {
        gx: cell.gx,
        level: cell.level,
        gz: cell.gz,
        occupied: true,
      };
      builderOverlayGroup.add(hitMesh);
      builderPickMeshes.push(hitMesh);
    }

    // Add buildable empty ghost slots on activeLevel
    if (selectedKind !== 'erase') {
      const candidates = getBuildableCandidateCoords(cells, activeLevel, selectedKind);
      const roomColor = getRoomById(selectedKind)?.cor ?? '#38bdf8';
      for (const coord of candidates) {
        const wp = cellToWorld(coord.gx, coord.level, coord.gz);
        const mat = new THREE.MeshBasicMaterial({
          color: roomColor,
          transparent: true,
          opacity: 0.26,
          depthWrite: false,
        });
        const ghost = new THREE.Mesh(
          new THREE.BoxGeometry(CELL_SIZE - 0.26, FLOOR_HEIGHT - 0.26, CELL_SIZE - 0.26),
          mat,
        );
        ghost.position.set(wp.x, wp.y + FLOOR_HEIGHT * 0.5, wp.z);
        ghost.userData.builderCell = {
          gx: coord.gx,
          level: coord.level,
          gz: coord.gz,
          occupied: false,
        };
        const wire = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(CELL_SIZE - 0.24, FLOOR_HEIGHT - 0.24, CELL_SIZE - 0.24)),
          new THREE.LineBasicMaterial({ color: roomColor }),
        );
        ghost.add(wire);
        builderOverlayGroup.add(ghost);
        builderPickMeshes.push(ghost);
      }
    }
  };

  // =========================================================================
  // 4. FLOOR HEIGHT & ELEVATOR QUERIES
  // =========================================================================
  const findElevatorAt = (x: number, z: number): ElevatorColumn | null => {
    const gx = Math.round(x / CELL_SIZE);
    const gz = Math.round(z / CELL_SIZE);
    for (const col of elevatorColumns) {
      if (col.gx === gx && col.gz === gz) {
        const wp = cellToWorld(gx, -1, gz);
        if (Math.abs(x - wp.x) < 1.55 && Math.abs(z - wp.z) < 1.55) {
          return col;
        }
      }
    }
    return null;
  };

  const findCellAtWorld = (x: number, y: number, z: number): BunkerCell | null => {
    const gx = Math.round(x / CELL_SIZE);
    const gz = Math.round(z / CELL_SIZE);
    const level = Math.floor((y + 0.55) / FLOOR_HEIGHT);
    return cellMap.get(cellKey(gx, level, gz)) ?? null;
  };

  const getFloorHeightAt = (x: number, currentY: number, z: number): number => {
    const gx = Math.round(x / CELL_SIZE);
    const gz = Math.round(z / CELL_SIZE);
    const wp = cellToWorld(gx, -1, gz);
    const localX = x - wp.x;
    const localZ = z - wp.z;

    // Check if inside an elevator shaft column
    const elev = findElevatorAt(x, z);
    if (elev) {
      const minY = elev.levels[elev.levels.length - 1] * FLOOR_HEIGHT;
      if (currentY >= minY - 0.5) {
        return elev.currentY;
      }
    }

    // Check if standing in a staircase cell (including descending from surface into (0, -1, 0) stairs!)
    const candidateLevels = [
      Math.floor((currentY + 0.55) / FLOOR_HEIGHT),
      Math.floor((currentY + 0.55) / FLOOR_HEIGHT) - 1,
    ];
    for (const lv of candidateLevels) {
      const cell = cellMap.get(cellKey(gx, lv, gz));
      if (cell && cell.kind === 'escada' && Math.abs(localX) < STAIR_HALF_WIDTH && Math.abs(localZ) < STAIR_HALF_RUN) {
        // A consulta do piso usa a mesma extensão da escada 3D para manter os degraus alinhados.
        const progress = THREE.MathUtils.clamp((STAIR_HALF_RUN - localZ) / (STAIR_HALF_RUN * 2), 0, 1);
        const stairY = lv * FLOOR_HEIGHT + progress * FLOOR_HEIGHT;
        if (Math.abs(currentY - stairY) < 1.85 || currentY > stairY - 0.4) {
          return stairY;
        }
      }
    }

    // On surface (outside shaft opening)
    const inEntryShaft = Math.abs(x) < 1.55 && Math.abs(z) < 1.55;
    if (currentY >= -0.75 && !inEntryShaft) {
      return 0;
    }

    // Underground floor check
    const lv = Math.min(-1, Math.floor((currentY + 0.7) / FLOOR_HEIGHT));
    const cell = cellMap.get(cellKey(gx, lv, gz));
    if (cell) {
      // If standing in shaft hole without platform, look down for next solid floor or elevator
      const openings = computeCellOpenings(cell, cellMap);
      if (openings.floorShaft && Math.abs(localX) < SHAFT_HALF && Math.abs(localZ) < SHAFT_HALF) {
        if (isVerticalConnector(cell.kind)) {
          return lv * FLOOR_HEIGHT;
        }
      }
      return lv * FLOOR_HEIGHT;
    }

    return currentY >= -0.75 ? 0 : -FLOOR_HEIGHT;
  };

  const moveElevator = (col: ElevatorColumn, direction: 1 | -1): number | null => {
    // col.levels is sorted descending e.g. [0, -1, -2]
    let nearestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < col.levels.length; i++) {
      const d = Math.abs(col.levels[i] * FLOOR_HEIGHT - col.targetY);
      if (d < bestDist) {
        bestDist = d;
        nearestIdx = i;
      }
    }
    const nextIdx = direction > 0 ? nearestIdx - 1 : nearestIdx + 1;
    if (nextIdx < 0 || nextIdx >= col.levels.length) return null;
    col.targetY = col.levels[nextIdx] * FLOOR_HEIGHT;
    return col.levels[nextIdx];
  };

  return {
    group,
    colliders,
    workSpots,
    elevatorColumns,
    spawnPoint: new THREE.Vector3(0, 0.1, 4.4),
    surfaceEntrancePoint: new THREE.Vector3(0, 0.1, 4.4),
    builderPickMeshes,
    update(time: number, dt: number): void {
      for (const fn of animatables) fn(time);
      for (const col of elevatorColumns) {
        const diff = col.targetY - col.currentY;
        if (Math.abs(diff) > 0.01) {
          const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 4.2);
          col.currentY += step;
          col.platform.position.y = col.currentY;
        }
      }
    },
    setBuilderMode: rebuildBuilderOverlay,
    setHoveredCoord(coord: CellCoord | null): void {
      if (!coord) {
        hoverOutline.visible = false;
        return;
      }
      const wp = cellToWorld(coord.gx, coord.level, coord.gz);
      hoverOutline.position.set(wp.x, wp.y + FLOOR_HEIGHT * 0.5, wp.z);
      hoverOutline.visible = true;
    },
    getFloorHeightAt,
    findCellAtWorld,
    findElevatorAt,
    moveElevator,
    dispose(): void {
      concreteTex.dispose();
      floorTex.dispose();
      hazardTex.dispose();
      signTex.dispose();
    },
  };
}

/**
 * Builds the Destroyed World exterior zone where the player is teleported upon
 * leaving the bunker perimeter, populated with ruins, embers, a return beacon,
 * and SpiderBot spawn points.
 */
export function buildDestroyedWorld(): DestroyedWorldHandle {
  const group = new THREE.Group();
  const colliders: ColliderBody[] = [];

  const ruinMat = new THREE.MeshStandardMaterial({ color: '#3b3734', roughness: 0.96 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#27272a', metalness: 0.5, roughness: 0.65 });
  const rustMat = new THREE.MeshStandardMaterial({ color: '#7c3a21', roughness: 0.85, metalness: 0.35 });
  const emberMat = new THREE.MeshBasicMaterial({ color: '#f97316' });

  // Ruined concrete walls & highway columns
  const ruins: Array<[number, number, number, number, number, number]> = [
    [-11, 2.6, -9, 4.4, 5.2, 1.1],
    [12, 3.0, -11, 1.4, 6.0, 5.0],
    [-14, 1.8, 4, 3.6, 3.6, 1.2],
    [13, 2.2, 6, 4.2, 4.4, 1.3],
    [-5, 3.5, -18, 1.6, 7.0, 1.6],
    [6, 3.2, -17, 1.6, 6.4, 1.6],
    [0, 1.1, -10, 3.4, 2.2, 0.9],
    [-8, 0.9, -2, 2.4, 1.8, 0.9],
    [8, 0.9, -3, 2.4, 1.8, 0.9],
  ];
  for (let i = 0; i < ruins.length; i++) {
    const [x, y, z, w, h, d] = ruins[i];
    const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), i % 3 === 0 ? rustMat : ruinMat);
    block.position.set(x, y, z);
    block.rotation.z = ((i % 3) - 1) * 0.08;
    block.castShadow = true;
    block.receiveShadow = true;
    group.add(block);
    addBoxCollider(colliders, x, z, w + 0.1, d + 0.1, h + 0.5, 0);
  }

  // Crashed steel beams / wreckage
  const wrecks: Array<[number, number, number]> = [
    [-6, 0.45, -13],
    [9, 0.45, -14],
    [-10, 0.45, 9],
    [10, 0.45, 11],
  ];
  for (const [wx, wy, wz] of wrecks) {
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.9, 1.4), darkMetalMat);
    chassis.position.set(wx, wy, wz);
    chassis.rotation.y = wx * 0.35;
    const glow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.2, 0.45), emberMat);
    glow.position.set(wx, wy + 0.5, wz);
    group.add(chassis, glow);
    addBoxCollider(colliders, wx, wz, 2.4, 1.5, 1.2, 0);
  }

  // Return Portal Beacon to travel back to Bunker
  const returnPortalPos = new THREE.Vector3(0, 0, 9.5);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 0.22, 12), darkMetalMat);
  pad.position.set(returnPortalPos.x, 0.11, returnPortalPos.z);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.12, 8, 24),
    new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.set(returnPortalPos.x, 0.32, returnPortalPos.z);

  const portalSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.72),
    new THREE.MeshBasicMaterial({ map: makeWallSignTexture('BUNKER', '#38bdf8') }),
  );
  portalSign.position.set(returnPortalPos.x, 2.5, returnPortalPos.z);
  group.add(pad, ring, portalSign);

  const emberLight = new THREE.PointLight('#fb923c', 2.6, 20, 1.5);
  emberLight.position.set(0, 4, -8);
  group.add(emberLight);

  const spiderSpawns = [
    new THREE.Vector3(-9, 0.2, -13),
    new THREE.Vector3(9, 0.2, -12),
    new THREE.Vector3(0, 0.2, -19),
    new THREE.Vector3(-14, 0.2, -4),
    new THREE.Vector3(14, 0.2, -5),
  ];

  return {
    group,
    colliders,
    returnPortalPos,
    spiderSpawns,
    update(time: number): void {
      ring.position.y = 0.35 + Math.sin(time * 2.5) * 0.14;
      ring.rotation.z = time * 0.9;
    },
    dispose(): void {
      ruinMat.dispose();
      darkMetalMat.dispose();
      rustMat.dispose();
      emberMat.dispose();
    },
  };
}
