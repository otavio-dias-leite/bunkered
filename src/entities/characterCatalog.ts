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
  emoji: string;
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
  emoji: string;
  descricao: string;
  bonus: string;
  defaultExpression: FaceExpression;
  speedMult: number;
  workRateMult: number;
  moraleBonus: number;
  preferredRooms: string[];
  phrases: string[];
}

export interface HatOption {
  id: HatId;
  nome: string;
  emoji: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export interface HairOption {
  id: HairId;
  nome: string;
  emoji: string;
}

export interface HairColorOption {
  id: string;
  nome: string;
  hex: string;
}

export interface JacketOption {
  id: JacketId;
  nome: string;
  emoji: string;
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
  { id: 'clara', nome: 'Clara Clássica', emoji: '🧑🏻', variant: 'player', tint: '#ffffff', faceTint: '#fff5ec', swatch: '#f3cfb3' },
  { id: 'dourada', nome: 'Dourada Solar', emoji: '🧑🏼', variant: 'player', tint: '#f3d7ba', faceTint: '#f2cfa8', swatch: '#e5b583' },
  { id: 'parda', nome: 'Parda Quente', emoji: '🧑🏽', variant: 'civilian', tint: '#d4a67d', faceTint: '#cf9b6e', swatch: '#c68d5d' },
  { id: 'morena', nome: 'Morena Bronze', emoji: '🧑🏾', variant: 'civilian', tint: '#b58059', faceTint: '#ab744c', swatch: '#9c643c' },
  { id: 'negra', nome: 'Negra Profunda', emoji: '🧑🏿', variant: 'civilian', tint: '#84563a', faceTint: '#7a4b30', swatch: '#6d4129' },
  { id: 'porcelana', nome: 'Porcelana Fria', emoji: '❄️', variant: 'player', tint: '#f2f0ff', faceTint: '#faf5f5', swatch: '#f7e5dc' },
  { id: 'oliva', nome: 'Oliva Urbana', emoji: '🫒', variant: 'civilian', tint: '#dfd0a8', faceTint: '#dfc99e', swatch: '#d3be8f' },
  { id: 'tatica', nome: 'Uniforme Tático', emoji: '👮', variant: 'npc', tint: '#ffffff', faceTint: '#f5d7bf', swatch: '#355c8a' },
  { id: 'civil', nome: 'Traje Civil', emoji: '🧥', variant: 'civilian', tint: '#ffffff', faceTint: '#f0cca8', swatch: '#6b7b8f' },
  { id: 'ciborgue', nome: 'Ciborgue Titânio', emoji: '🤖', variant: 'npc', tint: '#b6c7d9', faceTint: '#cbd8e6', swatch: '#92a8bf', metalness: 0.45, roughness: 0.35 },
  { id: 'neon_synth', nome: 'Synth Bunker', emoji: '💠', variant: 'player', tint: '#8edcf0', faceTint: '#bceef8', swatch: '#42d9e8', metalness: 0.25, roughness: 0.42 },
  { id: 'radioativo', nome: 'Mutante Esmeralda', emoji: '☢️', variant: 'civilian', tint: '#90df9f', faceTint: '#a6e8b0', swatch: '#48c774', roughness: 0.62 },
];

export const MIND_CATALOG: MindOption[] = [
  {
    id: 'estrategista',
    nome: 'Estrategista',
    emoji: '🧠',
    descricao: 'Planeja rotas e otimiza cada recurso do bunker.',
    bonus: '+25% moedas geradas',
    defaultExpression: 'normal',
    speedMult: 1.0,
    workRateMult: 1.25,
    moraleBonus: 2,
    preferredRooms: ['tesouraria', 'seguranca', 'laboratorio'],
    phrases: ['Calculando estoque...', 'Plano de defesa pronto!', 'Tudo sob controle no bunker.'],
  },
  {
    id: 'protetor',
    nome: 'Protetor',
    emoji: '🛡️',
    descricao: 'Sempre alerta na entrada e nas rondas de segurança.',
    bonus: '+20% proteção e moral',
    defaultExpression: 'angry',
    speedMult: 1.12,
    workRateMult: 1.1,
    moraleBonus: 4,
    preferredRooms: ['seguranca', 'dormitorio', 'gerador'],
    phrases: ['Perímetro limpo!', 'Ninguém passa pela comporta.', 'Patrulha concluída.'],
  },
  {
    id: 'criativo',
    nome: 'Criativo',
    emoji: '🎨',
    descricao: 'Transforma o refúgio num lugar acolhedor e animado.',
    bonus: '+25% moral da equipe',
    defaultExpression: 'happy',
    speedMult: 1.04,
    workRateMult: 1.1,
    moraleBonus: 6,
    preferredRooms: ['horta', 'cozinha', 'dormitorio'],
    phrases: ['Esse bunker ficou incrível!', 'Tive uma ideia nova!', 'Vamos deixar tudo mais vivo!'],
  },
  {
    id: 'cientifico',
    nome: 'Científico',
    emoji: '🔬',
    descricao: 'Analisa solo, energia e fórmulas para avançar o bunker.',
    bonus: '+30% em Laboratório e Horta',
    defaultExpression: 'surprised',
    speedMult: 0.98,
    workRateMult: 1.3,
    moraleBonus: 2,
    preferredRooms: ['laboratorio', 'horta', 'enfermaria'],
    phrases: ['Amostras promissoras!', 'Dados estabilizados.', 'Energia limpa operando em 98%.'],
  },
  {
    id: 'incansavel',
    nome: 'Incansável',
    emoji: '⚡',
    descricao: 'Move-se mais rápido e aguenta longas jornadas.',
    bonus: '+25% velocidade de movimento',
    defaultExpression: 'wink',
    speedMult: 1.25,
    workRateMult: 1.2,
    moraleBonus: 3,
    preferredRooms: ['gerador', 'cozinha', 'horta'],
    phrases: ['Bora construir mais!', 'Sem cansaço por aqui!', 'Próxima tarefa, já!'],
  },
  {
    id: 'otimista',
    nome: 'Otimista',
    emoji: '😄',
    descricao: 'Levanta o astral de todos os colegas ao redor.',
    bonus: '+30% recuperação de moral',
    defaultExpression: 'happy',
    speedMult: 1.06,
    workRateMult: 1.12,
    moraleBonus: 7,
    preferredRooms: ['cozinha', 'dormitorio', 'horta'],
    phrases: ['Hoje vai ser um ótimo dia!', 'Equipe nota dez!', 'Olha como estamos evoluindo!'],
  },
  {
    id: 'cauteloso',
    nome: 'Cauteloso',
    emoji: '👁️',
    descricao: 'Monitora suprimentos e evita desperdícios.',
    bonus: '-20% consumo de comida',
    defaultExpression: 'normal',
    speedMult: 0.94,
    workRateMult: 1.15,
    moraleBonus: 1,
    preferredRooms: ['enfermaria', 'tesouraria', 'dormitorio'],
    phrases: ['Conferindo as trancas...', 'Reserva de água verificada.', 'Melhor prevenir!'],
  },
  {
    id: 'lider',
    nome: 'Líder Nato',
    emoji: '👑',
    descricao: 'Coordena a equipe e inspira produtividade global.',
    bonus: '+15% eficiência geral',
    defaultExpression: 'wink',
    speedMult: 1.08,
    workRateMult: 1.22,
    moraleBonus: 5,
    preferredRooms: ['tesouraria', 'seguranca', 'gerador'],
    phrases: ['Excelente trabalho, time!', 'Vamos expandir o bunker!', 'Juntos somos invencíveis!'],
  },
  {
    id: 'improvisador',
    nome: 'Improvisador',
    emoji: '🔧',
    descricao: 'Conserta qualquer sistema e turbina a oficina.',
    bonus: '+30% em Gerador e Cozinha',
    defaultExpression: 'happy',
    speedMult: 1.08,
    workRateMult: 1.28,
    moraleBonus: 3,
    preferredRooms: ['gerador', 'cozinha', 'laboratorio'],
    phrases: ['Um ajuste aqui e pronto!', 'Gerador roncando bonito!', 'Improviso de mestre!'],
  },
  {
    id: 'solitario',
    nome: 'Focado',
    emoji: '🌙',
    descricao: 'Concentração absoluta em tarefas técnicas e silenciosas.',
    bonus: '+35% ritmo individual',
    defaultExpression: 'normal',
    speedMult: 1.02,
    workRateMult: 1.35,
    moraleBonus: 1,
    preferredRooms: ['laboratorio', 'dormitorio', 'tesouraria'],
    phrases: ['Em modo foco total.', 'Silêncio produtivo.', 'Meta concluída.'],
  },
];

export const HAT_CATALOG: HatOption[] = [
  { id: 'none', nome: 'Sem Chapéu', emoji: '🚫', primaryColor: '#475569', secondaryColor: '#334155', accentColor: '#94a3b8' },
  { id: 'bone_tatico', nome: 'Boné Tático', emoji: '🧢', primaryColor: '#253957', secondaryColor: '#17253a', accentColor: '#f5b841' },
  { id: 'capacete_bunker', nome: 'Capacete Bunker', emoji: '🪖', primaryColor: '#485b43', secondaryColor: '#2f3d2c', accentColor: '#e2a93b' },
  { id: 'gorro', nome: 'Gorro de Lã', emoji: '🧶', primaryColor: '#c2413a', secondaryColor: '#8d2a25', accentColor: '#f5e7d0' },
  { id: 'cartola', nome: 'Cartola Clássica', emoji: '🎩', primaryColor: '#1f232c', secondaryColor: '#14171d', accentColor: '#e5b84b' },
  { id: 'cowboy', nome: 'Explorador', emoji: '🤠', primaryColor: '#8a5632', secondaryColor: '#633a1e', accentColor: '#d9a441' },
  { id: 'chef', nome: 'Chapéu de Chef', emoji: '👨‍🍳', primaryColor: '#f8fafc', secondaryColor: '#e2e8f0', accentColor: '#d97706' },
  { id: 'boina', nome: 'Boina Estilosa', emoji: '🎨', primaryColor: '#6b2940', secondaryColor: '#4e1b2d', accentColor: '#f4c55c' },
  { id: 'coroa', nome: 'Coroa do Líder', emoji: '👑', primaryColor: '#f5be3d', secondaryColor: '#c88b1a', accentColor: '#38bdf8' },
  { id: 'visor_cyber', nome: 'Visor Cyber', emoji: '🕶️', primaryColor: '#232c3b', secondaryColor: '#141a24', accentColor: '#42d9e8' },
  { id: 'palha', nome: 'Chapéu de Palha', emoji: '🌾', primaryColor: '#e4be6c', secondaryColor: '#c79b44', accentColor: '#2f8f5b' },
];

export const HAIR_CATALOG: HairOption[] = [
  { id: 'classico', nome: 'Clássico', emoji: '💇' },
  { id: 'moicano', nome: 'Moicano', emoji: '🤘' },
  { id: 'afro', nome: 'Black Power', emoji: '✨' },
  { id: 'longo', nome: 'Longo Solto', emoji: '💁' },
  { id: 'coque', nome: 'Coque Alto', emoji: '🎀' },
  { id: 'maria_chiquinha', nome: 'Maria-Chiquinha', emoji: '🌟' },
  { id: 'franja_emo', nome: 'Franja Lateral', emoji: '⚡' },
  { id: 'espetado', nome: 'Espetado', emoji: '🔥' },
  { id: 'bob', nome: 'Corte Bob', emoji: '🌙' },
  { id: 'trancas', nome: 'Tranças', emoji: '🌿' },
  { id: 'careca', nome: 'Careca', emoji: '🥚' },
];

export const HAIR_COLORS: HairColorOption[] = [
  { id: 'castanho', nome: 'Castanho', hex: '#593625' },
  { id: 'preto', nome: 'Preto', hex: '#1c1f26' },
  { id: 'loiro', nome: 'Loiro', hex: '#dfba59' },
  { id: 'ruivo', nome: 'Ruivo', hex: '#b84928' },
  { id: 'prata', nome: 'Prateado', hex: '#cbd5e1' },
  { id: 'caramelo', nome: 'Caramelo', hex: '#945d34' },
  { id: 'ciano', nome: 'Azul Ciano', hex: '#2ec4d6' },
  { id: 'rosa', nome: 'Rosa Neon', hex: '#e85d9e' },
  { id: 'esmeralda', nome: 'Esmeralda', hex: '#2ea86b' },
  { id: 'vinho', nome: 'Vinho', hex: '#7a203e' },
];

export const JACKET_CATALOG: JacketOption[] = [
  { id: 'none', nome: 'Sem Jaqueta', emoji: '👕', primaryColor: '#64748b', secondaryColor: '#475569', trimColor: '#94a3b8' },
  { id: 'vermelha_sobrevivente', nome: 'Sobrevivente', emoji: '🧥', primaryColor: '#c93832', secondaryColor: '#8d2420', trimColor: '#e5b84b' },
  { id: 'colete_tatico', nome: 'Colete Tático', emoji: '🦺', primaryColor: '#27364d', secondaryColor: '#1b2636', trimColor: '#f0b849' },
  { id: 'jaleco_medico', nome: 'Jaleco Branco', emoji: '🥼', primaryColor: '#eef3f8', secondaryColor: '#d4dee8', trimColor: '#22c55e' },
  { id: 'couro_motociclista', nome: 'Couro Grafite', emoji: '🖤', primaryColor: '#24272f', secondaryColor: '#17191f', trimColor: '#cbd5e1' },
  { id: 'bomber_oliva', nome: 'Bomber Militar', emoji: '🪖', primaryColor: '#4a6140', secondaryColor: '#32422b', trimColor: '#ea8c2e' },
  { id: 'parka_neve', nome: 'Parka Polar', emoji: '❄️', primaryColor: '#2a5a8c', secondaryColor: '#1d4066', trimColor: '#e9eff5' },
  { id: 'blazer_executivo', nome: 'Blazer Executivo', emoji: '💼', primaryColor: '#333b4a', secondaryColor: '#222833', trimColor: '#d97706' },
  { id: 'avental_chef', nome: 'Dólmã de Chef', emoji: '🍳', primaryColor: '#f4efe6', secondaryColor: '#8a2d33', trimColor: '#d9a441' },
  { id: 'neon_cyber', nome: 'Cyber Bunker', emoji: '⚡', primaryColor: '#1a2230', secondaryColor: '#101620', trimColor: '#42d9e8', emissive: '#145f6b' },
  { id: 'capa_explorador', nome: 'Poncho Explorador', emoji: '🧭', primaryColor: '#b55d35', secondaryColor: '#7d3c20', trimColor: '#e9c46a' },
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
