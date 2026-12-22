import * as THREE from 'three';
import { createChibiCharacter, type ChibiCharacter, type FaceExpression } from '../entities/createChibiCharacter';
import type {
  CharacterAppearance,
  HairId,
  HatId,
  JacketId,
  MindId,
  SkinId,
} from '../entities/characterCatalog';
import { createSpiderRobot, type SpiderRobot } from '../entities/createSpiderRobot';
import type { WeaponId } from '../entities/weapons';
import type { LogicBlock } from '../engine/blockProgramming';

export type ObjectState =
  | 'idle'
  | 'moving'
  | 'jumping'
  | 'climbing'
  | 'carrying'
  | 'attacking'
  | 'dead';

export type AIMode =
  | 'none'
  | 'player'
  | 'companion'
  | 'police'
  | 'civilian'
  | 'spider_bot'
  | 'custom_blocks';

export type HierarchyNodeKind =
  | 'World'
  | 'Folder'
  | 'UI'
  | 'Camera3D'
  | 'Prop3D'
  | 'PointLight3D'
  | 'Part3D'
  | 'Weapon3D'
  | 'Accessory3D'
  | 'Person'
  | 'Player'
  | 'Police'
  | 'Civilian'
  | 'Bot'
  | 'SpiderBot'
  | 'Terrain3D';

export interface ColliderConfig {
  enabled: boolean;
  radius: number;
  blocks: number;
  climbable: boolean;
  isStatic?: boolean;
}

export interface PhysicsConfig {
  enabled: boolean;
  gravity: number;
  vy: number;
  isGrounded: boolean;
}

/**
 * Classe raiz da árvore de herança:
 * Objeto -> (Mundo | Pasta | UI | Prop3D | Parte3D | Camera3D | Personagem)
 */
export class GameObject {
  readonly id: string;
  name: string;
  readonly nodeType: HierarchyNodeKind;
  readonly root: THREE.Object3D;

  parent: GameObject | null = null;
  readonly children: GameObject[] = [];

  state: ObjectState = 'idle';
  collider: ColliderConfig = {
    enabled: false,
    radius: 0.45,
    blocks: 2,
    climbable: true,
    isStatic: true,
  };
  physics: PhysicsConfig = {
    enabled: false,
    gravity: 24.5,
    vy: 0,
    isGrounded: true,
  };
  outlineEnabled = true;
  blocks: LogicBlock[] = [];

  hp = 100;
  maxHp = 100;
  isAlive = true;
  removable = false;
  colorHex = '#3b82f6';
  onColorChange?: (hex: string) => void;

  constructor(id: string, name: string, nodeType: HierarchyNodeKind, root: THREE.Object3D) {
    this.id = id;
    this.name = name;
    this.nodeType = nodeType;
    this.root = root;
  }

  getClassChain(): string {
    return 'Objeto';
  }

  addChild(child: GameObject): void {
    if (child.parent === this) return;
    child.parent = this;
    this.children.push(child);
  }

  removeChild(child: GameObject): void {
    const idx = this.children.indexOf(child);
    if (idx !== -1) {
      this.children.splice(idx, 1);
      child.parent = null;
    }
  }

  setOutline(enabled: boolean): void {
    this.outlineEnabled = enabled;
    this.root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const isOutline =
          Boolean(child.userData?.isCartoonOutline) ||
          ((child.material instanceof THREE.MeshBasicMaterial || child.material instanceof THREE.ShaderMaterial) &&
            child.material.side === THREE.BackSide);
        if (isOutline) {
          child.userData.nodeOutlineEnabled = enabled;
          child.visible = enabled;
        }
      }
    });
  }

  setHp(value: number): void {
    this.hp = THREE.MathUtils.clamp(value, 0, this.maxHp);
    this.isAlive = this.hp > 0;
    if (!this.isAlive) {
      this.state = 'dead';
    } else if (this.state === 'dead') {
      this.state = 'idle';
    }
  }

  takeDamage(amount: number): void {
    if (!this.isAlive) return;
    this.setHp(this.hp - amount);
  }
}

/**
 * Objeto -> Prop3D (caixas, esferas, cilindros e luzes)
 */

let componentNodeSequence = 0;

/** Converte a árvore real de Object3D em nós selecionáveis na árvore do editor. */
function registerObjectComponents(parent: GameObject, object: THREE.Object3D): void {
  for (const child of object.children) {
    const id = `component_${++componentNodeSequence}`;
    const isMesh = child instanceof THREE.Mesh;
    const component = new GameObject(id, child.name || (isMesh ? 'Malha' : 'Módulo'), isMesh ? 'Part3D' : 'Folder', child);
    component.collider.enabled = false;
    parent.addChild(component);
    registerObjectComponents(component, child);
  }
}

