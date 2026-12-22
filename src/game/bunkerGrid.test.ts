import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BORDER_RADIUS,
  ENTRY_CELL,
  canPlaceCell,
  canRemoveCell,
  cellToWorld,
  cellKey,
  computeCellOpenings,
  ensureEntryConnection,
  evaluatePerimeterBorder,
  getBuildableCandidateCoords,
  worldToCell,
  type BunkerCell,
} from './bunkerGrid';

test('forbids building above the exterior door (level >= 0)', () => {
  const base: BunkerCell[] = [{ gx: 0, level: -1, gz: 0, kind: 'elevador' }];
  assert.equal(canPlaceCell(base, 0, 0, 0, 'dormitorio').ok, false);
  assert.equal(canPlaceCell(base, 0, 1, 0, 'dormitorio').ok, false);
  assert.equal(canPlaceCell(base, 1, 0, 0, 'cozinha').ok, false);
});

test('entry shaft (0, -1, 0) requires elevator or stairs and cannot be deleted', () => {
  const base: BunkerCell[] = [{ gx: 0, level: -1, gz: 0, kind: 'elevador' }];
  assert.equal(canPlaceCell(base, 0, -1, 0, 'cozinha').ok, false);
  assert.equal(canPlaceCell(base, 0, -1, 0, 'escada').ok, true);
  assert.equal(canPlaceCell(base, 0, -1, 0, 'elevador').ok, true);
  assert.equal(canRemoveCell(base, 0, -1, 0), false);

  const normalized = ensureEntryConnection([{ gx: 0, level: -1, gz: 0, kind: 'cozinha' }]);
  assert.equal(normalized[0].kind, 'elevador');
  assert.equal(normalized[0].gx, ENTRY_CELL.gx);
  assert.equal(normalized[0].level, ENTRY_CELL.level);
});

test('supports freeform underground expansion horizontally and vertically via elevators/stairs', () => {
  const cells: BunkerCell[] = [
    { gx: 0, level: -1, gz: 0, kind: 'elevador' },
    { gx: 1, level: -1, gz: 0, kind: 'vazio' },
  ];
  // Adjacent horizontal room allowed
  assert.equal(canPlaceCell(cells, 2, -1, 0, 'cozinha').ok, true);
  // Disconnected room rejected
  assert.equal(canPlaceCell(cells, 3, -1, 2, 'cozinha').ok, false);
  // Below elevator allowed on Subsolo 2
  assert.equal(canPlaceCell(cells, 0, -2, 0, 'elevador').ok, true);
  // Below non-connector room allowed ONLY if placing an elevator/stair
  assert.equal(canPlaceCell(cells, 1, -2, 0, 'dormitorio').ok, false);
  assert.equal(canPlaceCell(cells, 1, -2, 0, 'escada').ok, true);
});

test('computes doorway and shaft openings accurately', () => {
  const cells: BunkerCell[] = [
    { gx: 0, level: -1, gz: 0, kind: 'elevador' },
    { gx: 1, level: -1, gz: 0, kind: 'dormitorio' },
    { gx: 0, level: -2, gz: 0, kind: 'elevador' },
  ];
  const map = new Map(cells.map((c) => [cellKey(c.gx, c.level, c.gz), c]));
  const entryOpenings = computeCellOpenings(cells[0], map);
  assert.equal(entryOpenings.east, true);
  assert.equal(entryOpenings.west, false);
  assert.equal(entryOpenings.ceilingShaft, true);
  assert.equal(entryOpenings.floorShaft, true);

  const roomOpenings = computeCellOpenings(cells[1], map);
  assert.equal(roomOpenings.west, true);
  assert.equal(roomOpenings.east, false);
  assert.equal(roomOpenings.ceilingShaft, false);
  assert.equal(roomOpenings.floorShaft, false);
});

test('buildable candidates include neighbors on same level and vertical shaft drops', () => {
  const cells: BunkerCell[] = [{ gx: 0, level: -1, gz: 0, kind: 'elevador' }];
  const l1 = getBuildableCandidateCoords(cells, -1, 'dormitorio');
  assert.equal(l1.length, 4);
  const l2 = getBuildableCandidateCoords(cells, -2, 'elevador');
  assert.equal(l2.length, 1);
  assert.deepEqual(l2[0], { gx: 0, level: -2, gz: 0 });
});

test('perimeter border triggers exit prompt for controlled player and disappear for non-controlled crew', () => {
  assert.equal(evaluatePerimeterBorder(5, 0, 5, true), 'inside');
  assert.equal(evaluatePerimeterBorder(BORDER_RADIUS + 1, 0, 0, true), 'prompt_exit');
  assert.equal(evaluatePerimeterBorder(BORDER_RADIUS + 1, 0, 0, false), 'disappear');
  // Underground characters never trigger surface border exit
  assert.equal(evaluatePerimeterBorder(BORDER_RADIUS + 5, -3.2, 0, true), 'inside');
  assert.equal(evaluatePerimeterBorder(BORDER_RADIUS + 5, -3.2, 0, false), 'inside');
});


test('uses enlarged room dimensions consistently for world coordinates', () => {
  const world = cellToWorld(2, -2, -3);
  assert.deepEqual(world, { x: 16, y: -8.4, z: -24 });
  assert.deepEqual(worldToCell(world.x, world.y, world.z), { gx: 2, level: -2, gz: -3 });
});
