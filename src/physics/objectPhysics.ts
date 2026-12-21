import * as THREE from 'three';
import { findSupportY, resolvePlayerCollisions, type ColliderBody } from './collision';

/** Estado vertical mínimo de qualquer corpo físico (PhysicsConfig, Character, ...). */
export interface BodyState {
  vy: number;
  isGrounded: boolean;
}

export interface BodyParams {
  gravity: number;
  /** Raio horizontal da base do corpo (m). */
  radius: number;
  /** Distância entre a origem do objeto e os "pés" (m). Props têm a origem no centro; personagens nos pés. */
  restOffset: number;
}

const _feet = new THREE.Vector3();

/**
 * Passo de física compartilhado por TODOS os objetos dinâmicos (props, NPCs, bots):
 *  - gravidade e queda até o chão do terreno (altura real da coluna);
 *  - apoio sobre o topo de blocos e de outros objetos (empilhar);
 *  - empurrão para fora das paredes/degraus do terreno (não afunda em blocos).
 *
 * `terrainCols` = blocos de terreno vizinhos; `others` = colisores de outros objetos (só servem de apoio,
 * nunca empurram, para que blocos colocados lado a lado não se afastem uns dos outros).
 */
export function stepDynamicBody(
  pos: THREE.Vector3,
  state: BodyState,
  params: BodyParams,
  dt: number,
  groundY: number,
  terrainCols: ColliderBody[],
  others: ColliderBody[],
  frame: number,
): void {
  _feet.set(pos.x, pos.y - params.restOffset, pos.z);

  let support = -Infinity;
  if (terrainCols.length > 0) {
    support = resolvePlayerCollisions(_feet, params.radius, state.vy, false, terrainCols).supportY;
  }
  const otherSupport = findSupportY(_feet, params.radius, state.vy, others, pos, frame);
  if (otherSupport > support) support = otherSupport;

  const floor = Math.max(groundY, support);
  let y = _feet.y;

  if (y > floor + 1e-4 || state.vy > 0) {
    state.isGrounded = false;
    state.vy -= params.gravity * dt;
    y += state.vy * dt;
    if (y <= floor && state.vy <= 0) {
      y = floor;
      state.vy = 0;
      state.isGrounded = true;
    }
  } else {
    y = floor;
    state.vy = 0;
    state.isGrounded = true;
  }

  pos.set(_feet.x, y + params.restOffset, _feet.z);
}
