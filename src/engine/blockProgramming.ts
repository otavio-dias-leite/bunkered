import * as THREE from 'three';
import { getLanguage, type LanguageCode } from './i18n';

export type BlockCategory = 'events' | 'motion' | 'combat' | 'logic' | 'props';

export type BlockType =
  | 'on_ready'
  | 'on_process'
  | 'move_toward'
  | 'patrol_orbit'
  | 'look_at'
  | 'rotate_y'
  | 'shoot'
  | 'if_distance'
  | 'set_visible'
  | 'set_scale'
  | 'set_ai'
  | 'set_weapon'
  | 'log_message';

export type ParamInputKind = 'target' | 'select' | 'text';

export interface ParamSpec {
  label: string;
  kind: ParamInputKind;
  options?: string[];
}

export interface LogicBlock {
  id: string;
  type: BlockType;
  paramA: string;
  paramB: string;
}

export interface BlockDefinition {
  type: BlockType;
  category: BlockCategory;
  labels: Record<LanguageCode, string>;
  color: string;
  defaultA: string;
  defaultB: string;
  paramASpec?: ParamSpec;
  paramBSpec?: ParamSpec;
}

export const CATEGORY_LABELS: Record<BlockCategory, Record<LanguageCode, string>> = {
  events: { 'pt-BR': 'Eventos', en: 'Events', 'zh-CN': '事件' },
  motion: { 'pt-BR': 'Movimento', en: 'Motion', 'zh-CN': '运动' },
  combat: { 'pt-BR': 'Combate', en: 'Combat', 'zh-CN': '战斗' },
  logic: { 'pt-BR': 'Condições', en: 'Logic', 'zh-CN': '条件逻辑' },
  props: { 'pt-BR': 'Propriedades & IA', en: 'Props & AI', 'zh-CN': '属性与 AI' },
};