export class PropObject extends GameObject {
  constructor(
    id: string,
    name: string,
    nodeType: 'Prop3D' | 'PointLight3D',
    root: THREE.Object3D,
    blocksHeight = 2,
    hasCollider = true,
  ) {
    super(id, name, nodeType, root);
    registerObjectComponents(this, root);
    this.removable = true;
    this.collider = {
      enabled: hasCollider,
      radius: 0.6,
      blocks: blocksHeight,
      climbable: true,
      isStatic: true,
    };
    this.physics = {
      // Todo objeto 3D sólido cai/apoia (mesmo sem colisor); luzes pontuais não são corpos físicos.
      enabled: nodeType === 'Prop3D',
      gravity: 24.5,
      vy: 0,
      isGrounded: true,
    };
  }

  override getClassChain(): string {
    return `Objeto -> ${this.nodeType}`;
  }
}

/**
 * Objeto -> Pasta (agrupador recolhível na árvore, ex: Corpo -> Membros, Inventario)
 */
export class FolderObject extends GameObject {
  constructor(id: string, name: string, root: THREE.Object3D = new THREE.Object3D()) {
    super(id, name, 'Folder', root);
    this.collider.enabled = false;
  }

  override getClassChain(): string {
    return 'Objeto -> Pasta';
  }
}

/**
 * Objeto -> UI (HUD, Menus, Crosshair, Controles Touch)
 */
export class UIObject extends GameObject {
  readonly element: HTMLElement;

  constructor(id: string, name: string, element: HTMLElement) {
    super(id, name, 'UI', new THREE.Object3D());
    this.element = element;
    this.collider.enabled = false;
  }

  override getClassChain(): string {
    return 'Objeto -> UI';
  }
}

/**
 * Objeto -> Parte3D / Arma3D / Acessorio3D (membros, cabeça, armas, jaqueta, chapéu)
 */
export class PartObject extends GameObject {
  constructor(
    id: string,
    name: string,
    nodeType: 'Part3D' | 'Weapon3D' | 'Accessory3D',
    root: THREE.Object3D,
  ) {
    super(id, name, nodeType, root);
    this.collider.enabled = false;
  }

  override getClassChain(): string {
    return `Objeto -> ${this.nodeType}`;
  }
}

/**
 * Objeto -> Personagem (base unificada para Pessoas e Bots)
 */
export class Character extends GameObject {
  aiMode: AIMode = 'none';
  bodyPreset = 'Padrão';
  skinPreset = 'Padrão';
  vy = 0;
  isGrounded = true;
  pickable = true;
  carrying: GameObject | null = null;
  attachedTo: GameObject | null = null;

  constructor(
    id: string,
    name: string,
    nodeType: HierarchyNodeKind,
    root: THREE.Object3D,
    aiMode: AIMode,
  ) {
    super(id, name, nodeType, root);
    this.aiMode = aiMode;
    registerObjectComponents(this, root);
    this.collider = {
      enabled: true,
      radius: 0.42,
      blocks: 3,
      climbable: true,
      isStatic: false,
    };
    this.physics = {
      enabled: true,
      gravity: 24.5,
      vy: 0,
      isGrounded: true,
    };
  }

  override getClassChain(): string {
    return 'Objeto -> Personagem';
  }
}

/**
 * Objeto -> Personagem -> Pessoa
 * Base única ("Chibi de 3 Bolas") usada igualmente pelo Player e por todos os NPCs.
 */
export type WeaponSlotId = WeaponId | 'none';

export class Person extends Character {
  readonly rig: ChibiCharacter;
  hasJacket: boolean;
  hasHat: boolean;
  weapon: WeaponSlotId;
  expression: FaceExpression = 'normal';
  eyeColor = '#11131a';
  skinId: SkinId = 'clara';
  mindId: MindId = 'estrategista';
  hatId: HatId = 'none';
  hairId: HairId = 'classico';
  hairColor = '#593625';
  jacketId: JacketId = 'vermelha_sobrevivente';
  stamina = 100;
  flinchTimer = 0;
  fireCooldown = 0;
  punchCooldown = 0;
  aimAlignTimer = 0;
  targetYaw = Math.PI;
  homePos = new THREE.Vector3();

