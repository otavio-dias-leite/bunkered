import type { CharacterAppearance } from '../entities/characterCatalog';
import { ensureEntryConnection, type BunkerCell, type CellKind } from './bunkerGrid';

export type BunkerBiome = 'desert' | 'beach' | 'ship' | 'grass' | 'snow';

export interface Npc {
  id: string;
  nome: string;
  profissao: string;
  salario: number;
  visual: 'player' | 'npc' | 'civilian';
  preferredRoom: CellKind;
  appearance: CharacterAppearance;
}

export interface Room {
  id: CellKind;
  nome: string;
  cor: string;
  custo: number;
  acaoLabel: string;
  producao: {
    moedas?: number;
    comida?: number;
    energia?: number;
    moral?: number;
    cura?: number;
  };
}

export interface BunkerResources {
  moedas: number;
  comida: number;
  energia: number;
  moral: number;
  dia: number;
}

export interface BunkerConfig {
  slot: number;
  name: string;
  biome: BunkerBiome;
  mode: 'local' | 'online';
  crew: string[];
  cells: BunkerCell[];
  appearances: Record<string, CharacterAppearance>;
  resources: BunkerResources;
}

export const INITIAL_BUDGET = 1400;

export const BIOMES: Array<{ id: BunkerBiome; nome: string; cor: string }> = [
  { id: 'desert', nome: 'Deserto', cor: '#f5b841' },
  { id: 'beach', nome: 'Praia', cor: '#38bdf8' },
  { id: 'ship', nome: 'Nave', cor: '#60a5fa' },
  { id: 'grass', nome: 'Vale', cor: '#4ade80' },
  { id: 'snow', nome: 'Neve', cor: '#bae6fd' },
];

