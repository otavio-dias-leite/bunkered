import * as THREE from 'three';

export const BLOCK_HEIGHT = 0.60; // 3 blocos = 1.80m (altura do player)
export const MAX_CLIMB_BLOCKS = 3;

export interface ColliderBody {
  position: THREE.Vector3;
  radius: number;
  blocks: number; // altura em blocos (1..3+)
  mesh?: THREE.Object3D; // se informado, usa Box3 real do modelo 3D
  boxBounds?: { minX: number; maxX: number; minZ: number; maxZ: number; topY: number };
  climbable?: boolean;
  isStatic?: boolean;
}

export interface CollisionResult {
  supportY: number;
  climbToY: number | null;
}

const _tmpBox = new THREE.Box3();

/**
 * Resolve colisão cilindro-cilindro entre o jogador e obstáculos/entidades.
 * Permite escalar objetos de até 3 blocos ao pular na direção deles.
 */
export function resolvePlayerCollisions(
  playerPos: THREE.Vector3,
  playerRadius: number,
  playerVy: number,
  isMoving: boolean,
  obstacles: ColliderBody[],
  weaponTipPos?: THREE.Vector3,
  weaponRadius = 0.18,
): CollisionResult {
  let supportY = -Infinity;
  let climbToY: number | null = null;

  for (const obs of obstacles) {
    let obsTopY = obs.blocks * BLOCK_HEIGHT;
    let obsMinX = obs.position.x - obs.radius;
    let obsMaxX = obs.position.x + obs.radius;
    let obsMinZ = obs.position.z - obs.radius;
    let obsMaxZ = obs.position.z + obs.radius;

    if (obs.boxBounds) {
      obsMinX = obs.boxBounds.minX;
      obsMaxX = obs.boxBounds.maxX;
      obsMinZ = obs.boxBounds.minZ;
      obsMaxZ = obs.boxBounds.maxZ;
      obsTopY = obs.boxBounds.topY;
    } else if (obs.mesh) {
      _tmpBox.setFromObject(obs.mesh);
      if (!_tmpBox.isEmpty()) {
        obsMinX = _tmpBox.min.x;
        obsMaxX = _tmpBox.max.x;
        obsMinZ = _tmpBox.min.z;
        obsMaxZ = _tmpBox.max.z;
        obsTopY = _tmpBox.max.y;
      }
    }

    // Ponto mais próximo no AABB 3D real (em XZ)
    const cx = THREE.MathUtils.clamp(playerPos.x, obsMinX, obsMaxX);
    const cz = THREE.MathUtils.clamp(playerPos.z, obsMinZ, obsMaxZ);
    const dx = playerPos.x - cx;
    const dz = playerPos.z - cz;
    const dist = Math.hypot(dx, dz);

    // Escalada: ao pular em direção a um objeto escalável de até 3 blocos (funciona dentro e fora de buracos)
    if (
      obs.climbable !== false &&
      isMoving &&
      (playerVy > 0.15 || playerPos.y > 0.08) &&
      obs.blocks <= MAX_CLIMB_BLOCKS &&
      dist < playerRadius + 0.15 &&
      playerPos.y < obsTopY
    ) {
      if (climbToY === null || obsTopY > climbToY) {
        climbToY = obsTopY;
      }
      continue;
    }

    if (dist < playerRadius) {
      // Se o jogador está acima do topo real do modelo 3D e caindo, pousa em cima
      if (playerPos.y >= obsTopY - 0.22 && playerVy <= 0) {
        if (obsTopY > supportY) {
          supportY = obsTopY;
        }
        continue;
      }

      // Separação horizontal precisa pelo eixo de menor penetração no AABB 3D
      const overlap = playerRadius - dist;
      if (dist > 0.0001) {
        playerPos.x += (dx / dist) * overlap;
        playerPos.z += (dz / dist) * overlap;
      } else {
        const penLeft = Math.abs(playerPos.x - obsMinX);
        const penRight = Math.abs(obsMaxX - playerPos.x);
        const penBack = Math.abs(playerPos.z - obsMinZ);
        const penFront = Math.abs(obsMaxZ - playerPos.z);
        const minPen = Math.min(penLeft, penRight, penBack, penFront);
        if (minPen === penLeft) playerPos.x = obsMinX - playerRadius;
        else if (minPen === penRight) playerPos.x = obsMaxX + playerRadius;
        else if (minPen === penBack) playerPos.z = obsMinZ - playerRadius;
        else playerPos.z = obsMaxZ + playerRadius;
      }
    }

    // Colisão da arma equipada com o AABB real do modelo 3D
    if (weaponTipPos && playerPos.y < obsTopY - 0.22) {
      const wcx = THREE.MathUtils.clamp(weaponTipPos.x, obsMinX, obsMaxX);
      const wcz = THREE.MathUtils.clamp(weaponTipPos.z, obsMinZ, obsMaxZ);
      const wdx = weaponTipPos.x - wcx;
      const wdz = weaponTipPos.z - wcz;
      const wDist = Math.hypot(wdx, wdz);
      if (wDist < weaponRadius && wDist > 0.0001) {
        const wOverlap = weaponRadius - wDist;
        playerPos.x += (wdx / wDist) * wOverlap;
        playerPos.z += (wdz / wDist) * wOverlap;
      }
    }
  }

  return { supportY, climbToY };
}
