import type { FaceExpression } from './createChibiCharacter';

export type SkinId =
  | 'clara'
  | 'dourada'
  | 'parda'
  | 'morena'
  | 'negra'
  | 'porcelana'
  | 'oliva'
  | 'tatica'
  | 'civil'
  | 'ciborgue'
  | 'neon_synth'
  | 'radioativo';

export type MindId =
  | 'estrategista'
  | 'protetor'
  | 'criativo'
  | 'cientifico'
  | 'incansavel'
  | 'otimista'
  | 'cauteloso'
  | 'lider'
  | 'improvisador'
  | 'solitario';

export type HatId =
  | 'none'
  | 'bone_tatico'
  | 'capacete_bunker'
  | 'gorro'
  | 'cartola'
  | 'cowboy'
  | 'chef'
  | 'boina'
  | 'coroa'
  | 'visor_cyber'
  | 'palha';

export type HairId =
  | 'classico'
  | 'moicano'
  | 'afro'
  | 'longo'
  | 'coque'
  | 'maria_chiquinha'
  | 'franja_emo'
  | 'espetado'
  | 'bob'
  | 'trancas'
  | 'careca';

export type JacketId =
  | 'none'
  | 'vermelha_sobrevivente'
  | 'colete_tatico'
  | 'jaleco_medico'
  | 'couro_motociclista'
  | 'bomber_oliva'
  | 'parka_neve'
  | 'blazer_executivo'
  | 'avental_chef'
  | 'neon_cyber'
  | 'capa_explorador';

export interface SkinOption {
  id: SkinId;
  nome: string;
  variant: 'player' | 'npc' | 'civilian';
  tint: string;
  faceTint: string;
  swatch: string;
  metalness?: number;
  roughness?: number;
}

export interface MindOption {
  id: MindId;
  nome: string;
  defaultExpression: FaceExpression;
  speedMult: number;
  workRateMult: number;
  moraleBonus: number;
  preferredRooms: string[];
}