  constructor(
    id: string,
    name: string,
    nodeType: 'Person' | 'Player' | 'Police' | 'Civilian',
    variant: 'player' | 'npc' | 'civilian',
    aiMode: AIMode,
    initialWeapon: WeaponSlotId = 'emp_carbine',
    appearance?: Partial<CharacterAppearance>,
  ) {
    const rig = createChibiCharacter({ variant, initialWeapon, appearance });
    super(id, name, nodeType, rig.root, aiMode);
    this.rig = rig;
    this.weapon = initialWeapon;
    this.skinId = appearance?.skinId ?? (variant === 'npc' ? 'tatica' : variant === 'civilian' ? 'civil' : 'clara');
    this.mindId = appearance?.mindId ?? 'estrategista';
    this.hatId = appearance?.hatId ?? (variant === 'npc' ? 'bone_tatico' : 'none');
    this.hairId = appearance?.hairId ?? 'classico';
    this.hairColor = appearance?.hairColor ?? '#593625';
    this.jacketId = appearance?.jacketId ?? (variant === 'npc' ? 'colete_tatico' : variant === 'civilian' ? 'none' : 'vermelha_sobrevivente');
    this.expression = appearance?.expression ?? 'normal';
    this.eyeColor = appearance?.eyeColor ?? '#11131a';
    this.hasJacket = this.jacketId !== 'none';
    this.hasHat = this.hatId !== 'none';

    // Pastas e partes separadas dentro da Pessoa:
    // Pessoa -> Corpo -> (Cabeca, Membros -> Bracos/Pernas)
    // Pessoa -> Inventario -> (Arma, Jaqueta, Chapeu)
    const bodyFolder = new FolderObject(`${id}_body`, 'Corpo', rig.root);
    const membersFolder = new FolderObject(`${id}_members`, 'Membros', rig.root);
    membersFolder.addChild(new PartObject(`${id}_arm_r`, 'BracoDireito', 'Part3D', rig.rightArm));
    membersFolder.addChild(new PartObject(`${id}_arm_l`, 'BracoEsquerdo', 'Part3D', rig.leftArm));
    membersFolder.addChild(new PartObject(`${id}_leg_l`, 'PernaEsquerda', 'Part3D', rig.leftLeg));
    membersFolder.addChild(new PartObject(`${id}_leg_r`, 'PernaDireita', 'Part3D', rig.rightLeg));

    bodyFolder.addChild(new PartObject(`${id}_head`, 'Cabeca', 'Part3D', rig.headGroup));
    bodyFolder.addChild(membersFolder);

    const invFolder = new FolderObject(`${id}_inventory`, 'Inventario', rig.root);
    invFolder.addChild(new PartObject(`${id}_weapon`, 'Arma', 'Weapon3D', rig.handMount));
    invFolder.addChild(new PartObject(`${id}_jacket`, 'Jaqueta', 'Accessory3D', new THREE.Object3D()));
    invFolder.addChild(new PartObject(`${id}_hat`, 'Chapeu', 'Accessory3D', new THREE.Object3D()));

    this.addChild(bodyFolder);
    this.addChild(invFolder);
  }

  override getClassChain(): string {
    if (this.nodeType === 'Person') return 'Objeto -> Personagem -> Pessoa';
    if (this.nodeType === 'Player') return 'Objeto -> Personagem -> Pessoa -> Player';
    if (this.nodeType === 'Police') return 'Objeto -> Personagem -> Pessoa -> Policial';
    return 'Objeto -> Personagem -> Pessoa -> Civil';
  }

  hasEquippedWeapon(): boolean {
    return this.weapon !== 'none' && this.rig.hasWeapon();
  }

  setJacket(equipped: boolean): void {
    this.hasJacket = equipped;
    this.rig.setJacketEquipped(equipped);
  }

  setHat(equipped: boolean): void {
    this.hasHat = equipped;
    this.rig.setHatEquipped(equipped);
  }

  setJacketStyle(jacketId: JacketId): void {
    this.jacketId = jacketId;
    this.hasJacket = jacketId !== 'none';
    this.rig.setJacketStyle(jacketId);
  }

  setHatStyle(hatId: HatId): void {
    this.hatId = hatId;
    this.hasHat = hatId !== 'none';
    this.rig.setHatStyle(hatId);
  }

  setHairStyle(hairId: HairId, hairColor?: string): void {
    this.hairId = hairId;
    if (hairColor) this.hairColor = hairColor;
    this.rig.setHairStyle(hairId, this.hairColor);
  }

  setHairColor(hex: string): void {
    this.hairColor = hex;
    this.rig.setHairColor(hex);
  }

  setSkinId(skinId: SkinId): void {
    this.skinId = skinId;
    this.skinPreset = skinId;
    this.rig.setSkinPreset(skinId);
  }

