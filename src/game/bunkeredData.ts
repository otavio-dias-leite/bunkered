import type { CharacterAppearance } from '../entities/characterCatalog';

export type BunkerBiome = 'grass' | 'sand' | 'snow' | 'stone';

export interface Npc {
  id: string;
  nome: string;
  profissao: string;
  salario: number;
  emoji: string;
  tarefa: string;
  visual: 'player' | 'npc' | 'civilian';
  preferredRoom: string;
  appearance: CharacterAppearance;
}

export interface Room {
  id: string;
  nome: string;
  cor: string;
  custo: number;
  emoji: string;
  tarefa: string;
  descricao: string;
  acaoLabel: string;
  producao: {
    moedas?: number;
    comida?: number;
    energia?: number;
    moral?: number;
    cura?: number;
  };
}

export interface BunkerSlotSpec {
  index: number;
  label: string;
  wing: 'left' | 'right' | 'north';
  x: number;
  z: number;
  doorFacing: 'east' | 'west' | 'south';
  /** Ponto no corredor central em frente à porta desta sala (para navegação de NPCs). */
  corridorX: number;
  corridorZ: number;
}

export interface BunkerRoomPlacement {
  slotIndex: number;
  roomId: string;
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
  rooms: string[];
  placements: BunkerRoomPlacement[];
  appearances: Record<string, CharacterAppearance>;
  resources: BunkerResources;
}

export const INITIAL_BUDGET = 1100;

export const BIOMES: Array<{ id: BunkerBiome; nome: string; emoji: string; desc: string; cor: string }> = [
  { id: 'grass', nome: 'Vale Verde', emoji: '🌿', desc: 'Terreno fértil com clima ameno', cor: '#4ade80' },
  { id: 'sand', nome: 'Deserto Dourado', emoji: '🏜️', desc: 'Areias quentes e alta luz solar', cor: '#f5b841' },
  { id: 'snow', nome: 'Tundra Polar', emoji: '❄️', desc: 'Neve espessa e refúgio térmico', cor: '#7dd3fc' },
  { id: 'stone', nome: 'Cratera Rochosa', emoji: '🪨', desc: 'Solo mineral fortificado', cor: '#94a3b8' },
];

/**
 * Planta real em U ao redor do Átrio Central (x ∈ [-3.4, 3.4], z ∈ [-8.2, 6.6]).
 * Cada sala mede 4.6m x 4.6m sem sobreposição e com porta aberta para o corredor central.
 */
export const BUNKER_SLOTS: BunkerSlotSpec[] = [
  { index: 0, label: 'Ala Esq. Frente', wing: 'left', x: -5.8, z: 4.2, doorFacing: 'east', corridorX: -2.2, corridorZ: 4.2 },
  { index: 1, label: 'Ala Esq. Centro', wing: 'left', x: -5.8, z: -0.7, doorFacing: 'east', corridorX: -2.2, corridorZ: -0.7 },
  { index: 2, label: 'Ala Esq. Fundo', wing: 'left', x: -5.8, z: -5.6, doorFacing: 'east', corridorX: -2.2, corridorZ: -5.6 },
  { index: 3, label: 'Ala Dir. Frente', wing: 'right', x: 5.8, z: 4.2, doorFacing: 'west', corridorX: 2.2, corridorZ: 4.2 },
  { index: 4, label: 'Ala Dir. Centro', wing: 'right', x: 5.8, z: -0.7, doorFacing: 'west', corridorX: 2.2, corridorZ: -0.7 },
  { index: 5, label: 'Ala Dir. Fundo', wing: 'right', x: 5.8, z: -5.6, doorFacing: 'west', corridorX: 2.2, corridorZ: -5.6 },
  { index: 6, label: 'Ala Norte Esq.', wing: 'north', x: -2.5, z: -10.6, doorFacing: 'south', corridorX: -2.5, corridorZ: -6.8 },
  { index: 7, label: 'Ala Norte Dir.', wing: 'north', x: 2.5, z: -10.6, doorFacing: 'south', corridorX: 2.5, corridorZ: -6.8 },
];

