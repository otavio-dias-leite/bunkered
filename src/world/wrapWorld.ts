export const WORLD_HALF = 48;
export const WORLD_SIZE = WORLD_HALF * 2; // 96m x 96m contínuo

export function wrapCoord(v: number): number {
  let r = v;
  while (r > WORLD_HALF) r -= WORLD_SIZE;
  while (r < -WORLD_HALF) r += WORLD_SIZE;
  return r;
}

/**
 * Retorna a coordenada de `entityCoord` mais próxima de `refCoord` no mundo contínuo,
 * para que NPCs/robôs/jogadores apareçam sem cortes ao cruzar a borda.
 */
export function nearestWrappedCoord(entityCoord: number, refCoord: number): number {
  let diff = entityCoord - refCoord;
  while (diff > WORLD_HALF) diff -= WORLD_SIZE;
  while (diff < -WORLD_HALF) diff += WORLD_SIZE;
  return refCoord + diff;
}
