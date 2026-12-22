import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { addSmoothCartoonOutline } from '../render/textureAtlas';

type Vec3Tuple = [number, number, number];
interface BlockbenchRotation { angle?: number; axis?: 'x' | 'y' | 'z'; origin?: Vec3Tuple; }
interface BlockbenchElement { name?: string; from?: Vec3Tuple; to?: Vec3Tuple; rotation?: Vec3Tuple | BlockbenchRotation; origin?: Vec3Tuple; color?: number | string; }
interface BlockbenchModel { name?: string; meta?: { format_version?: string; model_format?: string }; elements?: BlockbenchElement[]; }

const BB_PALETTE = ['#263241', '#64748b', '#a6b0bb', '#d99b36', '#49c7d9', '#65734f', '#9b513d', '#c8b78c'];

function isVec3(value: unknown): value is Vec3Tuple {
  return Array.isArray(value) && value.length === 3 && value.every((axis) => typeof axis === 'number' && Number.isFinite(axis));
}

function parseBlockbenchJson(raw: string): THREE.Group {
  let data: BlockbenchModel;
  try { data = JSON.parse(raw) as BlockbenchModel; }
  catch (error) {
    const reason = error instanceof Error ? error.message : 'JSON inválido';
    throw new Error('Arquivo Blockbench inválido: ' + reason);
  }
  if (!Array.isArray(data.elements)) throw new Error('Modelo Blockbench sem a lista elements.');

  const group = new THREE.Group();
  group.name = data.name || 'BlockbenchModel';
  const scale = 1 / 16;
  for (const [index, element] of data.elements.entries()) {
    if (!isVec3(element.from) || !isVec3(element.to)) continue;
    const dimensions: Vec3Tuple = [
      Math.abs(element.to[0] - element.from[0]),
      Math.abs(element.to[1] - element.from[1]),
      Math.abs(element.to[2] - element.from[2])
    ];
    if (dimensions.some((value) => value <= 0)) continue;
    const center: Vec3Tuple = [
      (element.from[0] + element.to[0]) * 0.5,
      (element.from[1] + element.to[1]) * 0.5,
      (element.from[2] + element.to[2]) * 0.5
    ];
    const color = typeof element.color === 'string' ? element.color : BB_PALETTE[Math.abs(Math.trunc(element.color ?? 0)) % BB_PALETTE.length];
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(dimensions[0] * scale, dimensions[1] * scale, dimensions[2] * scale),
      new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.08 })
    );
    mesh.name = element.name || 'Cube_' + (index + 1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addSmoothCartoonOutline(mesh, 0.015);

    // Blockbench cube rotations use degrees around element.origin; keep legacy arrays supported.
    let rotationVector: Vec3Tuple | null = null;
    let pivotOrigin: Vec3Tuple | undefined;
    if (Array.isArray(element.rotation) && isVec3(element.rotation)) {
      rotationVector = element.rotation;
      pivotOrigin = isVec3(element.origin) ? element.origin : undefined;
    } else if (element.rotation && !Array.isArray(element.rotation)) {
      const rotation = element.rotation as BlockbenchRotation;
      if (rotation.axis === 'x' || rotation.axis === 'y' || rotation.axis === 'z') {
        const angle = Number(rotation.angle ?? 0);
        if (Number.isFinite(angle)) {
          rotationVector = [0, 0, 0];
          rotationVector[rotation.axis === 'x' ? 0 : rotation.axis === 'y' ? 1 : 2] = angle;
          pivotOrigin = isVec3(rotation.origin) ? rotation.origin : undefined;
        }
      }
    }
    if (rotationVector && rotationVector.some((value) => value !== 0)) {
      const pivot = pivotOrigin ?? center;
      const pivotGroup = new THREE.Group();
      pivotGroup.name = mesh.name + '_pivot';
      pivotGroup.position.set(pivot[0] * scale, pivot[1] * scale, pivot[2] * scale);
      mesh.position.set((center[0] - pivot[0]) * scale, (center[1] - pivot[1]) * scale, (center[2] - pivot[2]) * scale);
      pivotGroup.rotation.set(THREE.MathUtils.degToRad(rotationVector[0]), THREE.MathUtils.degToRad(rotationVector[1]), THREE.MathUtils.degToRad(rotationVector[2]));
      pivotGroup.add(mesh);
      group.add(pivotGroup);
    } else {
      mesh.position.set(center[0] * scale, center[1] * scale, center[2] * scale);
      group.add(mesh);
    }
  }
  if (group.children.length === 0) throw new Error('O modelo Blockbench não contém cubos válidos para importar.');
  return group;
}

export async function importModelFile(file: File): Promise<{ name: string; root: THREE.Group }> {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const baseName = file.name.replace(/\.[^.]+$/, '') || 'ImportedModel';
  if (ext === 'bbmodel') {
    const root = parseBlockbenchJson(await file.text());
    root.name = baseName;
    return { name: baseName, root };
  }
  if (ext === 'obj') {
    const obj = new OBJLoader().parse(await file.text());
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (!child.material) child.material = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.7 });
      }
    });
    return { name: baseName, root: obj };
  }
  if (ext === 'fbx') {
    const buffer = await file.arrayBuffer();
    const fbx = new FBXLoader().parse(buffer, '');
    fbx.scale.setScalar(0.01);
    fbx.traverse((child) => { if (child instanceof THREE.Mesh) { child.castShadow = true; child.receiveShadow = true; } });
    return { name: baseName, root: fbx };
  }
  throw new Error('Formato não suportado: .' + ext + ' (use .bbmodel, .obj ou .fbx)');
}