export const BLOCK_CATALOG: BlockDefinition[] = [
  {
    type: 'on_ready',
    category: 'events',
    labels: { 'pt-BR': 'Quando Iniciar (_ready)', en: 'On Ready (_ready)', 'zh-CN': '初始化时 (_ready)' },
    color: '#15803d',
    defaultA: 'scene',
    defaultB: '',
    paramASpec: { label: 'Escopo', kind: 'select', options: ['scene', 'node', 'children'] },
  },
  {
    type: 'on_process',
    category: 'events',
    labels: { 'pt-BR': 'A Cada Frame (_process)', en: 'Every Frame (_process)', 'zh-CN': '每帧执行 (_process)' },
    color: '#15803d',
    defaultA: 'dt',
    defaultB: '',
    paramASpec: { label: 'Ciclo', kind: 'select', options: ['dt', 'fixed_physics'] },
  },
  {
    type: 'move_toward',
    category: 'motion',
    labels: { 'pt-BR': 'Mover Para', en: 'Move Toward', 'zh-CN': '向目标移动' },
    color: '#2563eb',
    defaultA: 'player',
    defaultB: '2.5',
    paramASpec: { label: 'Alvo', kind: 'target' },
    paramBSpec: { label: 'Velocidade', kind: 'select', options: ['1.5', '2.5', '3.5', '5.0', '7.5'] },
  },
  {
    type: 'patrol_orbit',
    category: 'motion',
    labels: { 'pt-BR': 'Patrulhar em Círculo', en: 'Patrol Orbit', 'zh-CN': '环形巡逻' },
    color: '#1d4ed8',
    defaultA: '3.0',
    defaultB: '1.8',
    paramASpec: { label: 'Raio (m)', kind: 'select', options: ['2.0', '3.0', '5.0', '8.0', '12.0'] },
    paramBSpec: { label: 'Velocidade', kind: 'select', options: ['1.2', '1.8', '2.6', '4.0'] },
  },
  {
    type: 'look_at',
    category: 'motion',
    labels: { 'pt-BR': 'Olhar Para', en: 'Look At', 'zh-CN': '朝向目标' },
    color: '#2563eb',
    defaultA: 'spider_robot',
    defaultB: '',
    paramASpec: { label: 'Alvo', kind: 'target' },
  },
  {
    type: 'rotate_y',
    category: 'motion',
    labels: { 'pt-BR': 'Girar no Eixo Y', en: 'Rotate Y', 'zh-CN': '绕 Y 轴旋转' },
    color: '#0284c7',
    defaultA: '60',
    defaultB: '',
    paramASpec: { label: 'Graus/s', kind: 'select', options: ['15', '30', '60', '120', '180', '-60'] },
  },
  {
    type: 'shoot',
    category: 'combat',
    labels: { 'pt-BR': 'Atirar Em', en: 'Fire At', 'zh-CN': '向目标射击' },
    color: '#dc2626',
    defaultA: 'spider_robot',
    defaultB: '8',
    paramASpec: { label: 'Alvo', kind: 'target' },
    paramBSpec: { label: 'Dano', kind: 'select', options: ['3', '7', '12', '20', '35'] },
  },
  {
    type: 'if_distance',
    category: 'logic',
    labels: { 'pt-BR': 'Se Distância <', en: 'If Distance <', 'zh-CN': '如果距离 <' },
    color: '#d97706',
    defaultA: 'player',
    defaultB: '15',
    paramASpec: { label: 'Alvo', kind: 'target' },
    paramBSpec: { label: 'Metros', kind: 'select', options: ['3', '6', '10', '15', '18', '25'] },
  },
  {
    type: 'set_visible',
    category: 'props',
    labels: { 'pt-BR': 'Definir Visível', en: 'Set Visible', 'zh-CN': '设置可见性' },
    color: '#7c3aed',
    defaultA: 'true',
    defaultB: '',
    paramASpec: { label: 'Estado', kind: 'select', options: ['true', 'false'] },
  },
  {
    type: 'set_scale',
    category: 'props',
    labels: { 'pt-BR': 'Definir Escala', en: 'Set Scale', 'zh-CN': '设置缩放' },
    color: '#7c3aed',
    defaultA: '1.0',
    defaultB: '',
    paramASpec: { label: 'Escala', kind: 'select', options: ['0.5', '0.75', '1.0', '1.25', '1.5', '2.0', '3.0'] },
  },
  {
    type: 'set_ai',
    category: 'props',
    labels: { 'pt-BR': 'Definir IA do Personagem', en: 'Set Character AI', 'zh-CN': '设置角色 AI' },
    color: '#9333ea',
    defaultA: 'police',
    defaultB: '',
    paramASpec: { label: 'Modo IA', kind: 'select', options: ['player', 'police', 'civilian', 'spider_bot', 'custom_blocks', 'none'] },
  },
  {
    type: 'set_weapon',
    category: 'combat',
    labels: { 'pt-BR': 'Equipar Arma', en: 'Equip Weapon', 'zh-CN': '装备武器' },
    color: '#b91c1c',
    defaultA: 'pistol',
    defaultB: '',
    paramASpec: { label: 'Arma', kind: 'select', options: ['none', 'pistol', 'emp_carbine', 'pulse_shotgun'] },
  },
  {
    type: 'log_message',
    category: 'props',
    labels: { 'pt-BR': 'Imprimir no Console', en: 'Print to Output', 'zh-CN': '输出到控制台' },
    color: '#475569',
    defaultA: 'Olá da Otv Engine!',
    defaultB: '',
    paramASpec: { label: 'Mensagem', kind: 'text' },
  },
];

let blockSeq = 1;

export function getBlockLabel(def: BlockDefinition): string {
  const lang = getLanguage();
  return def.labels[lang] ?? def.labels['pt-BR'];
}

export function createBlock(type: BlockType, paramA?: string, paramB?: string): LogicBlock {
  const def = BLOCK_CATALOG.find((b) => b.type === type) ?? BLOCK_CATALOG[0];
  return {
    id: `blk_${blockSeq++}`,
    type,
    paramA: paramA ?? def.defaultA,
    paramB: paramB ?? def.defaultB,
  };
}