export const NPCS: Npc[] = [
  {
    id: 'policial',
    nome: 'Marcos Silva',
    profissao: 'Policial',
    salario: 4500,
    visual: 'npc',
    preferredRoom: 'seguranca',
    appearance: {
      skinId: 'tatica',
      mindId: 'protetor',
      hatId: 'bone_tatico',
      hairId: 'classico',
      hairColor: '#1c1f26',
      jacketId: 'colete_tatico',
      expression: 'normal',
      eyeColor: '#11131a',
    },
  },
  {
    id: 'investidor',
    nome: 'Ricardo Almeida',
    profissao: 'Investidor',
    salario: 9000,
    visual: 'civilian',
    preferredRoom: 'tesouraria',
    appearance: {
      skinId: 'dourada',
      mindId: 'estrategista',
      hatId: 'cartola',
      hairId: 'classico',
      hairColor: '#593625',
      jacketId: 'blazer_executivo',
      expression: 'wink',
      eyeColor: '#b45309',
    },
  },
  {
    id: 'medico',
    nome: 'Dra. Ana Paula',
    profissao: 'Médica',
    salario: 8000,
    visual: 'player',
    preferredRoom: 'enfermaria',
    appearance: {
      skinId: 'clara',
      mindId: 'cauteloso',
      hatId: 'none',
      hairId: 'coque',
      hairColor: '#593625',
      jacketId: 'jaleco_medico',
      expression: 'happy',
      eyeColor: '#15803d',
    },
  },
  {
    id: 'botanico',
    nome: 'Lucas Verde',
    profissao: 'Botânico',
    salario: 3800,
    visual: 'civilian',
    preferredRoom: 'horta',
    appearance: {
      skinId: 'parda',
      mindId: 'otimista',
      hatId: 'palha',
      hairId: 'trancas',
      hairColor: '#2ea86b',
      jacketId: 'capa_explorador',
      expression: 'happy',
      eyeColor: '#15803d',
    },
  },
  {
    id: 'engenheira',
    nome: 'Beatriz Costa',
    profissao: 'Engenheira',
    salario: 6500,
    visual: 'player',
    preferredRoom: 'gerador',
    appearance: {
      skinId: 'morena',
      mindId: 'improvisador',
      hatId: 'capacete_bunker',
      hairId: 'longo',
      hairColor: '#1c1f26',
      jacketId: 'bomber_oliva',
      expression: 'wink',
      eyeColor: '#b45309',
    },
  },
  {
    id: 'cozinheiro',
    nome: 'Seu Jorge',
    profissao: 'Cozinheiro',
    salario: 3200,
    visual: 'civilian',
    preferredRoom: 'cozinha',
    appearance: {
      skinId: 'negra',
      mindId: 'otimista',
      hatId: 'chef',
      hairId: 'afro',
      hairColor: '#1c1f26',
      jacketId: 'avental_chef',
      expression: 'happy',
      eyeColor: '#11131a',
    },
  },
  {
    id: 'cientista',
    nome: 'Dra. Yuki',
    profissao: 'Cientista',
    salario: 7500,
    visual: 'player',
    preferredRoom: 'laboratorio',
    appearance: {
      skinId: 'porcelana',
      mindId: 'cientifico',
      hatId: 'visor_cyber',
      hairId: 'bob',
      hairColor: '#2ec4d6',
      jacketId: 'jaleco_medico',
      expression: 'surprised',
      eyeColor: '#0891b2',
    },
  },
  {
    id: 'professora',
    nome: 'Tia Marta',
    profissao: 'Professora',
    salario: 3600,
    visual: 'civilian',
    preferredRoom: 'dormitorio',
    appearance: {
      skinId: 'oliva',
      mindId: 'criativo',
      hatId: 'boina',
      hairId: 'maria_chiquinha',
      hairColor: '#cbd5e1',
      jacketId: 'parka_neve',
      expression: 'happy',
      eyeColor: '#2563eb',
    },
  },
  {
    id: 'mecanico',
    nome: 'Rafael Turbo',
    profissao: 'Construtor',
    salario: 4800,
    visual: 'player',
    preferredRoom: 'gerador',
    appearance: {
      skinId: 'parda',
      mindId: 'incansavel',
      hatId: 'gorro',
      hairId: 'espetado',
      hairColor: '#b84928',
      jacketId: 'couro_motociclista',
      expression: 'happy',
      eyeColor: '#11131a',
    },
  },
  {
    id: 'hacker',
    nome: 'Nyx Zero',
    profissao: 'Cyber',
    salario: 7200,
    visual: 'player',
    preferredRoom: 'laboratorio',
    appearance: {
      skinId: 'neon_synth',
      mindId: 'solitario',
      hatId: 'visor_cyber',
      hairId: 'franja_emo',
      hairColor: '#e85d9e',
      jacketId: 'neon_cyber',
      expression: 'wink',
      eyeColor: '#0891b2',
    },
  },
  {
    id: 'exploradora',
    nome: 'Clara Horizonte',
    profissao: 'Exploradora',
    salario: 5400,
    visual: 'player',
    preferredRoom: 'seguranca',
    appearance: {
      skinId: 'dourada',
      mindId: 'lider',
      hatId: 'cowboy',
      hairId: 'trancas',
      hairColor: '#945d34',
      jacketId: 'vermelha_sobrevivente',
      expression: 'happy',
      eyeColor: '#15803d',
    },
  },
  {
    id: 'musico',
    nome: 'Leo Ritmo',
    profissao: 'Animador',
    salario: 3400,
    visual: 'civilian',
    preferredRoom: 'dormitorio',
    appearance: {
      skinId: 'morena',
      mindId: 'criativo',
      hatId: 'coroa',
      hairId: 'moicano',
      hairColor: '#dfba59',
      jacketId: 'couro_motociclista',
      expression: 'happy',
      eyeColor: '#be123c',
    },
  },
];

