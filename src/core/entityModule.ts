import * as THREE from 'three';
import type { ColliderBody } from '../physics/collision';

export type BodyType = 'chibi_3balls' | 'spider_quadruped';

export type AIBehaviorType =
  | 'none'
  | 'player_controlled'
  | 'friendly_look'
  | 'hostile_spider';

export type AccessorySlot = 'jacket' | 'hair' | 'hat' | 'weapon' | 'backpack';

export interface ModularEntitySpec {
  id: string;
  bodyType: BodyType;
  ai: AIBehaviorType;
  baseBlocks: number;
  baseRadius: number;
  climbable: boolean;
  accessories: Partial<Record<AccessorySlot, boolean>>;
}

export interface ModularEntity {
  readonly spec: ModularEntitySpec;
  readonly root: THREE.Group;
  setAccessory: (slot: AccessorySlot, equipped: boolean) => void;
  setAI: (ai: AIBehaviorType) => void;
  getCollider: () => ColliderBody;
}