export function compileBlocksToSource(nodeName: string, blocks: LogicBlock[]): string {
  const safeName = nodeName.replace(/\W+/g, '_');
  const lines: string[] = [
    `// VisualScript gerado pela Otv IA Game Engine (Godot-style Block Compiler)`,
    `export function _process_${safeName}(node: any, ctx: any, dt: number): void {`,
  ];

  let indent = '  ';
  for (const b of blocks) {
    switch (b.type) {
      case 'on_ready':
        lines.push(`${indent}// [_ready] Inicialização (${b.paramA || 'scene'}) de ${nodeName}`);
        break;
      case 'on_process':
        lines.push(`${indent}// [_process] Loop contínuo (${b.paramA || 'dt'})`);
        break;
      case 'move_toward':
        lines.push(`${indent}ctx.moveToward(node, '${b.paramA}', ${Number(b.paramB) || 2.5}, dt);`);
        break;
      case 'patrol_orbit':
        lines.push(`${indent}ctx.patrolOrbit(node, ${Number(b.paramA) || 3}, ${Number(b.paramB) || 1.8}, dt);`);
        break;
      case 'look_at':
        lines.push(`${indent}ctx.lookAt(node, '${b.paramA}');`);
        break;
      case 'rotate_y':
        lines.push(`${indent}node.rotation.y += (((${Number(b.paramA) || 60}) * Math.PI) / 180) * dt;`);
        break;
      case 'shoot':
        lines.push(`${indent}ctx.shootAt(node, '${b.paramA}', ${Number(b.paramB) || 8});`);
        break;
      case 'if_distance':
        lines.push(`${indent}if (ctx.distanceTo(node, '${b.paramA}') < ${Number(b.paramB) || 15}) {`);
        indent = '    ';
        break;
      case 'set_visible':
        lines.push(`${indent}node.visible = ${b.paramA !== 'false'};`);
        break;
      case 'set_scale':
        lines.push(`${indent}node.scale.setScalar(${Number(b.paramA) || 1});`);
        break;
      case 'set_ai':
        lines.push(`${indent}ctx.setAI(node, '${b.paramA}');`);
        break;
      case 'set_weapon':
        lines.push(`${indent}ctx.setWeapon(node, '${b.paramA}');`);
        break;
      case 'log_message':
        lines.push(`${indent}ctx.log(${JSON.stringify(b.paramA)});`);
        break;
    }
  }
  if (indent === '    ') {
    lines.push(`  }`);
  }
  lines.push(`}`);
  return lines.join('\n');
}

export function compileProjectToTypeScript(
  projectName: string,
  nodeScripts: Array<{ id: string; name: string; position: [number, number, number]; scale: [number, number, number]; blocks: LogicBlock[] }>,
): string {
  const header = [
    `// Arquivo gerado automaticamente pela Otv IA Game Engine`,
    `// Projeto: ${projectName} | Atualizado em: ${new Date().toISOString()}`,
    `import type { LogicBlock } from './blockProgramming';`,
    ``,
    `export interface GeneratedNodeState {`,
    `  id: string;`,
    `  name: string;`,
    `  position: [number, number, number];`,
    `  scale: [number, number, number];`,
    `  blocks: LogicBlock[];`,
    `}`,
    ``,
    `export const GENERATED_PROJECT_NAME = ${JSON.stringify(projectName)};`,
    `export const GENERATED_SCENE_NODES: GeneratedNodeState[] = ${JSON.stringify(nodeScripts, null, 2)};`,
    ``,
  ];

  const fns = nodeScripts.map((ns) => compileBlocksToSource(ns.name, ns.blocks));
  return [...header, ...fns].join('\n\n');
}