export const ROOMS: Room[] = [
  {
    id: 'elevador',
    nome: 'Elevador',
    cor: '#38bdf8',
    custo: 90,
    acaoLabel: 'Mover Andar',
    producao: {},
  },
  {
    id: 'escada',
    nome: 'Escada',
    cor: '#f59e0b',
    custo: 70,
    acaoLabel: 'Subir / Descer',
    producao: {},
  },
  {
    id: 'vazio',
    nome: 'Espaço Vazio',
    cor: '#64748b',
    custo: 40,
    acaoLabel: 'Espaço Vazio',
    producao: {},
  },
  {
    id: 'dormitorio',
    nome: 'Quarto',
    cor: '#3b82f6',
    custo: 120,
    acaoLabel: 'Descansar',
    producao: { moral: 6 },
  },
  {
    id: 'cozinha',
    nome: 'Cozinha',
    cor: '#f59e0b',
    custo: 160,
    acaoLabel: 'Cozinhar',
    producao: { comida: 8, moral: 3 },
  },
  {
    id: 'enfermaria',
    nome: 'Enfermaria',
    cor: '#ef4444',
    custo: 200,
    acaoLabel: 'Curar',
    producao: { moral: 4, cura: 12 },
  },
  {
    id: 'horta',
    nome: 'Horta',
    cor: '#22c55e',
    custo: 180,
    acaoLabel: 'Colher',
    producao: { comida: 12 },
  },
  {
    id: 'seguranca',
    nome: 'Segurança',
    cor: '#6366f1',
    custo: 240,
    acaoLabel: 'Ronda',
    producao: { moedas: 12, moral: 4 },
  },
  {
    id: 'tesouraria',
    nome: 'Tesouraria',
    cor: '#eab308',
    custo: 280,
    acaoLabel: 'Coletar',
    producao: { moedas: 26 },
  },
  {
    id: 'gerador',
    nome: 'Gerador',
    cor: '#06b6d4',
    custo: 220,
    acaoLabel: 'Turbinar',
    producao: { energia: 16, moedas: 6 },
  },
  {
    id: 'laboratorio',
    nome: 'Laboratório',
    cor: '#14b8a6',
    custo: 300,
    acaoLabel: 'Pesquisar',
    producao: { moedas: 18, energia: 8 },
  },
];

export const BUNKER_PRESETS: Array<{
  id: string;
  nome: string;
  cells: BunkerCell[];
}> = [
  {
    id: 'equilibrado',
    nome: 'Subterrâneo',
    cells: [
      { gx: 0, level: -1, gz: 0, kind: 'elevador' },
      { gx: -1, level: -1, gz: 0, kind: 'dormitorio' },
      { gx: 1, level: -1, gz: 0, kind: 'cozinha' },
      { gx: 0, level: -1, gz: -1, kind: 'vazio' },
      { gx: 0, level: -2, gz: 0, kind: 'elevador' },
      { gx: -1, level: -2, gz: 0, kind: 'horta' },
      { gx: 1, level: -2, gz: 0, kind: 'gerador' },
      { gx: 0, level: -2, gz: -1, kind: 'tesouraria' },
    ],
  },
  {
    id: 'escadaria',
    nome: 'Escadaria',
    cells: [
      { gx: 0, level: -1, gz: 0, kind: 'escada' },
      { gx: -1, level: -1, gz: 0, kind: 'seguranca' },
      { gx: 1, level: -1, gz: 0, kind: 'dormitorio' },
      { gx: 0, level: -2, gz: 0, kind: 'escada' },
      { gx: -1, level: -2, gz: 0, kind: 'enfermaria' },
      { gx: 1, level: -2, gz: 0, kind: 'gerador' },
    ],
  },
  {
    id: 'profundo',
    nome: '3 Andares',
    cells: [
      { gx: 0, level: -1, gz: 0, kind: 'elevador' },
      { gx: -1, level: -1, gz: 0, kind: 'dormitorio' },
      { gx: 1, level: -1, gz: 0, kind: 'cozinha' },
      { gx: 0, level: -2, gz: 0, kind: 'elevador' },
      { gx: -1, level: -2, gz: 0, kind: 'horta' },
      { gx: 1, level: -2, gz: 0, kind: 'laboratorio' },
      { gx: 0, level: -3, gz: 0, kind: 'elevador' },
      { gx: 1, level: -3, gz: 0, kind: 'gerador' },
    ],
  },
];

export function getNpcById(id: string): Npc | undefined {
  return NPCS.find((n) => n.id === id);
}

export function getRoomById(id: string): Room | undefined {
  return ROOMS.find((r) => r.id === id);
}

export function defaultAppearanceForNpc(id: string): CharacterAppearance {
  const npc = getNpcById(id);
  if (npc) return { ...npc.appearance };
  return { ...NPCS[0].appearance };
}

export function buildDefaultCells(): BunkerCell[] {
  return ensureEntryConnection(BUNKER_PRESETS[0].cells.map((c) => ({ ...c })));
}