export interface HatOption {
  id: HatId;
  nome: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export interface HairOption {
  id: HairId;
  nome: string;
}

export interface HairColorOption {
  id: string;
  nome: string;
  hex: string;
}

export interface JacketOption {
  id: JacketId;
  nome: string;
  primaryColor: string;
  secondaryColor: string;
  trimColor: string;
  emissive?: string;
}

export interface CharacterAppearance {
  skinId: SkinId;
  mindId: MindId;
  hatId: HatId;
  hairId: HairId;
  hairColor: string;
  jacketId: JacketId;
  expression: FaceExpression;
  eyeColor: string;
}

export const SKIN_CATALOG: SkinOption[] = [
  { id: 'clara', nome: 'Clara', variant: 'player', tint: '#ffffff', faceTint: '#fff5ec', swatch: '#f3cfb3' },
  { id: 'dourada', nome: 'Dourada', variant: 'player', tint: '#f3d7ba', faceTint: '#f2cfa8', swatch: '#e5b583' },
  { id: 'parda', nome: 'Parda', variant: 'civilian', tint: '#d4a67d', faceTint: '#cf9b6e', swatch: '#c68d5d' },
  { id: 'morena', nome: 'Morena', variant: 'civilian', tint: '#b58059', faceTint: '#ab744c', swatch: '#9c643c' },
  { id: 'negra', nome: 'Negra', variant: 'civilian', tint: '#84563a', faceTint: '#7a4b30', swatch: '#6d4129' },
  { id: 'porcelana', nome: 'Porcelana', variant: 'player', tint: '#f2f0ff', faceTint: '#faf5f5', swatch: '#f7e5dc' },
  { id: 'oliva', nome: 'Oliva', variant: 'civilian', tint: '#dfd0a8', faceTint: '#dfc99e', swatch: '#d3be8f' },
  { id: 'tatica', nome: 'Tático', variant: 'npc', tint: '#ffffff', faceTint: '#f5d7bf', swatch: '#355c8a' },
  { id: 'civil', nome: 'Civil', variant: 'civilian', tint: '#ffffff', faceTint: '#f0cca8', swatch: '#6b7b8f' },
  { id: 'ciborgue', nome: 'Ciborgue', variant: 'npc', tint: '#b6c7d9', faceTint: '#cbd8e6', swatch: '#92a8bf', metalness: 0.45, roughness: 0.35 },
  { id: 'neon_synth', nome: 'Synth', variant: 'player', tint: '#8edcf0', faceTint: '#bceef8', swatch: '#42d9e8', metalness: 0.25, roughness: 0.42 },
  { id: 'radioativo', nome: 'Esmeralda', variant: 'civilian', tint: '#90df9f', faceTint: '#a6e8b0', swatch: '#48c774', roughness: 0.62 },
];

export const MIND_CATALOG: MindOption[] = [
  { id: 'estrategista', nome: 'Estrategista', defaultExpression: 'normal', speedMult: 1.0, workRateMult: 1.25, moraleBonus: 2, preferredRooms: ['tesouraria', 'seguranca', 'laboratorio'] },
  { id: 'protetor', nome: 'Protetor', defaultExpression: 'angry', speedMult: 1.12, workRateMult: 1.1, moraleBonus: 4, preferredRooms: ['seguranca', 'dormitorio', 'gerador'] },
  { id: 'criativo', nome: 'Criativo', defaultExpression: 'happy', speedMult: 1.04, workRateMult: 1.1, moraleBonus: 6, preferredRooms: ['horta', 'cozinha', 'dormitorio'] },
  { id: 'cientifico', nome: 'Científico', defaultExpression: 'surprised', speedMult: 0.98, workRateMult: 1.3, moraleBonus: 2, preferredRooms: ['laboratorio', 'horta', 'enfermaria'] },
  { id: 'incansavel', nome: 'Incansável', defaultExpression: 'wink', speedMult: 1.25, workRateMult: 1.2, moraleBonus: 3, preferredRooms: ['gerador', 'cozinha', 'horta'] },
  { id: 'otimista', nome: 'Otimista', defaultExpression: 'happy', speedMult: 1.06, workRateMult: 1.12, moraleBonus: 7, preferredRooms: ['cozinha', 'dormitorio', 'horta'] },
  { id: 'cauteloso', nome: 'Cauteloso', defaultExpression: 'normal', speedMult: 0.94, workRateMult: 1.15, moraleBonus: 1, preferredRooms: ['enfermaria', 'tesouraria', 'dormitorio'] },
  { id: 'lider', nome: 'Líder', defaultExpression: 'wink', speedMult: 1.08, workRateMult: 1.22, moraleBonus: 5, preferredRooms: ['tesouraria', 'seguranca', 'gerador'] },
  { id: 'improvisador', nome: 'Improvisador', defaultExpression: 'happy', speedMult: 1.08, workRateMult: 1.28, moraleBonus: 3, preferredRooms: ['gerador', 'cozinha', 'laboratorio'] },
  { id: 'solitario', nome: 'Focado', defaultExpression: 'normal', speedMult: 1.02, workRateMult: 1.35, moraleBonus: 1, preferredRooms: ['laboratorio', 'dormitorio', 'tesouraria'] },
];

export const HAT_CATALOG: HatOption[] = [
  { id: 'none', nome: 'Sem Chapéu', primaryColor: '#475569', secondaryColor: '#334155', accentColor: '#94a3b8' },
  { id: 'bone_tatico', nome: 'Boné Tático', primaryColor: '#253957', secondaryColor: '#17253a', accentColor: '#f5b841' },
  { id: 'capacete_bunker', nome: 'Capacete', primaryColor: '#485b43', secondaryColor: '#2f3d2c', accentColor: '#e2a93b' },
  { id: 'gorro', nome: 'Gorro', primaryColor: '#c2413a', secondaryColor: '#8d2a25', accentColor: '#f5e7d0' },
  { id: 'cartola', nome: 'Cartola', primaryColor: '#1f232c', secondaryColor: '#14171d', accentColor: '#e5b84b' },
  { id: 'cowboy', nome: 'Explorador', primaryColor: '#8a5632', secondaryColor: '#633a1e', accentColor: '#d9a441' },
  { id: 'chef', nome: 'Chef', primaryColor: '#f8fafc', secondaryColor: '#e2e8f0', accentColor: '#d97706' },
  { id: 'boina', nome: 'Boina', primaryColor: '#6b2940', secondaryColor: '#4e1b2d', accentColor: '#f4c55c' },
  { id: 'coroa', nome: 'Coroa', primaryColor: '#f5be3d', secondaryColor: '#c88b1a', accentColor: '#38bdf8' },
  { id: 'visor_cyber', nome: 'Visor Cyber', primaryColor: '#232c3b', secondaryColor: '#141a24', accentColor: '#42d9e8' },
  { id: 'palha', nome: 'Palha', primaryColor: '#e4be6c', secondaryColor: '#c79b44', accentColor: '#2f8f5b' },
];

export const HAIR_CATALOG: HairOption[] = [
  { id: 'classico', nome: 'Clássico' },
  { id: 'moicano', nome: 'Moicano' },
  { id: 'afro', nome: 'Black Power' },
  { id: 'longo', nome: 'Longo' },
  { id: 'coque', nome: 'Coque' },
  { id: 'maria_chiquinha', nome: 'Maria-Chiquinha' },
  { id: 'franja_emo', nome: 'Franja' },
  { id: 'espetado', nome: 'Espetado' },
  { id: 'bob', nome: 'Bob' },
  { id: 'trancas', nome: 'Tranças' },
  { id: 'careca', nome: 'Careca' },
];

export const HAIR_COLORS: HairColorOption[] = [
  { id: 'castanho', nome: 'Castanho', hex: '#593625' },
  { id: 'preto', nome: 'Preto', hex: '#1c1f26' },
  { id: 'loiro', nome: 'Loiro', hex: '#dfba59' },
  { id: 'ruivo', nome: 'Ruivo', hex: '#b84928' },
  { id: 'prata', nome: 'Prata', hex: '#cbd5e1' },
  { id: 'caramelo', nome: 'Caramelo', hex: '#945d34' },
  { id: 'ciano', nome: 'Ciano', hex: '#2ec4d6' },
  { id: 'rosa', nome: 'Rosa', hex: '#e85d9e' },
  { id: 'esmeralda', nome: 'Esmeralda', hex: '#2ea86b' },
  { id: 'vinho', nome: 'Vinho', hex: '#7a203e' },
];

export const JACKET_CATALOG: JacketOption[] = [
  { id: 'none', nome: 'Sem Jaqueta', primaryColor: '#64748b', secondaryColor: '#475569', trimColor: '#94a3b8' },
  { id: 'vermelha_sobrevivente', nome: 'Sobrevivente', primaryColor: '#c93832', secondaryColor: '#8d2420', trimColor: '#e5b84b' },
  { id: 'colete_tatico', nome: 'Colete Tático', primaryColor: '#27364d', secondaryColor: '#1b2636', trimColor: '#f0b849' },
  { id: 'jaleco_medico', nome: 'Jaleco', primaryColor: '#eef3f8', secondaryColor: '#d4dee8', trimColor: '#22c55e' },
  { id: 'couro_motociclista', nome: 'Couro', primaryColor: '#24272f', secondaryColor: '#17191f', trimColor: '#cbd5e1' },
  { id: 'bomber_oliva', nome: 'Bomber', primaryColor: '#4a6140', secondaryColor: '#32422b', trimColor: '#ea8c2e' },
  { id: 'parka_neve', nome: 'Parka', primaryColor: '#2a5a8c', secondaryColor: '#1d4066', trimColor: '#e9eff5' },
  { id: 'blazer_executivo', nome: 'Blazer', primaryColor: '#333b4a', secondaryColor: '#222833', trimColor: '#d97706' },
  { id: 'avental_chef', nome: 'Chef', primaryColor: '#f4efe6', secondaryColor: '#8a2d33', trimColor: '#d9a441' },
  { id: 'neon_cyber', nome: 'Cyber', primaryColor: '#1a2230', secondaryColor: '#101620', trimColor: '#42d9e8', emissive: '#145f6b' },
  { id: 'capa_explorador', nome: 'Poncho', primaryColor: '#b55d35', secondaryColor: '#7d3c20', trimColor: '#e9c46a' },
];

export const EYE_COLOR_PRESETS = [
  { nome: 'Escuro', hex: '#11131a' },
  { nome: 'Azul', hex: '#2563eb' },
  { nome: 'Verde', hex: '#15803d' },
  { nome: 'Âmbar', hex: '#b45309' },
  { nome: 'Ciano', hex: '#0891b2' },
  { nome: 'Rubi', hex: '#be123c' },
];

export function getSkinOption(id?: string): SkinOption {
  return SKIN_CATALOG.find((s) => s.id === id) ?? SKIN_CATALOG[0];
}

export function getMindOption(id?: string): MindOption {
  return MIND_CATALOG.find((m) => m.id === id) ?? MIND_CATALOG[0];
}

export function getHatOption(id?: string): HatOption {
  return HAT_CATALOG.find((h) => h.id === id) ?? HAT_CATALOG[0];
}

export function getHairOption(id?: string): HairOption {
  return HAIR_CATALOG.find((h) => h.id === id) ?? HAIR_CATALOG[0];
}

export function getJacketOption(id?: string): JacketOption {
  return JACKET_CATALOG.find((j) => j.id === id) ?? JACKET_CATALOG[0];
}

export function createRandomAppearance(): CharacterAppearance {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const mind = pick(MIND_CATALOG);
  return {
    skinId: pick(SKIN_CATALOG).id,
    mindId: mind.id,
    hatId: Math.random() < 0.65 ? pick(HAT_CATALOG.slice(1)).id : 'none',
    hairId: pick(HAIR_CATALOG).id,
    hairColor: pick(HAIR_COLORS).hex,
    jacketId: pick(JACKET_CATALOG.slice(1)).id,
    expression: mind.defaultExpression,
    eyeColor: pick(EYE_COLOR_PRESETS).hex,
  };
}
