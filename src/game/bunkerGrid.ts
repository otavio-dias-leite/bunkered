export type CellKind =
  | 'vazio'
  | 'elevador'
  | 'escada'
  | 'dormitorio'
  | 'cozinha'
  | 'enfermaria'
  | 'horta'
  | 'seguranca'
  | 'tesouraria'
  | 'gerador'
  | 'laboratorio';

export interface CellCoord {
  gx: number;
  level: number;
  gz: number;
}

export interface BunkerCell extends CellCoord {
  kind: CellKind;
}

export const GRID_MIN_X = -3;
export const GRID_MAX_X = 3;
export const GRID_MIN_Z = -2;
export const GRID_MAX_Z = 2;
export const MIN_LEVEL = -3;
export const MAX_LEVEL = -1;

export const CELL_SIZE = 4.6;
export const FLOOR_HEIGHT = 3.2;

/** Exterior bunker door sits at surface (0, 0, 0). Entry underground shaft is directly beneath at (0, -1, 0). */
export const ENTRY_CELL = { gx: 0, level: -1, gz: 0 } as const;

export const BORDER_RADIUS = 20;

export function cellKey(gx: number, level: number, gz: number): string {
  return `${gx},${level},${gz}`;
}

export function isVerticalConnector(kind: CellKind): boolean {
  return kind === 'elevador' || kind === 'escada';
}

export function cellToWorld(gx: number, level: number, gz: number): { x: number; y: number; z: number } {
  return {
    x: gx * CELL_SIZE,
    y: level * FLOOR_HEIGHT,
    z: gz * CELL_SIZE,
  };
}

export function worldToCell(x: number, y: number, z: number): { gx: number; level: number; gz: number } {
  return {
    gx: Math.round(x / CELL_SIZE),
    level: Math.round(y / FLOOR_HEIGHT),
    gz: Math.round(z / CELL_SIZE),
  };
}

export function isInsideGridBounds(gx: number, level: number, gz: number): boolean {
  if (level > MAX_LEVEL || level < MIN_LEVEL) return false;
  if (gx < GRID_MIN_X || gx > GRID_MAX_X) return false;
  if (gz < GRID_MIN_Z || gz > GRID_MAX_Z) return false;
  return true;
}

/**
 * Validates whether a cell can be placed at (gx, level, gz).
 * Rules:
 * - Nothing can be built above the exterior door (level >= 0 is forbidden).
 * - Entry cell (0, -1, 0) must be an elevator or stairs to link the exterior door to the underground interior.
 */
export function canPlaceCell(
  cells: BunkerCell[],
  gx: number,
  level: number,
  gz: number,
  kind: CellKind,
): { ok: boolean; reason?: string } {
  if (level >= 0) {
    return { ok: false, reason: 'above_door' };
  }
  if (!isInsideGridBounds(gx, level, gz)) {
    return { ok: false, reason: 'out_of_bounds' };
  }
  if (gx === ENTRY_CELL.gx && level === ENTRY_CELL.level && gz === ENTRY_CELL.gz) {
    if (!isVerticalConnector(kind)) {
      return { ok: false, reason: 'entry_requires_connector' };
    }
    return { ok: true };
  }

  // Must connect to existing bunker (either horizontally on same level, or vertically via elevator/stairs)
  if (cells.length === 0) {
    return { ok: false, reason: 'needs_entry' };
  }
  const map = new Map<string, BunkerCell>();
  for (const c of cells) map.set(cellKey(c.gx, c.level, c.gz), c);

  // Overwriting an existing cell is allowed (except breaking entry rule handled above)
  if (map.has(cellKey(gx, level, gz))) {
    return { ok: true };
  }

  const horizontalNeighbors: Array<[number, number]> = [
    [gx + 1, gz],
    [gx - 1, gz],
    [gx, gz + 1],
    [gx, gz - 1],
  ];
  for (const [nx, nz] of horizontalNeighbors) {
    if (map.has(cellKey(nx, level, nz))) {
      return { ok: true };
    }
  }

  // Vertical connection: requires elevator/stairs on either this cell or the adjacent vertical cell
  const above = map.get(cellKey(gx, level + 1, gz));
  if (above && (isVerticalConnector(above.kind) || isVerticalConnector(kind))) {
    return { ok: true };
  }
  const below = map.get(cellKey(gx, level - 1, gz));
  if (below && (isVerticalConnector(below.kind) || isVerticalConnector(kind))) {
    return { ok: true };
  }

  return { ok: false, reason: 'disconnected' };
}