export const NPCS: Npc[] = [
  {
    id: 'policial',
    nome: 'Marcos Silva',
    profissao: 'Policial',
    salario: 4500,
    emoji: '👮',
    tarefa: 'Patrulhar o perímetro e manter a ordem',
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
    emoji: '💼',
    tarefa: 'Gerenciar reservas e multiplicar moedas',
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
    emoji: '🩺',
    tarefa: 'Cuidar da saúde e recuperar a equipe',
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
    emoji: '🌱',
    tarefa: 'Cultivar alimentos frescos na horta',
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
    emoji: '🔧',
    tarefa: 'Manter geradores e estruturas do bunker',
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
    emoji: '👨‍🍳',
    tarefa: 'Preparar refeições nutritivas para todos',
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
    emoji: '🔬',
    tarefa: 'Pesquisar energia limpa e tecnologia',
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
    emoji: '📚',
    tarefa: 'Organizar a rotina e elevar a moral',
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
    emoji: '🛠️',
    tarefa: 'Reforçar paredes e montar novas salas',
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
    profissao: 'Operadora Cyber',
    salario: 7200,
    emoji: '💻',
    tarefa: 'Monitorar radares e redes do refúgio',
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
    emoji: '🧭',
    tarefa: 'Mapear suprimentos ao redor do bunker',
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
    emoji: '🎸',
    tarefa: 'Manter o astral da equipe sempre lá em cima',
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
    id: 'dormitorio',
    nome: 'Dormitório',
    cor: '#3b82f6',
    custo: 120,
    emoji: '🛏️',
    tarefa: 'Descansar e recuperar vigor',
    descricao: 'Beliches confortáveis que elevam a moral e recuperam o vigor da equipe.',
    acaoLabel: 'Descansar (+Vigor / +Moral)',
    producao: { moral: 6 },
  },
  {
    id: 'cozinha',
    nome: 'Cozinha',
    cor: '#f59e0b',
    custo: 160,
    emoji: '🍳',
    tarefa: 'Preparar refeições quentes',
    descricao: 'Fogão e mesa comunitária que produzem comida e mantêm todos felizes.',
    acaoLabel: 'Cozinhar (+18 Comida)',
    producao: { comida: 8, moral: 3 },
  },
  {
    id: 'enfermaria',
    nome: 'Enfermaria',
    cor: '#ef4444',
    custo: 200,
    emoji: '🩺',
    tarefa: 'Tratar ferimentos e cuidar da saúde',
    descricao: 'Leito clínico e kits médicos para curar a equipe e prevenir baixas.',
    acaoLabel: 'Check-up (+Vida / +Moral)',
    producao: { moral: 4, cura: 12 },
  },
  {
    id: 'horta',
    nome: 'Horta',
    cor: '#22c55e',
    custo: 180,
    emoji: '🌱',
    tarefa: 'Cultivar alimentos hidropônicos',
    descricao: 'Canteiros iluminados que garantem colheita constante de suprimentos.',
    acaoLabel: 'Colher (+22 Comida)',
    producao: { comida: 12 },
  },
  {
    id: 'seguranca',
    nome: 'Segurança',
    cor: '#6366f1',
    custo: 240,
    emoji: '🛡️',
    tarefa: 'Monitorar radares e defender o bunker',
    descricao: 'Central tática com radar rotativo para proteger o perímetro.',
    acaoLabel: 'Fazer Ronda (+20 Moedas)',
    producao: { moedas: 12, moral: 4 },
  },
  {
    id: 'tesouraria',
    nome: 'Tesouraria',
    cor: '#eab308',
    custo: 280,
    emoji: '💰',
    tarefa: 'Gerenciar reservas e gerar rendimento',
    descricao: 'Cofre blindado que rende moedas automaticamente a cada ciclo.',
    acaoLabel: 'Coletar Lucro (+45 Moedas)',
    producao: { moedas: 26 },
  },
  {
    id: 'gerador',
    nome: 'Gerador',
    cor: '#06b6d4',
    custo: 220,
    emoji: '⚡',
    tarefa: 'Fornecer energia para todo o bunker',
    descricao: 'Turbina energética que alimenta iluminação, horta e sistemas.',
    acaoLabel: 'Turbinar (+25 Energia)',
    producao: { energia: 16, moedas: 6 },
  },
  {
    id: 'laboratorio',
    nome: 'Laboratório',
    cor: '#14b8a6',
    custo: 300,
    emoji: '🔬',
    tarefa: 'Pesquisar inovações de sobrevivência',
    descricao: 'Bancada avançada que gera moedas de pesquisa e otimiza energia.',
    acaoLabel: 'Pesquisar (+35 Moedas / +10 Energia)',
    producao: { moedas: 18, energia: 8 },
  },
];

export const BUNKER_PRESETS: Array<{
  id: string;
  nome: string;
  emoji: string;
  placements: BunkerRoomPlacement[];
}> = [
  {
    id: 'equilibrado',
    nome: 'Equilibrado',
    emoji: '⚖️',
    placements: [
      { slotIndex: 0, roomId: 'dormitorio' },
      { slotIndex: 1, roomId: 'cozinha' },
      { slotIndex: 3, roomId: 'horta' },
      { slotIndex: 4, roomId: 'gerador' },
      { slotIndex: 6, roomId: 'tesouraria' },
    ],
  },
  {
    id: 'fortaleza',
    nome: 'Fortaleza',
    emoji: '🛡️',
    placements: [
      { slotIndex: 0, roomId: 'seguranca' },
      { slotIndex: 3, roomId: 'seguranca' },
      { slotIndex: 1, roomId: 'enfermaria' },
      { slotIndex: 4, roomId: 'gerador' },
      { slotIndex: 6, roomId: 'dormitorio' },
    ],
  },
  {
    id: 'ciencia',
    nome: 'Científico',
    emoji: '🔬',
    placements: [
      { slotIndex: 0, roomId: 'dormitorio' },
      { slotIndex: 1, roomId: 'horta' },
      { slotIndex: 3, roomId: 'gerador' },
      { slotIndex: 4, roomId: 'laboratorio' },
      { slotIndex: 7, roomId: 'enfermaria' },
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

export function buildDefaultPlacements(roomIds: string[]): BunkerRoomPlacement[] {
  return roomIds
    .slice(0, BUNKER_SLOTS.length)
    .map((roomId, i) => ({ slotIndex: i, roomId }));
}
