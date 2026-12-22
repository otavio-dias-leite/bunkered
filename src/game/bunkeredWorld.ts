import * as THREE from 'three';
import type { ColliderBody } from '../physics/collision';
import { ROOMS } from './bunkeredData';

const HALF = 3;
const WALL_HEIGHT = 1.8;
const WALL_THICK = 0.3;

function createLabel(text: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(13,16,19,0.78)';
  ctx.fillRect(0, 0, 512, 96);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px Oxanium, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 50, 500);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthWrite: false }));
  sprite.scale.set(1.9, 0.36, 1);
  return sprite;
}

export { createLabel };

/** Centro de cada sala, numa grade de 3 colunas à frente do ponto de entrada. */
export function roomCenter(index: number): { x: number; z: number } {
  return { x: ((index % 3) - 1) * 8, z: -4 - Math.floor(index / 3) * 9 };
}

export function buildBunkerRooms(roomIds: string[], groundAt: (x: number, z: number) => number) {
  const group = new THREE.Group();
  const colliders: ColliderBody[] = [];
  const wallMat = new THREE.MeshStandardMaterial({ color: '#d9d2c3', roughness: 0.9 });

  roomIds.forEach((id, index) => {
    const room = ROOMS.find((r) => r.id === id);
    if (!room) return;
    const { x, z } = roomCenter(index);
    const y = groundAt(x, z);

    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(HALF * 2, 0.06, HALF * 2),
      new THREE.MeshStandardMaterial({ color: room.cor, roughness: 0.85 }),
    );
    floor.position.set(x, y + 0.02, z);
    floor.receiveShadow = true;
    group.add(floor);

    // fundo, esquerda e direita; a frente fica aberta para entrar
    const walls: Array<[number, number, number, number]> = [
      [x, z - HALF, HALF * 2, WALL_THICK],
      [x - HALF, z, WALL_THICK, HALF * 2],
      [x + HALF, z, WALL_THICK, HALF * 2],
    ];
    for (const [wx, wz, sx, sz] of walls) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(sx, WALL_HEIGHT, sz), wallMat);
      wall.position.set(wx, y + WALL_HEIGHT / 2, wz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      group.add(wall);
      colliders.push({
        position: wall.position,
        radius: WALL_THICK / 2,
        blocks: 4,
        boxBounds: { minX: wx - sx / 2, maxX: wx + sx / 2, minZ: wz - sz / 2, maxZ: wz + sz / 2, topY: y + WALL_HEIGHT },
        climbable: false,
        isStatic: true,
      });
    }

    const label = createLabel(`${room.emoji} ${room.nome}`);
    label.position.set(x, y + WALL_HEIGHT + 0.35, z - HALF);
    group.add(label);
  });

  return { group, colliders };
}