export function canRemoveCell(cells: BunkerCell[], gx: number, level: number, gz: number): boolean {
  // Never remove the entry shaft linking the exterior door to the underground bunker
  if (gx === ENTRY_CELL.gx && level === ENTRY_CELL.level && gz === ENTRY_CELL.gz) {
    return false;
  }
  return cells.some((c) => c.gx === gx && c.level === level && c.gz === gz);
}

/**
 * Ensures the bunker always has an elevator or staircase at (0, -1, 0) connecting to the exterior door.
 */
export function ensureEntryConnection(cells: BunkerCell[]): BunkerCell[] {
  const result = cells.filter((c) => isInsideGridBounds(c.gx, c.level, c.gz));
  const entryIdx = result.findIndex(
    (c) => c.gx === ENTRY_CELL.gx && c.level === ENTRY_CELL.level && c.gz === ENTRY_CELL.gz,
  );
  if (entryIdx === -1) {
    result.unshift({ gx: ENTRY_CELL.gx, level: ENTRY_CELL.level, gz: ENTRY_CELL.gz, kind: 'elevador' });
  } else if (!isVerticalConnector(result[entryIdx].kind)) {
    result[entryIdx] = { ...result[entryIdx], kind: 'elevador' };
  }
  return result;
}

export interface CellOpenings {
  east: boolean;
  west: boolean;
  north: boolean;
  south: boolean;
  ceilingShaft: boolean;
  floorShaft: boolean;
}

export function computeCellOpenings(cell: BunkerCell, cellMap: Map<string, BunkerCell>): CellOpenings {
  const { gx, level, gz, kind } = cell;
  const above = cellMap.get(cellKey(gx, level + 1, gz));
  const below = cellMap.get(cellKey(gx, level - 1, gz));
  const isEntry = gx === ENTRY_CELL.gx && level === ENTRY_CELL.level && gz === ENTRY_CELL.gz;

  return {
    east: cellMap.has(cellKey(gx + 1, level, gz)),
    west: cellMap.has(cellKey(gx - 1, level, gz)),
    north: cellMap.has(cellKey(gx, level, gz - 1)),
    south: cellMap.has(cellKey(gx, level, gz + 1)),
    ceilingShaft:
      (isEntry && isVerticalConnector(kind)) ||
      Boolean(above && (isVerticalConnector(kind) || isVerticalConnector(above.kind))),
    floorShaft: Boolean(below && (isVerticalConnector(kind) || isVerticalConnector(below.kind))),
  };
}

/**
 * Finds all cells adjacent to the current bunker where a new cell can be legally placed on the given level.
 */
export function getBuildableCandidateCoords(
  cells: BunkerCell[],
  level: number,
  kind: CellKind,
): Array<{ gx: number; level: number; gz: number }> {
  const out: Array<{ gx: number; level: number; gz: number }> = [];
  if (level < MIN_LEVEL || level > MAX_LEVEL) return out;
  const existing = new Set(cells.map((c) => cellKey(c.gx, c.level, c.gz)));

  for (let gx = GRID_MIN_X; gx <= GRID_MAX_X; gx++) {
    for (let gz = GRID_MIN_Z; gz <= GRID_MAX_Z; gz++) {
      if (existing.has(cellKey(gx, level, gz))) continue;
      if (canPlaceCell(cells, gx, level, gz, kind).ok) {
        out.push({ gx, level, gz });
      }
    }
  }
  return out;
}

export type PerimeterAction = 'inside' | 'prompt_exit' | 'disappear';

/**
 * Determines what happens when a surface character moves near the outer perimeter of the bunker.
 * - Controlled player reaching the border -> 'prompt_exit' ("Deseja sair?")
 * - Playable non-controlled crew member reaching the border -> 'disappear'
 * - Characters underground (y < -1.0) are never outside the border.
 */
export function evaluatePerimeterBorder(
  x: number,
  y: number,
  z: number,
  isControlledPlayer: boolean,
  borderRadius = BORDER_RADIUS,
): PerimeterAction {
  if (y < -1.0) return 'inside';
  const dist = Math.hypot(x, z);
  if (dist < borderRadius) return 'inside';
  return isControlledPlayer ? 'prompt_exit' : 'disappear';
}
