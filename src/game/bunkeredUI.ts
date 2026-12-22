import { NPCS, ROOMS } from './bunkeredData';
import './bunkered.css';

export interface BunkerConfig { slot: number; mode: 'local' | 'online'; crew: string[]; rooms: string[] }

interface Callbacks {
  onStart: (config: BunkerConfig) => void;
  onOpenEngine: () => void;
  onSelectMember: (index: number) => void;
}

const SAVE_KEY = 'bunkered';
type Save = Omit<BunkerConfig, 'slot'> | null;

function loadSaves(): Save[] {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '[]') as Save[];
    return [0, 1, 2, 3].map((i) => (Array.isArray(data[i]?.crew) && Array.isArray(data[i]?.rooms) ? data[i] : null));
  } catch {
    return [null, null, null, null];
  }
}

export function createBunkeredUI(callbacks: Callbacks) {
  const root = document.createElement('div');
  root.id = 'bunkered';
  root.innerHTML = `
    <section data-screen="menu">
      <h1>BUNKERED</h1>
      <p>Monte seu bunker, escolha sua equipe e cuide de todo mundo!</p>
      <div class="bk-grid bk-slots"></div>
      <button class="bk-main" data-act="play">▶ JOGAR</button>
      <button class="bk-alt" data-act="engine">⚙ OTV Engine</button>
    </section>
    <section data-screen="mode">
      <h2>Como jogar?</h2>
      <div class="bk-grid">
        <button data-mode="local"><b>🏠 LOCAL</b><small>Jogar neste aparelho</small></button>
        <button data-mode="online"><b>🌐 ONLINE</b><small>Sala na rede local (só no servidor de desenvolvimento)</small></button>
      </div>
      <button class="bk-alt" data-go="menu">⬅ Voltar</button>
    </section>
    <section data-screen="crew">
      <h2>Escolha até 4 membros</h2>
      <p class="bk-total"></p>
      <div class="bk-grid bk-npcs"></div>
      <button class="bk-main" data-act="rooms">Montar o bunker ➜</button>
      <button class="bk-alt" data-go="mode">⬅ Voltar</button>
    </section>
    <section data-screen="rooms">
      <h2>Monte as salas</h2>
      <div class="bk-grid bk-rooms"></div>
      <button class="bk-main" data-act="start">▶ Entrar no bunker</button>
      <button class="bk-alt" data-go="crew">⬅ Voltar</button>
    </section>`;

  const panel = document.createElement('div');
  panel.id = 'bunkered-panel';
  panel.hidden = true;

  const back = document.createElement('button');
  back.id = 'bunkered-back';
  back.textContent = '🏠 BUNKERED';
  back.hidden = true;
  document.body.append(root, panel, back);

  let saves = loadSaves();
  let slot = 0;
  let mode: 'local' | 'online' = 'local';
  let crew = new Set<string>();
  let rooms = new Set<string>(['dormitorio']);

  const q = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const go = (screen: string) => {
    root.querySelectorAll<HTMLElement>('[data-screen]').forEach((s) => { s.hidden = s.dataset.screen !== screen; });
    root.scrollTop = 0;
  };

  function renderSlots(): void {
    q('.bk-slots').innerHTML = saves.map((s, i) =>
      `<button data-slot="${i}" class="${i === slot ? 'sel' : ''}"><b>Bunker ${i + 1}</b><small>${
        s ? `${s.crew.length} membros · ${s.rooms.length} salas` : 'Vazio'
      }</small></button>`).join('');
  }
  function renderCrew(): void {
    const total = NPCS.filter((n) => crew.has(n.id)).reduce((sum, n) => sum + n.salario, 0);
    q('.bk-total').textContent = `${crew.size}/4 · salários R$ ${total}/mês`;
    q('.bk-npcs').innerHTML = NPCS.map((n) =>
      `<button data-npc="${n.id}" class="${crew.has(n.id) ? 'sel' : ''}"><b>${n.emoji} ${n.nome}</b><small>${n.profissao} · R$ ${n.salario}/mês<br>${n.tarefa}</small></button>`).join('');
  }
  function renderRooms(): void {
    q('.bk-rooms').innerHTML = ROOMS.map((r) =>
      `<button data-room="${r.id}" class="${rooms.has(r.id) ? 'sel' : ''}" style="border-bottom:6px solid ${r.cor}"><b>${r.emoji} ${r.nome}</b><small>${r.custo} moedas<br>${r.tarefa}</small></button>`).join('');
  }
  function save(): void {
    saves[slot] = { mode, crew: [...crew], rooms: [...rooms] };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(saves)); } catch { /* sem armazenamento */ }
  }

  function show(): void {
    saves = loadSaves();
    renderSlots();
    go('menu');
    root.hidden = false;
    panel.hidden = true;
    back.hidden = true;
  }

  root.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (!button) return;
    const d = button.dataset;
    if (d.slot) { slot = Number(d.slot); renderSlots(); }
    else if (d.go) go(d.go);
    else if (d.mode) { mode = d.mode as 'local' | 'online'; renderCrew(); go('crew'); }
    else if (d.npc) {
      if (crew.has(d.npc)) crew.delete(d.npc);
      else if (crew.size < 4) crew.add(d.npc);
      renderCrew();
    } else if (d.room) {
      if (rooms.has(d.room)) rooms.delete(d.room); else rooms.add(d.room);
      renderRooms();
    } else if (d.act === 'play') {
      const s = saves[slot];
      crew = new Set(s?.crew ?? []);
      rooms = new Set(s?.rooms ?? ['dormitorio']);
      go('mode');
    } else if (d.act === 'rooms') {
      if (!crew.size) { alert('Escolha pelo menos 1 membro!'); return; }
      renderRooms();
      go('rooms');
    } else if (d.act === 'start') {
      if (!rooms.size) { alert('Monte pelo menos 1 sala!'); return; }
      save();
      root.hidden = true;
      callbacks.onStart({ slot, mode, crew: [...crew], rooms: [...rooms] });
    } else if (d.act === 'engine') {
      root.hidden = true;
      back.hidden = false;
      callbacks.onOpenEngine();
    }
  });

  panel.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (button?.dataset.member) callbacks.onSelectMember(Number(button.dataset.member));
  });

  /** Lista de membros (troca de controle) e tarefas durante a partida. */
  function renderPanel(activeId: string): void {
    const members = [...crew].map((id) => NPCS.find((n) => n.id === id)).filter((n) => n !== undefined);
    panel.innerHTML = members.map((n, i) =>
      `<button data-member="${i}" class="${n.id === activeId ? 'sel' : ''}">${n.emoji} ${n.nome}</button>`).join('') +
      `<ul>${members.map((n) => `<li>${n.emoji} ${n.tarefa}</li>`).join('')}${
        ROOMS.filter((r) => rooms.has(r.id)).map((r) => `<li>${r.emoji} ${r.tarefa}</li>`).join('')
      }</ul>`;
    panel.hidden = false;
  }

  show();
  return { show, renderPanel, back };
}
