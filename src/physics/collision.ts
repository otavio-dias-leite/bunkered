import * as THREE from 'three';

export const BLOCK_HEIGHT = 0.54; // 3 blocos = 1.62m (altura do player)
export const MAX_CLIMB_BLOCKS = 3;

export interface ColliderBody {
  position: THREE.Vector3;
  radius: number;
  blocks: number; // altura em blocos (1..3+)
  climbable?: boolean;
  isStatic?: boolean;
}

export interface CollisionResult {
  supportY: number;
  climbToY: number | null;
}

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
  let supportY = 0;
  let climbToY: number | null = null;

  for (const obs of obstacles) {
    const obsHeight = obs.blocks * BLOCK_HEIGHT;
    const dx = playerPos.x - obs.position.x;
    const dz = playerPos.z - obs.position.z;
    const dist = Math.hypot(dx, dz);
    const minDist = playerRadius + obs.radius;

    // Escalada: ao pular em direção a um objeto escalável de até 3 blocos
    if (
      obs.climbable !== false &&
      isMoving &&
      playerPos.y > 0.08 &&
      obs.blocks <= MAX_CLIMB_BLOCKS &&
      dist < minDist + 0.15 &&
      playerPos.y < obsHeight
    ) {
      if (climbToY === null || obsHeight > climbToY) {
        climbToY = obsHeight;
      }
      continue;
    }

    if (dist < minDist) {
      // Se o jogador está acima do topo do obstáculo e caindo, pousa em cima
      if (playerPos.y >= obsHeight * 0.72 && playerVy <= 0) {
        if (obsHeight > supportY) {
          supportY = obsHeight;
        }
        continue;
      }

      // Separação horizontal suave (desliza ao redor do obstáculo)
      const overlap = minDist - dist;
      if (dist > 0.0001) {
        const nx = dx / dist;
        const nz = dz / dist;
        playerPos.x += nx * overlap;
        playerPos.z += nz * overlap;
      } else {
        playerPos.z += minDist;
      }
    }

    // Colisão da arma equipada com obstáculos
    if (weaponTipPos && playerPos.y < obsHeight * 0.72) {
      const wdx = weaponTipPos.x - obs.position.x;
      const wdz = weaponTipPos.z - obs.position.z;
      const wDist = Math.hypot(wdx, wdz);
      const wMin = weaponRadius + obs.radius;
      if (wDist < wMin && wDist > 0.0001) {
        const wOverlap = wMin - wDist;
        const nx = wdx / wDist;
        const nz = wdz / wDist;
        playerPos.x += nx * wOverlap;
        playerPos.z += nz * wOverlap;
      }
    }
  }

  return { supportY, climbToY };
}