export interface BlockRuntimeContext {
  dt: number;
  elapsed: number;
  findTarget: (idOrName: string) => THREE.Object3D | null;
  shootAt: (source: THREE.Object3D, target: THREE.Object3D, damage: number) => void;
  setAI?: (ai: string) => void;
  setWeapon?: (weapon: string) => void;
  log: (msg: string) => void;
}

const runtimeCooldowns = new WeakMap<THREE.Object3D, number>();
const loggedOnce = new Set<string>();

export function executeNodeBlocks(
  nodeId: string,
  obj: THREE.Object3D,
  blocks: LogicBlock[],
  ctx: BlockRuntimeContext,
): void {
  let cd = Math.max(0, (runtimeCooldowns.get(obj) ?? 0) - ctx.dt);
  let conditionPassed = true;

  for (const b of blocks) {
    if (!conditionPassed && b.type !== 'if_distance') continue;

    switch (b.type) {
      case 'on_ready':
      case 'on_process':
        break;
      case 'if_distance': {
        const target = ctx.findTarget(b.paramA);
        const maxD = Number(b.paramB) || 15;
        conditionPassed = target ? obj.position.distanceTo(target.position) < maxD : false;
        break;
      }
      case 'move_toward': {
        const target = ctx.findTarget(b.paramA);
        if (!target || target === obj) break;
        const speed = Number(b.paramB) || 2.5;
        const dx = target.position.x - obj.position.x;
        const dz = target.position.z - obj.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 1.45) {
          obj.position.x += (dx / dist) * speed * ctx.dt;
          obj.position.z += (dz / dist) * speed * ctx.dt;
          obj.rotation.y = Math.atan2(dx, dz);
        }
        break;
      }
      case 'patrol_orbit': {
        const r = Number(b.paramA) || 3;
        const spd = Number(b.paramB) || 1.8;
        const angle = ctx.elapsed * 0.55;
        const tx = Math.cos(angle) * r;
        const tz = Math.sin(angle) * r;
        const dx = tx - obj.position.x;
        const dz = tz - obj.position.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.15) {
          obj.position.x += (dx / d) * spd * ctx.dt;
          obj.position.z += (dz / d) * spd * ctx.dt;
          obj.rotation.y = Math.atan2(dx, dz);
        }
        break;
      }
      case 'look_at': {
        const target = ctx.findTarget(b.paramA);
        if (!target || target === obj) break;
        const dx = target.position.x - obj.position.x;
        const dz = target.position.z - obj.position.z;
        if (Math.hypot(dx, dz) > 0.05) {
          obj.rotation.y = Math.atan2(dx, dz);
        }
        break;
      }
      case 'rotate_y': {
        const deg = Number(b.paramA) || 60;
        obj.rotation.y += THREE.MathUtils.degToRad(deg) * ctx.dt;
        break;
      }
      case 'shoot': {
        if (cd > 0) break;
        const target = ctx.findTarget(b.paramA);
        if (!target || target === obj) break;
        cd = 0.55;
        ctx.shootAt(obj, target, Number(b.paramB) || 8);
        break;
      }
      case 'set_visible': {
        obj.visible = b.paramA !== 'false';
        break;
      }
      case 'set_scale': {
        const s = Number(b.paramA);
        if (s > 0.05) obj.scale.setScalar(s);
        break;
      }
      case 'set_ai': {
        const key = `ai_${nodeId}_${b.id}`;
        if (!loggedOnce.has(key)) {
          loggedOnce.add(key);
          ctx.setAI?.(b.paramA);
        }
        break;
      }
      case 'set_weapon': {
        const key = `wpn_${nodeId}_${b.id}`;
        if (!loggedOnce.has(key)) {
          loggedOnce.add(key);
          ctx.setWeapon?.(b.paramA);
        }
        break;
      }
      case 'log_message': {
        const key = `log_${nodeId}_${b.id}`;
        if (!loggedOnce.has(key)) {
          loggedOnce.add(key);
          ctx.log(`[${nodeId}] ${b.paramA}`);
        }
        break;
      }
    }
  }

  runtimeCooldowns.set(obj, cd);
}
