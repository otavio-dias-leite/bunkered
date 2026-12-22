import * as THREE from 'three';

export const BLOCK_HEIGHT = 0.60; // 3 blocos = 1.80m (altura do player)
export const MAX_CLIMB_BLOCKS = 3;

export interface ColliderBody {
  position: THREE.Vector3;
  radius: number;
  blocks: number; // altura em blocos (1..3+)
  mesh?: THREE.Object3D; // se informado, usa Box3 real do modelo 3D
  boxBounds?: { minX: number; maxX: number; minZ: number; maxZ: number; topY: number; minY?: number };
  climbable?: boolean;
  isStatic?: boolean;
  /** Cache do Box3 do modelo, válido para um único frame (preenchido por findSupportY). */
  boundsCache?: { frame: number; minX: number; maxX: number; minZ: number; maxZ: number; topY: number; valid: boolean };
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
    // Descarte barato: evita recalcular o Box3 do modelo (setFromObject percorre a hierarquia inteira)
    // para obstáculos que não podem tocar o jogador nem a arma neste frame.
    if (obs.mesh && !obs.boxBounds) {
      const reach = Math.max(obs.radius, 1.5) + 3;
      if (
        Math.abs(playerPos.x - obs.position.x) > reach ||
        Math.abs(playerPos.z - obs.position.z) > reach
      ) {
        continue;
      }
    }

    let obsTopY = obs.blocks * BLOCK_HEIGHT;
    let obsMinX = obs.position.x - obs.radius;
    let obsMaxX = obs.position.x + obs.radius;
    let obsMinZ = obs.position.z - obs.radius;
    let obsMaxZ = obs.position.z + obs.radius;

    if (obs.boxBounds) {
      if (obs.boxBounds.minY !== undefined && playerPos.y + 1.65 <= obs.boxBounds.minY) {
        continue;
      }
      if (playerPos.y > obs.boxBounds.topY + 0.35) {
        continue;
      }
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

      // Já está na altura do topo (subindo/pulando na quina): não empurra para o lado.
      // Sem isso, a quina expulsava o jogador horizontalmente a cada frame e ele "tremia".
      if (playerPos.y >= obsTopY - 0.05) continue;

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

    // Colisão da arma equipada com o AABB real do modelo 3D.
    // Usa a altura da PONTA da arma (não a do pé): um degrau baixo não deve empurrar o corpo
    // quando o cano está por cima dele — isso brigava com a separação do corpo e causava tremor nas quinas.
    if (weaponTipPos && weaponTipPos.y < obsTopY - 0.05) {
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

/**
 * Apenas SUPORTE vertical (sem empurrar ninguém): devolve a altura do topo mais alto sob o corpo
 * (ou -Infinity). Usado pela física de objetos para empilhar/apoiar props, NPCs e bots uns sobre os outros.
 * `self` (opcional) é a posição do próprio corpo, para ele não se apoiar em si mesmo.
 * `frame` permite reaproveitar o Box3 de cada modelo ao longo de um mesmo frame.
 */
export function findSupportY(
  feet: THREE.Vector3,
  radius: number,
  vy: number,
  obstacles: ColliderBody[],
  self?: THREE.Vector3,
  frame = 0,
): number {
  if (vy > 0) return -Infinity;
  let supportY = -Infinity;
  for (const obs of obstacles) {
    if (obs.position === self) continue;

    let minX: number, maxX: number, minZ: number, maxZ: number, topY: number;
    if (obs.boxBounds) {
      minX = obs.boxBounds.minX;
      maxX = obs.boxBounds.maxX;
      minZ = obs.boxBounds.minZ;
      maxZ = obs.boxBounds.maxZ;
      topY = obs.boxBounds.topY;
    } else {
      const reach = Math.max(obs.radius, 1.5) + 3;
      if (Math.abs(feet.x - obs.position.x) > reach || Math.abs(feet.z - obs.position.z) > reach) continue;

      topY = obs.blocks * BLOCK_HEIGHT;
      minX = obs.position.x - obs.radius;
      maxX = obs.position.x + obs.radius;
      minZ = obs.position.z - obs.radius;
      maxZ = obs.position.z + obs.radius;
      if (obs.mesh) {
        let c = obs.boundsCache;
        if (!c || c.frame !== frame) {
          c = c ?? (obs.boundsCache = { frame, minX: 0, maxX: 0, minZ: 0, maxZ: 0, topY: 0, valid: false });
          _tmpBox.setFromObject(obs.mesh);
          c.frame = frame;
          c.valid = !_tmpBox.isEmpty();
          if (c.valid) {
            c.minX = _tmpBox.min.x;
            c.maxX = _tmpBox.max.x;
            c.minZ = _tmpBox.min.z;
            c.maxZ = _tmpBox.max.z;
            c.topY = _tmpBox.max.y;
          }
        }
        if (c.valid) {
          minX = c.minX;
          maxX = c.maxX;
          minZ = c.minZ;
          maxZ = c.maxZ;
          topY = c.topY;
        }
      }
    }

    const dx = feet.x - THREE.MathUtils.clamp(feet.x, minX, maxX);
    const dz = feet.z - THREE.MathUtils.clamp(feet.z, minZ, maxZ);
    if (dx * dx + dz * dz < radius * radius && feet.y >= topY - 0.22 && topY > supportY) {
      supportY = topY;
    }
  }
  return supportY;
}
