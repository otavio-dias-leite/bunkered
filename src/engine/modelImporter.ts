import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { addSmoothCartoonOutline } from '../render/textureAtlas';

interface BlockbenchElement {
  from?: [number, number, number];
  to?: [number, number, number];
  rotation?: [number, number, number];
  origin?: [number, number, number];
  color?: number;
}

interface BlockbenchModel {
  elements?: BlockbenchElement[];
}

const BB_PALETTE = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'];

function parseBlockbenchJson(raw: string): THREE.Group {
  const data = JSON.parse(raw) as BlockbenchModel;
  const group = new THREE.Group();
  const scale = 0.0625; // 16 unidades Blockbench = 1m

  for (const el of data.elements ?? []) {
    if (!el.from || !el.to) continue;
    const sx = Math.max(0.05, Math.abs(el.to[0] - el.from[0]) * scale);
    const sy = Math.max(0.05, Math.abs(el.to[1] - el.from[1]) * scale);
    const sz = Math.max(0.05, Math.abs(el.to[2] - el.from[2]) * scale);
    const cx = ((el.from[0] + el.to[0]) * 0.5) * scale;
    const cy = ((el.from[1] + el.to[1]) * 0.5) * scale;
    const cz = ((el.from[2] + el.to[2]) * 0.5) * scale;

    const colorHex = BB_PALETTE[(el.color ?? 0) % BB_PALETTE.length];
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(sx, sy, sz),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.72 }),
    );
    mesh.position.set(cx, cy, cz);
    if (el.rotation) {
      mesh.rotation.set(
        THREE.MathUtils.degToRad(el.rotation[0] ?? 0),
        THREE.MathUtils.degToRad(el.rotation[1] ?? 0),
        THREE.MathUtils.degToRad(el.rotation[2] ?? 0),
      );
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addSmoothCartoonOutline(mesh, 0.015);
    group.add(mesh);
  }
  return group;
}

export async function importModelFile(file: File): Promise<{ name: string; root: THREE.Group }> {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const baseName = file.name.replace(/\.[^.]+$/, '') || 'ImportedModel';

  if (ext === 'bbmodel') {
    const text = await file.text();
    return { name: baseName, root: parseBlockbenchJson(text) };
  }

  if (ext === 'obj') {
    const text = await file.text();
    const obj = new OBJLoader().parse(text);
    obj.traverse((c) => {
      if (c instanceof THREE.Mesh) {
        c.castShadow = true;
        c.receiveShadow = true;
        if (!c.material) c.material = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.7 });
      }
    });
    return { name: baseName, root: obj };
  }

  if (ext === 'fbx') {
    const buf = await file.arrayBuffer();
    const fbx = new FBXLoader().parse(buf, '');
    fbx.scale.setScalar(0.01);
    fbx.traverse((c) => {
      if (c instanceof THREE.Mesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });
    return { name: baseName, root: fbx };
  }

  throw new Error(`Formato não suportado: .${ext} (use .bbmodel, .obj ou .fbx)`);
}