  setMindId(mindId: MindId): void {
    this.mindId = mindId;
  }

  applyAppearance(appearance: Partial<CharacterAppearance>): void {
    if (appearance.skinId) this.skinId = appearance.skinId;
    if (appearance.mindId) this.mindId = appearance.mindId;
    if (appearance.hatId) {
      this.hatId = appearance.hatId;
      this.hasHat = appearance.hatId !== 'none';
    }
    if (appearance.hairId) this.hairId = appearance.hairId;
    if (appearance.hairColor) this.hairColor = appearance.hairColor;
    if (appearance.jacketId) {
      this.jacketId = appearance.jacketId;
      this.hasJacket = appearance.jacketId !== 'none';
    }
    if (appearance.expression) this.expression = appearance.expression;
    if (appearance.eyeColor) this.eyeColor = appearance.eyeColor;
    this.rig.applyAppearance(appearance);
  }

  setWeapon(id: WeaponSlotId): void {
    this.weapon = id;
    this.rig.setWeapon(id);
  }

  setExpression(expr: FaceExpression): void {
    this.expression = expr;
    this.rig.setExpression(expr);
  }

  setEyeColor(hex: string): void {
    this.eyeColor = hex;
    this.rig.setEyeColor(hex);
  }

  setSkinColor(hex: string): void {
    this.rig.setSkinColor(hex);
    this.skinPreset = hex;
  }
}

/**
 * Objeto -> Personagem -> Pessoa -> Player (Pessoa controlada por IA Player)
 */
export class PlayerPerson extends Person {
  constructor(id = 'player', name = 'Player', initialWeapon: WeaponSlotId = 'emp_carbine') {
    super(id, name, 'Player', 'player', 'player', initialWeapon);
    this.collider.climbable = false;
  }
}

/**
 * Objeto -> Personagem -> Pessoa -> Policial (Mesma base Pessoa, com arma e IA policial)
 */
export class PolicePerson extends Person {
  constructor(id = 'police', name = 'Policial', initialWeapon: WeaponSlotId = 'pistol') {
    super(id, name, 'Police', 'npc', 'police', initialWeapon);
  }
}

/**
 * Objeto -> Personagem -> Pessoa -> Civil (Mesma base Pessoa, sem arma -> só dá soco)
 */
export class CivilianPerson extends Person {
  constructor(id = 'civilian', name = 'Civil', initialWeapon: WeaponSlotId = 'none') {
    super(id, name, 'Civilian', 'civilian', 'civilian', initialWeapon);
  }
}

/**
 * Objeto -> Personagem -> Bot
 */
export class Bot extends Character {
  constructor(
    id: string,
    name: string,
    nodeType: 'Bot' | 'SpiderBot',
    root: THREE.Object3D,
    aiMode: AIMode,
  ) {
    super(id, name, nodeType, root, aiMode);
  }

  override getClassChain(): string {
    return 'Objeto -> Personagem -> Bot';
  }
}

/**
 * Objeto -> Personagem -> Bot -> Spider Bot
 */
export class SpiderBot extends Bot {
  readonly robot: SpiderRobot;

  constructor(id = 'spider_robot', name = 'SpiderBot') {
    const robot = createSpiderRobot();
    super(id, name, 'SpiderBot', robot.root, 'spider_bot');
    this.robot = robot;
    this.hp = robot.hp;
    this.maxHp = robot.maxHp;
    this.collider = {
      enabled: true,
      radius: 0.62,
      blocks: 1,
      climbable: true,
      isStatic: false,
    };
  }

  override getClassChain(): string {
    return 'Objeto -> Personagem -> Bot -> Spider Bot';
  }

  override setHp(value: number): void {
    const clamped = THREE.MathUtils.clamp(value, 0, this.maxHp);
    this.robot.hp = clamped;
    this.robot.isAlive = clamped > 0;
    this.robot.hasCollision = clamped > 0;
    this.robot.syncHpBar();
    this.hp = this.robot.hp;
    this.isAlive = this.robot.isAlive;
    this.collider.enabled = this.robot.hasCollision;
  }

  override takeDamage(amount: number): void {
    this.robot.takeDamage(amount);
    this.hp = this.robot.hp;
    this.isAlive = this.robot.isAlive;
    this.collider.enabled = this.robot.hasCollision;
  }

  syncFromRobot(): void {
    this.hp = this.robot.hp;
    this.isAlive = this.robot.isAlive;
    // Mantém colisão ligada até o robô explodir e sumir (hasCollision = false)
    this.collider.enabled = this.robot.hasCollision;
    this.state = !this.robot.isAlive ? 'dead' : 'idle';
  }
}
