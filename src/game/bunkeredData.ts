export interface Npc {
  id: string; nome: string; profissao: string; salario: number; emoji: string; tarefa: string;
  visual: 'player' | 'npc' | 'civilian';
}
export interface Room { id: string; nome: string; cor: string; custo: number; emoji: string; tarefa: string }

export const NPCS: Npc[] = [
  { id: 'policial', nome: 'Marcos Silva', profissao: 'Policial', salario: 4500, emoji: '👮', tarefa: 'Patrulhar o perímetro e manter a ordem', visual: 'npc' },
  { id: 'investidor', nome: 'Ricardo Almeida', profissao: 'Investidor', salario: 9000, emoji: '💼', tarefa: 'Investir e fazer o dinheiro render', visual: 'civilian' },
  { id: 'medico', nome: 'Dra. Ana Paula', profissao: 'Médica', salario: 8000, emoji: '🩺', tarefa: 'Cuidar da saúde da equipe', visual: 'player' },
  { id: 'botanico', nome: 'Lucas Verde', profissao: 'Botânico', salario: 3800, emoji: '🌱', tarefa: 'Cultivar a horta do bunker', visual: 'civilian' },
  { id: 'engenheira', nome: 'Beatriz Costa', profissao: 'Engenheira', salario: 6500, emoji: '🔧', tarefa: 'Manter geradores e máquinas', visual: 'player' },
  { id: 'cozinheiro', nome: 'Seu Jorge', profissao: 'Cozinheiro', salario: 3200, emoji: '👨‍🍳', tarefa: 'Preparar as refeições', visual: 'civilian' },
  { id: 'cientista', nome: 'Dra. Yuki', profissao: 'Cientista', salario: 7500, emoji: '🔬', tarefa: 'Pesquisar água e energia limpa', visual: 'player' },
  { id: 'professora', nome: 'Tia Marta', profissao: 'Professora', salario: 3600, emoji: '📚', tarefa: 'Ensinar e organizar a rotina', visual: 'civilian' },
];

export const ROOMS: Room[] = [
  { id: 'dormitorio', nome: 'Dormitório', cor: '#3b82f6', custo: 100, emoji: '🛏️', tarefa: 'Descansar e recuperar energia' },
  { id: 'cozinha', nome: 'Cozinha', cor: '#f59e0b', custo: 150, emoji: '🍳', tarefa: 'Preparar refeições' },
  { id: 'enfermaria', nome: 'Enfermaria', cor: '#ef4444', custo: 200, emoji: '🩺', tarefa: 'Tratar ferimentos e doenças' },
  { id: 'horta', nome: 'Horta', cor: '#22c55e', custo: 180, emoji: '🌱', tarefa: 'Cultivar alimentos' },
  { id: 'seguranca', nome: 'Segurança', cor: '#8b5cf6', custo: 250, emoji: '🛡️', tarefa: 'Monitorar e defender o bunker' },
  { id: 'tesouraria', nome: 'Tesouraria', cor: '#eab308', custo: 300, emoji: '💰', tarefa: 'Guardar recursos e tesouros' },
];
