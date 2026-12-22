import {
  EYE_COLOR_PRESETS,
  HAIR_CATALOG,
  HAIR_COLORS,
  HAT_CATALOG,
  JACKET_CATALOG,
  MIND_CATALOG,
  SKIN_CATALOG,
  createRandomAppearance,
  getHairOption,
  getHatOption,
  getJacketOption,
  getMindOption,
  getSkinOption,
  type CharacterAppearance,
  type HairId,
  type HatId,
  type JacketId,
  type MindId,
  type SkinId,
} from '../entities/characterCatalog';
import type { FaceExpression } from '../entities/createChibiCharacter';
import {
  BIOMES,
  BUNKER_PRESETS,
  BUNKER_SLOTS,
  INITIAL_BUDGET,
  NPCS,
  ROOMS,
  buildDefaultPlacements,
  defaultAppearanceForNpc,
  getNpcById,
  getRoomById,
  type BunkerBiome,
  type BunkerConfig,
  type BunkerResources,
  type BunkerRoomPlacement,
} from './bunkeredData';
import './bunkered.css';

export type { BunkerConfig };

type StudioTab = 'skin' | 'mind' | 'hat' | 'hair' | 'jacket' | 'face';

interface Callbacks {
  onStart: (config: BunkerConfig) => void;
  onOpenEngine: () => void;
  onSelectMember: (index: number) => void;
  onPreviewBiome?: (biome: BunkerBiome) => void;
  onBuildLiveRoom?: (slotIndex: number, roomId: string) => boolean;
  onUpdateAppearance?: (npcId: string, appearance: CharacterAppearance) => void;
  onInteract?: () => void;
  onModalToggle?: (open: boolean) => void;
}

const SAVE_KEY = 'bunkered';
const MAX_CREW = 6;
const EXPRESSIONS: Array<{ id: FaceExpression; nome: string; emoji: string }> = [
  { id: 'normal', nome: 'Normal', emoji: '😐' },
  { id: 'happy', nome: 'Feliz', emoji: '😄' },
  { id: 'wink', nome: 'Piscando', emoji: '😉' },
  { id: 'surprised', nome: 'Surpreso', emoji: '😮' },
  { id: 'angry', nome: 'Sério', emoji: '😠' },
];

type StoredSave = Partial<Omit<BunkerConfig, 'slot'>> | null;

function normalizeSave(raw: StoredSave, slotIndex: number): Omit<BunkerConfig, 'slot'> | null {
  if (!raw || !Array.isArray(raw.crew) || raw.crew.length === 0) return null;
  const crew = raw.crew.filter((id) => Boolean(getNpcById(id)));
  if (!crew.length) return null;

  const placements: BunkerRoomPlacement[] = Array.isArray(raw.placements) && raw.placements.length > 0
    ? raw.placements.filter((p) => p && typeof p.slotIndex === 'number' && Boolean(getRoomById(p.roomId)))
    : buildDefaultPlacements(Array.isArray(raw.rooms) && raw.rooms.length ? raw.rooms : ['dormitorio']);

  const rooms = placements.map((p) => p.roomId);
  const appearances: Record<string, CharacterAppearance> = {};
  for (const id of crew) {
    appearances[id] = {
      ...defaultAppearanceForNpc(id),
      ...(raw.appearances?.[id] ?? {}),
    };
  }

  return {
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : `Bunker ${slotIndex + 1}`,
    biome: raw.biome && BIOMES.some((b) => b.id === raw.biome) ? raw.biome : 'grass',
    mode: raw.mode === 'online' ? 'online' : 'local',
    crew,
    rooms,
    placements,
    appearances,
    resources: {
      moedas: typeof raw.resources?.moedas === 'number' ? raw.resources.moedas : 280,
      comida: typeof raw.resources?.comida === 'number' ? raw.resources.comida : 60,
      energia: typeof raw.resources?.energia === 'number' ? raw.resources.energia : 70,
      moral: typeof raw.resources?.moral === 'number' ? raw.resources.moral : 82,
      dia: typeof raw.resources?.dia === 'number' ? raw.resources.dia : 1,
    },
  };
}

function loadSaves(): Array<Omit<BunkerConfig, 'slot'> | null> {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '[]') as StoredSave[];
    return [0, 1, 2, 3].map((i) => normalizeSave(data[i] ?? null, i));
  } catch {
    return [null, null, null, null];
  }
}

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] ?? c));
}

export function createBunkeredUI(callbacks: Callbacks) {
  const root = document.createElement('div');
  root.id = 'bunkered';
  root.innerHTML = `
    <section data-screen="menu" class="bk-hero-shell">
      <div class="bk-brand-row">
        <div class="bk-logo-mark">🛡️ SIMULADOR DE REFÚGIO 3D</div>
        <h1>BUNKERED</h1>
        <p class="bk-subtitle">Projete seu bunker sala por sala, personalize cada sobrevivente e veja sua base ganhar vida em 3D.</p>
      </div>
      <div class="bk-section-label">
        <span>SEUS BUNKERS (4 ESPAÇOS)</span>
        <span id="bk-slot-hint">Selecione um espaço para continuar ou criar</span>
      </div>
      <div class="bk-slots"></div>
      <div class="bk-actions-row">
        <button class="bk-btn-primary" data-act="play" id="bk-btn-play">▶ CRIAR BUNKER</button>
        <button class="bk-btn-secondary" data-act="edit" id="bk-btn-edit" hidden>✏️ Editar / Recriar</button>
        <button class="bk-btn-ghost bk-btn-danger" data-act="clear-slot" id="bk-btn-clear" hidden>🗑️ Limpar Espaço</button>
      </div>
      <!-- Botão OTV Engine preservado porém oculto conforme solicitado (atalho secreto: Ctrl+Shift+E) -->
      <button class="bk-engine-hidden" data-act="engine" hidden aria-hidden="true" tabindex="-1">⚙ OTV Engine</button>
    </section>

    <section data-screen="config" class="bk-wizard-card" hidden>
      <div class="bk-stepper">
        <span class="bk-step active">1 · Refúgio</span>
        <span class="bk-step">2 · Equipe & Visual</span>
        <span class="bk-step">3 · Montar Planta</span>
      </div>
      <div class="bk-wizard-head">
        <div>
          <h2>Configure seu Bunker</h2>
          <p>Dê um nome ao seu refúgio, escolha o terreno e o modo de jogo.</p>
        </div>
      </div>
      <div class="bk-form-grid">
        <div class="bk-input-wrap">
          <label for="bk-name-input">Nome do Bunker</label>
          <input id="bk-name-input" class="bk-text-input" type="text" maxlength="26" placeholder="Ex.: Bunker Alfa" />
        </div>
        <div>
          <div class="bk-section-label"><span>BIOMA DO TERRENO</span></div>
          <div class="bk-choice-grid bk-biomes"></div>
        </div>
        <div>
          <div class="bk-section-label"><span>MODO DE PARTIDA</span></div>
          <div class="bk-choice-grid bk-modes"></div>
        </div>
      </div>
      <div class="bk-actions-row" style="margin-top:22px;">
        <button class="bk-btn-ghost" data-go="menu">⬅ Voltar</button>
        <button class="bk-btn-primary" data-act="to-crew">Escolher Equipe ➜</button>
      </div>
    </section>

    <section data-screen="crew" class="bk-wizard-card" hidden>
      <div class="bk-stepper">
        <span class="bk-step done">✓ Refúgio</span>
        <span class="bk-step active">2 · Equipe & Visual</span>
        <span class="bk-step">3 · Montar Planta</span>
      </div>
      <div class="bk-wizard-head">
        <div>
          <h2>Monte e Personalize sua Equipe</h2>
          <p>Escolha até ${MAX_CREW} sobreviventes e personalize Skin, Mente, Chapéu, Cabelo e Jaqueta.</p>
        </div>
        <div class="bk-stat-pill bk-total"></div>
      </div>
      <div class="bk-crew-layout">
        <div class="bk-npcs-grid bk-npcs"></div>
        <div class="bk-studio-box" id="bk-wizard-studio"></div>
      </div>
      <div class="bk-actions-row" style="margin-top:22px;">
        <button class="bk-btn-ghost" data-go="config">⬅ Voltar</button>
        <button class="bk-btn-primary" data-act="to-rooms">Montar o Bunker ➜</button>
      </div>
    </section>

    <section data-screen="rooms" class="bk-wizard-card" hidden>
      <div class="bk-stepper">
        <span class="bk-step done">✓ Refúgio</span>
        <span class="bk-step done">✓ Equipe & Visual</span>
        <span class="bk-step active">3 · Montar Planta</span>
      </div>
      <div class="bk-wizard-head">
        <div>
          <h2>Planta Real do Bunker</h2>
          <p>Selecione uma sala ao lado e clique nos espaços da planta para montar seu bunker 3D.</p>
        </div>
        <div class="bk-stat-pill bk-budget-pill"></div>
      </div>
      <div class="bk-presets-row" id="bk-presets"></div>
      <div class="bk-builder-layout">
        <div class="bk-blueprint" id="bk-wizard-blueprint"></div>
        <div>
          <div class="bk-section-label" style="margin-top:0;"><span>SALAS DISPONÍVEIS</span></div>
          <div class="bk-room-palette bk-rooms"></div>
        </div>
      </div>
      <div class="bk-actions-row" style="margin-top:22px;">
        <button class="bk-btn-ghost" data-go="crew">⬅ Voltar</button>
        <button class="bk-btn-primary" data-act="start">▶ MONTAR E ENTRAR NO BUNKER</button>
      </div>
    </section>
  `;

  const topbar = document.createElement('div');
  topbar.id = 'bunkered-topbar';
  topbar.hidden = true;

  const panel = document.createElement('div');
  panel.id = 'bunkered-panel';
  panel.hidden = true;

  const dock = document.createElement('div');
  dock.id = 'bunkered-dock';
  dock.hidden = true;
  dock.innerHTML = `
    <button class="bk-dock-btn" data-dock="build" type="button">🏗️ Construir Sala [B]</button>
    <button class="bk-dock-btn" data-dock="style" type="button">🎨 Visual & Mente [G]</button>
    <button class="bk-dock-btn interact" data-dock="interact" id="bk-dock-interact" type="button" hidden>⚡ Interagir [F]</button>
  `;

  const modal = document.createElement('div');
  modal.id = 'bunkered-modal';
  modal.hidden = true;

  const toasts = document.createElement('div');
  toasts.id = 'bunkered-toasts';

  const back = document.createElement('button');
  back.id = 'bunkered-back';
  back.textContent = '🏠 VOLTAR AO BUNKERED';
  back.hidden = true;

  document.body.append(root, topbar, panel, dock, modal, toasts, back);

  let saves = loadSaves();
  let slot = 0;
  let clearConfirmSlot: number | null = null;
  let bunkerName = 'Bunker Alfa';
  let biome: BunkerBiome = 'grass';
  let mode: 'local' | 'online' = 'local';
  let crew = new Set<string>(['policial', 'cozinheiro', 'botanico']);
  let appearances: Record<string, CharacterAppearance> = {};
  let placements: BunkerRoomPlacement[] = [...BUNKER_PRESETS[0].placements];
  let selectedRoomTool = 'dormitorio';
  let editingNpcId = 'policial';
  let studioTab: StudioTab = 'skin';

  // Estado ao vivo durante a partida
  let liveConfig: BunkerConfig | null = null;
  let activeModalKind: 'build' | 'style' | null = null;
  let liveSelectedRoomTool = 'dormitorio';
  let liveEditingNpcId = 'policial';
  let liveStudioTab: StudioTab = 'skin';

  const q = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T;

  function toast(message: string): void {
    const el = document.createElement('div');
    el.className = 'bk-toast';
    el.textContent = message;
    toasts.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function ensureAppearance(npcId: string): CharacterAppearance {
    if (!appearances[npcId]) {
      appearances[npcId] = defaultAppearanceForNpc(npcId);
    }
    return appearances[npcId];
  }

  function go(screen: 'menu' | 'config' | 'crew' | 'rooms'): void {
    root.querySelectorAll<HTMLElement>('[data-screen]').forEach((s) => {
      s.hidden = s.dataset.screen !== screen;
    });
    root.scrollTop = 0;
  }

  function getSpentBudget(): number {
    return placements.reduce((sum, p) => sum + (getRoomById(p.roomId)?.custo ?? 0), 0);
  }

  function getRemainingBudget(): number {
    return Math.max(0, INITIAL_BUDGET - getSpentBudget());
  }

  function renderSlots(): void {
    const saved = saves[slot];
    q('.bk-slots').innerHTML = saves.map((s, i) => {
      const bio = s ? BIOMES.find((b) => b.id === s.biome) : null;
      return `
        <button class="bk-slot-card ${i === slot ? 'sel' : ''}" data-slot="${i}" type="button">
          <div class="bk-slot-head">
            <span class="bk-slot-title">${s ? esc(s.name) : `Espaço ${i + 1}`}</span>
            <span class="bk-slot-badge ${s ? '' : 'empty'}">${s ? `Dia ${s.resources.dia}` : 'Vazio'}</span>
          </div>
          <div class="bk-slot-meta">${
            s
              ? `${bio?.emoji ?? '🌿'} ${bio?.nome ?? 'Vale Verde'} · 👥 ${s.crew.length} sobreviventes · 🏗️ ${s.placements.length} salas · 🪙 ${Math.round(s.resources.moedas)}`
              : 'Clique para criar um novo bunker 3D neste espaço.'
          }</div>
        </button>`;
    }).join('');

    const btnPlay = q<HTMLButtonElement>('#bk-btn-play');
    const btnEdit = q<HTMLButtonElement>('#bk-btn-edit');
    const btnClear = q<HTMLButtonElement>('#bk-btn-clear');
    if (saved) {
      btnPlay.textContent = `▶ ENTRAR EM "${saved.name.toUpperCase()}"`;
      btnEdit.hidden = false;
      btnClear.hidden = false;
      btnClear.textContent = clearConfirmSlot === slot ? '⚠️ Confirmar limpeza?' : '🗑️ Limpar Espaço';
    } else {
      btnPlay.textContent = '▶ CRIAR NOVO BUNKER';
      btnEdit.hidden = true;
      btnClear.hidden = true;
    }
  }

  function renderConfigStep(): void {
    const input = q<HTMLInputElement>('#bk-name-input');
    input.value = bunkerName;

    q('.bk-biomes').innerHTML = BIOMES.map((b) => `
      <button class="bk-choice-card ${b.id === biome ? 'sel' : ''}" data-biome="${b.id}" type="button" style="border-left:5px solid ${b.cor}">
        <strong>${b.emoji} ${b.nome}</strong>
        <small>${b.desc}</small>
      </button>
    `).join('');

    q('.bk-modes').innerHTML = `
      <button class="bk-choice-card ${mode === 'local' ? 'sel' : ''}" data-mode="local" type="button">
        <strong>🏠 Solo / Local</strong>
        <small>Jogue diretamente neste aparelho com salvamento automático.</small>
      </button>
      <button class="bk-choice-card ${mode === 'online' ? 'sel' : ''}" data-mode="online" type="button">
        <strong>🌐 Rede Local (LAN)</strong>
        <small>Compartilhe o bunker com outros jogadores no servidor de desenvolvimento.</small>
      </button>
    `;
  }

  function renderStudioHTML(
    npcId: string,
    app: CharacterAppearance,
    activeTab: StudioTab,
    prefix: 'wiz' | 'live',
  ): string {
    const npc = getNpcById(npcId);
    const skin = getSkinOption(app.skinId);
    const mind = getMindOption(app.mindId);
    const hat = getHatOption(app.hatId);
    const hair = getHairOption(app.hairId);
    const jacket = getJacketOption(app.jacketId);

    let bodyHtml = '';
    if (activeTab === 'skin') {
      bodyHtml = `<div class="bk-opt-grid">${SKIN_CATALOG.map((s) => `
        <button class="bk-opt-btn ${app.skinId === s.id ? 'sel' : ''}" data-${prefix}-skin="${s.id}" type="button">
          <span class="bk-swatch" style="background:${s.swatch}"></span>
          <span>${s.nome}</span>
        </button>`).join('')}</div>`;
    } else if (activeTab === 'mind') {
      bodyHtml = `<div class="bk-opt-grid">${MIND_CATALOG.map((m) => `
        <button class="bk-opt-btn ${app.mindId === m.id ? 'sel' : ''}" data-${prefix}-mind="${m.id}" type="button">
          <span>${m.emoji}</span>
          <span>${m.nome}<small>${m.bonus}</small></span>
        </button>`).join('')}</div>
        <div style="font-size:12px;color:#9aa9bc;background:rgba(10,14,20,0.6);padding:8px 10px;border-radius:8px;">
          <strong style="color:#f5a623;">${mind.emoji} ${mind.nome}:</strong> ${mind.descricao}
        </div>`;
    } else if (activeTab === 'hat') {
      bodyHtml = `<div class="bk-opt-grid">${HAT_CATALOG.map((h) => `
        <button class="bk-opt-btn ${app.hatId === h.id ? 'sel' : ''}" data-${prefix}-hat="${h.id}" type="button">
          <span>${h.emoji}</span>
          <span>${h.nome}</span>
        </button>`).join('')}</div>`;
    } else if (activeTab === 'hair') {
      bodyHtml = `
        <div class="bk-color-row">
          <span style="font-size:11px;color:#9aa9bc;font-weight:700;">Cor:</span>
          ${HAIR_COLORS.map((c) => `
            <button class="bk-color-dot ${app.hairColor.toLowerCase() === c.hex.toLowerCase() ? 'sel' : ''}"
              data-${prefix}-haircolor="${c.hex}" title="${c.nome}" style="background:${c.hex}" type="button"></button>
          `).join('')}
        </div>
        <div class="bk-opt-grid">${HAIR_CATALOG.map((h) => `
          <button class="bk-opt-btn ${app.hairId === h.id ? 'sel' : ''}" data-${prefix}-hair="${h.id}" type="button">
            <span>${h.emoji}</span>
            <span>${h.nome}</span>
          </button>`).join('')}</div>`;
    } else if (activeTab === 'jacket') {
      bodyHtml = `<div class="bk-opt-grid">${JACKET_CATALOG.map((j) => `
        <button class="bk-opt-btn ${app.jacketId === j.id ? 'sel' : ''}" data-${prefix}-jacket="${j.id}" type="button">
          <span class="bk-swatch" style="background:${j.primaryColor}"></span>
          <span>${j.emoji} ${j.nome}</span>
        </button>`).join('')}</div>`;
    } else {
      bodyHtml = `
        <div class="bk-opt-grid">${EXPRESSIONS.map((e) => `
          <button class="bk-opt-btn ${app.expression === e.id ? 'sel' : ''}" data-${prefix}-expr="${e.id}" type="button">
            <span>${e.emoji}</span>
            <span>${e.nome}</span>
          </button>`).join('')}</div>
        <div class="bk-color-row" style="margin-top:4px;">
          <span style="font-size:11px;color:#9aa9bc;font-weight:700;">Olhos:</span>
          ${EYE_COLOR_PRESETS.map((e) => `
            <button class="bk-color-dot ${app.eyeColor.toLowerCase() === e.hex.toLowerCase() ? 'sel' : ''}"
              data-${prefix}-eyecolor="${e.hex}" title="${e.nome}" style="background:${e.hex}" type="button"></button>
          `).join('')}
        </div>`;
    }

    const tabs: Array<[StudioTab, string]> = [
      ['skin', `Skins (${SKIN_CATALOG.length})`],
      ['mind', `Mentes (${MIND_CATALOG.length})`],
      ['hat', `Chapéus (${HAT_CATALOG.length - 1})`],
      ['hair', `Cabelos (${HAIR_CATALOG.length - 1})`],
      ['jacket', `Jaquetas (${JACKET_CATALOG.length - 1})`],
      ['face', 'Rosto'],
    ];

    return `
      <div class="bk-studio-head">
        <div>
          <strong>${npc?.emoji ?? '🧑'} ${esc(npc?.nome ?? 'Sobrevivente')}</strong>
          <div style="font-size:11px;color:#9aa9bc;">${skin.nome} · ${mind.emoji} ${mind.nome} · ${hat.nome} · ${hair.nome} · ${jacket.nome}</div>
        </div>
        <button class="bk-btn-ghost" style="padding:6px 10px;font-size:11px;" data-${prefix}-random="1" type="button">🎲 Aleatório</button>
      </div>
      <div class="bk-studio-tabs">
        ${tabs.map(([id, lbl]) => `
          <button class="bk-tab-btn ${activeTab === id ? 'active' : ''}" data-${prefix}-tab="${id}" type="button">${lbl}</button>
        `).join('')}
      </div>
      ${bodyHtml}
    `;
  }

  function renderCrewStep(): void {
    const selectedNpcs = NPCS.filter((n) => crew.has(n.id));
    const totalSalary = selectedNpcs.reduce((sum, n) => sum + n.salario, 0);
    q('.bk-total').textContent = `👥 ${crew.size}/${MAX_CREW} · Folha R$ ${totalSalary.toLocaleString('pt-BR')}/mês`;

    if (!crew.has(editingNpcId) && crew.size > 0) {
      editingNpcId = [...crew][0];
    }

    q('.bk-npcs').innerHTML = NPCS.map((n) => {
      const isSel = crew.has(n.id);
      const app = ensureAppearance(n.id);
      const mind = getMindOption(app.mindId);
      const hat = getHatOption(app.hatId);
      const jacket = getJacketOption(app.jacketId);
      return `
        <div class="bk-npc-card ${isSel ? 'sel' : ''} ${editingNpcId === n.id ? 'editing' : ''}" data-npc="${n.id}" role="button" tabindex="0">
          <div class="bk-npc-top">
            <span class="bk-npc-name">${n.emoji} ${esc(n.nome)}</span>
            <span class="bk-npc-role">${isSel ? '✓ Na equipe' : '+ Adicionar'}</span>
          </div>
          <div class="bk-npc-meta">${n.profissao} · R$ ${n.salario.toLocaleString('pt-BR')}<br>${n.tarefa}</div>
          <div class="bk-npc-tags">
            <span class="bk-mini-tag">${mind.emoji} ${mind.nome}</span>
            <span class="bk-mini-tag">${hat.emoji} ${hat.nome}</span>
            <span class="bk-mini-tag">${jacket.emoji}</span>
          </div>
          <button class="bk-customize-btn" data-edit-npc="${n.id}" type="button">🎨 Personalizar Visual & Mente</button>
        </div>`;
    }).join('');

    q('#bk-wizard-studio').innerHTML = renderStudioHTML(editingNpcId, ensureAppearance(editingNpcId), studioTab, 'wiz');
  }

  function renderBlueprintHTML(
    currentPlacements: BunkerRoomPlacement[],
    prefix: 'wiz' | 'live',
    lockFilled = false,
  ): string {
    const map = new Map<number, string>();
    currentPlacements.forEach((p) => map.set(p.slotIndex, p.roomId));

    const slotBtn = (idx: number): string => {
      const spec = BUNKER_SLOTS[idx];
      const roomId = map.get(idx);
      const room = roomId ? getRoomById(roomId) : undefined;
      if (room) {
        return `
          <button class="bk-bp-slot filled" data-${prefix}-slot="${idx}" type="button"
            style="border-color:${room.cor};box-shadow:inset 0 -4px 0 ${room.cor}" ${lockFilled ? 'disabled' : ''}>
            <strong>${room.emoji} ${room.nome}</strong>
            <small>${lockFilled ? 'Construída' : 'Clique para trocar/remover'}</small>
          </button>`;
      }
      return `
        <button class="bk-bp-slot" data-${prefix}-slot="${idx}" type="button">
          <strong>+ ${spec.label}</strong>
          <small>Clique para montar sala</small>
        </button>`;
    };

    return `
      <div class="bk-bp-north">
        ${slotBtn(6)}
        ${slotBtn(7)}
      </div>
      <div class="bk-bp-mid">
        <div class="bk-bp-wing">
          ${slotBtn(2)}
          ${slotBtn(1)}
          ${slotBtn(0)}
        </div>
        <div class="bk-bp-atrium">
          <span>⬆️ ALA NORTE</span>
          <span>💠<br>ÁTRIO<br>CENTRAL</span>
          <span>🚪 COMPORTA</span>
        </div>
        <div class="bk-bp-wing">
          ${slotBtn(5)}
          ${slotBtn(4)}
          ${slotBtn(3)}
        </div>
      </div>
    `;
  }

  function renderRoomsStep(): void {
    const rem = getRemainingBudget();
    q('.bk-budget-pill').textContent = `🏗️ ${placements.length}/${BUNKER_SLOTS.length} salas · 🪙 ${rem} moedas livres`;

    q('#bk-presets').innerHTML = `
      <span style="font-size:12px;color:#9aa9bc;font-weight:700;align-self:center;margin-right:4px;">Modelos rápidos:</span>
      ${BUNKER_PRESETS.map((p) => `
        <button class="bk-btn-ghost" style="padding:6px 12px;font-size:12px;" data-preset="${p.id}" type="button">${p.emoji} ${p.nome}</button>
      `).join('')}
      <button class="bk-btn-ghost" style="padding:6px 12px;font-size:12px;" data-preset="clear" type="button">🧹 Limpar Planta</button>
    `;

    q('#bk-wizard-blueprint').innerHTML = renderBlueprintHTML(placements, 'wiz', false);

    q('.bk-rooms').innerHTML = ROOMS.map((r) => {
      const prodParts: string[] = [];
      if (r.producao.moedas) prodParts.push(`+${r.producao.moedas} 🪙`);
      if (r.producao.comida) prodParts.push(`+${r.producao.comida} 🍲`);
      if (r.producao.energia) prodParts.push(`+${r.producao.energia} ⚡`);
      if (r.producao.moral) prodParts.push(`+${r.producao.moral} 😊`);
      return `
        <button class="bk-room-btn ${selectedRoomTool === r.id ? 'sel' : ''}" data-room-tool="${r.id}" type="button" style="border-left:5px solid ${r.cor}">
          <strong>${r.emoji} ${r.nome} · 🪙 ${r.custo}</strong>
          <small>${prodParts.join(' · ')}<br>${r.descricao}</small>
        </button>`;
    }).join('');
  }

  function persistSaves(): void {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
    } catch {
      /* sem armazenamento */
    }
  }

  function persistLiveState(config: BunkerConfig): void {
    liveConfig = config;
    saves[config.slot] = {
      name: config.name,
      biome: config.biome,
      mode: config.mode,
      crew: [...config.crew],
      rooms: config.placements.map((p) => p.roomId),
      placements: config.placements.map((p) => ({ ...p })),
      appearances: Object.fromEntries(Object.entries(config.appearances).map(([k, v]) => [k, { ...v }])),
      resources: { ...config.resources },
    };
    persistSaves();
  }

  function openWizardFromSlot(isNew: boolean): void {
    const existing = saves[slot];
    if (existing && !isNew) {
      bunkerName = existing.name;
      biome = existing.biome;
      mode = existing.mode;
      crew = new Set(existing.crew);
      placements = existing.placements.map((p) => ({ ...p }));
      appearances = Object.fromEntries(Object.entries(existing.appearances).map(([k, v]) => [k, { ...v }]));
    } else {
      const defaults = ['Bunker Alfa', 'Refúgio Aurora', 'Fortaleza Sol', 'Estação Ômega'];
      bunkerName = existing?.name ?? defaults[slot] ?? `Bunker ${slot + 1}`;
      biome = existing?.biome ?? 'grass';
      mode = existing?.mode ?? 'local';
      crew = new Set(existing?.crew ?? ['policial', 'cozinheiro', 'botanico', 'engenheira']);
      placements = existing?.placements?.length
        ? existing.placements.map((p) => ({ ...p }))
        : BUNKER_PRESETS[0].placements.map((p) => ({ ...p }));
      appearances = {};
      for (const id of crew) ensureAppearance(id);
    }
    editingNpcId = [...crew][0] ?? NPCS[0].id;
    renderConfigStep();
    callbacks.onPreviewBiome?.(biome);
    go('config');
  }

  function launchConfig(cfg: BunkerConfig): void {
    persistLiveState(cfg);
    root.hidden = true;
    topbar.hidden = false;
    dock.hidden = false;
    closeModal();
    callbacks.onStart(cfg);
  }

  // --- Modais In-Game (Construir ao vivo & Visual/Mente ao vivo) ---
  function closeModal(): void {
    if (!activeModalKind) return;
    activeModalKind = null;
    modal.hidden = true;
    modal.innerHTML = '';
    callbacks.onModalToggle?.(false);
  }

  function renderLiveBuildModal(): void {
    if (!liveConfig) return;
    const coins = Math.floor(liveConfig.resources.moedas);
    modal.innerHTML = `
      <div class="bk-modal-card">
        <div class="bk-modal-head">
          <h3>🏗️ Expandir ${esc(liveConfig.name)} · 🪙 ${coins} moedas</h3>
          <button class="bk-btn-ghost" data-modal-close="1" type="button">✕ Fechar</button>
        </div>
        <div class="bk-builder-layout">
          <div class="bk-blueprint">
            ${renderBlueprintHTML(liveConfig.placements, 'live', true)}
          </div>
          <div>
            <div class="bk-section-label" style="margin-top:0;"><span>ESCOLHA A SALA E CLIQUE NUM ESPAÇO LIVRE</span></div>
            <div class="bk-room-palette">
              ${ROOMS.map((r) => `
                <button class="bk-room-btn ${liveSelectedRoomTool === r.id ? 'sel' : ''}" data-live-room="${r.id}" type="button" style="border-left:5px solid ${r.cor}">
                  <strong>${r.emoji} ${r.nome} · 🪙 ${r.custo}</strong>
                  <small>${r.descricao}</small>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLiveStyleModal(): void {
    if (!liveConfig) return;
    if (!liveConfig.crew.includes(liveEditingNpcId)) {
      liveEditingNpcId = liveConfig.crew[0];
    }
    const app = liveConfig.appearances[liveEditingNpcId] ?? defaultAppearanceForNpc(liveEditingNpcId);
    liveConfig.appearances[liveEditingNpcId] = app;

    modal.innerHTML = `
      <div class="bk-modal-card">
        <div class="bk-modal-head">
          <h3>🎨 Guarda-Roupa & Mentes (Ao Vivo em 3D)</h3>
          <button class="bk-btn-ghost" data-modal-close="1" type="button">✕ Fechar</button>
        </div>
        <div class="bk-studio-tabs" style="margin-bottom:12px;">
          ${liveConfig.crew.map((id) => {
            const npc = getNpcById(id);
            return `<button class="bk-tab-btn ${id === liveEditingNpcId ? 'active' : ''}" data-live-member="${id}" type="button">${npc?.emoji ?? '🧑'} ${esc(npc?.nome ?? id)}</button>`;
          }).join('')}
        </div>
        <div class="bk-studio-box">
          ${renderStudioHTML(liveEditingNpcId, app, liveStudioTab, 'live')}
        </div>
      </div>
    `;
  }

  function openBuildModal(): void {
    if (!liveConfig) return;
    activeModalKind = 'build';
    modal.hidden = false;
    renderLiveBuildModal();
    callbacks.onModalToggle?.(true);
  }

  function openStyleModal(npcId?: string): void {
    if (!liveConfig) return;
    if (npcId && liveConfig.crew.includes(npcId)) liveEditingNpcId = npcId;
    activeModalKind = 'style';
    modal.hidden = false;
    renderLiveStyleModal();
    callbacks.onModalToggle?.(true);
  }

  function show(): void {
    saves = loadSaves();
    clearConfirmSlot = null;
    liveConfig = null;
    closeModal();
    renderSlots();
    go('menu');
    root.hidden = false;
    topbar.hidden = true;
    panel.hidden = true;
    dock.hidden = true;
    back.hidden = true;
  }

  function updateTopbar(name: string, resources: BunkerResources): void {
    topbar.innerHTML = `
      <span class="bk-res-chip day">🛡️ ${esc(name)} · Dia ${resources.dia}</span>
      <span class="bk-res-chip">🪙 ${Math.floor(resources.moedas)}</span>
      <span class="bk-res-chip">🍲 ${Math.floor(resources.comida)}</span>
      <span class="bk-res-chip">⚡ ${Math.floor(resources.energia)}</span>
      <span class="bk-res-chip">😊 ${Math.round(resources.moral)}%</span>
    `;
  }

  function renderPanel(activeId: string, activities: Record<string, string> = {}): void {
    if (!liveConfig) return;
    const members = liveConfig.crew.map((id) => getNpcById(id)).filter((n) => n !== undefined);
    panel.innerHTML = `
      <div class="bk-panel-title">
        <span>👥 EQUIPE (${members.length})</span>
        <span>[TAB] Trocar</span>
      </div>
      ${members.map((n, i) => {
        const app = liveConfig?.appearances[n.id] ?? n.appearance;
        const mind = getMindOption(app.mindId);
        const status = activities[n.id] ?? n.tarefa;
        return `
          <div class="bk-member-row">
            <button class="bk-member-btn ${n.id === activeId ? 'sel' : ''}" data-member="${i}" type="button">
              <strong>${n.emoji} ${esc(n.nome)} · ${mind.emoji}</strong>
              <small>${esc(status)}</small>
            </button>
            <button class="bk-member-style-btn" data-style-member="${n.id}" title="Personalizar visual e mente" type="button">🎨</button>
          </div>`;
      }).join('')}
      <div class="bk-panel-hint">
        WASD mover · Mouse/Arrastar câmera · [B] Construir · [G] Visual · [F] Interagir
      </div>
    `;
    panel.hidden = false;
  }

  function setInteractPrompt(label: string | null): void {
    const btn = dock.querySelector<HTMLButtonElement>('#bk-dock-interact');
    if (!btn) return;
    if (label) {
      btn.textContent = `⚡ ${label} [F]`;
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }

  // --- Eventos do Wizard & Menu ---
  root.addEventListener('input', (event) => {
    const target = event.target as HTMLElement;
    if (target.id === 'bk-name-input') {
      bunkerName = (target as HTMLInputElement).value;
    }
  });

  root.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    // Botão de personalizar dentro do card do NPC
    const editNpcBtn = target.closest<HTMLElement>('[data-edit-npc]');
    if (editNpcBtn) {
      event.stopPropagation();
      const id = editNpcBtn.dataset.editNpc!;
      if (!crew.has(id) && crew.size < MAX_CREW) crew.add(id);
      editingNpcId = id;
      renderCrewStep();
      return;
    }

    const button = target.closest<HTMLElement>('button, [data-npc]');
    if (!button) return;
    const d = button.dataset;

    if (d.slot !== undefined) {
      slot = Number(d.slot);
      clearConfirmSlot = null;
      renderSlots();
      const s = saves[slot];
      if (s) callbacks.onPreviewBiome?.(s.biome);
      return;
    }
    if (d.go) {
      go(d.go as 'menu' | 'config' | 'crew' | 'rooms');
      if (d.go === 'menu') renderSlots();
      if (d.go === 'config') renderConfigStep();
      if (d.go === 'crew') renderCrewStep();
      return;
    }
    if (d.biome) {
      biome = d.biome as BunkerBiome;
      renderConfigStep();
      callbacks.onPreviewBiome?.(biome);
      return;
    }
    if (d.mode) {
      mode = d.mode as 'local' | 'online';
      renderConfigStep();
      return;
    }
    if (d.npc) {
      if (crew.has(d.npc)) {
        crew.delete(d.npc);
      } else if (crew.size < MAX_CREW) {
        crew.add(d.npc);
        editingNpcId = d.npc;
      } else {
        toast(`Máximo de ${MAX_CREW} sobreviventes por bunker.`);
      }
      renderCrewStep();
      return;
    }

    // Estúdio no Wizard
    const app = ensureAppearance(editingNpcId);
    if (d.wizTab) { studioTab = d.wizTab as StudioTab; renderCrewStep(); return; }
    if (d.wizSkin) { app.skinId = d.wizSkin as SkinId; renderCrewStep(); return; }
    if (d.wizMind) {
      app.mindId = d.wizMind as MindId;
      app.expression = getMindOption(app.mindId).defaultExpression;
      renderCrewStep();
      return;
    }
    if (d.wizHat) { app.hatId = d.wizHat as HatId; renderCrewStep(); return; }
    if (d.wizHair) { app.hairId = d.wizHair as HairId; renderCrewStep(); return; }
    if (d.wizHaircolor) { app.hairColor = d.wizHaircolor; renderCrewStep(); return; }
    if (d.wizJacket) { app.jacketId = d.wizJacket as JacketId; renderCrewStep(); return; }
    if (d.wizExpr) { app.expression = d.wizExpr as FaceExpression; renderCrewStep(); return; }
    if (d.wizEyecolor) { app.eyeColor = d.wizEyecolor; renderCrewStep(); return; }
    if (d.wizRandom) {
      appearances[editingNpcId] = createRandomAppearance();
      renderCrewStep();
      return;
    }

    // Planta de Salas no Wizard
    if (d.roomTool) {
      selectedRoomTool = d.roomTool;
      renderRoomsStep();
      return;
    }
    if (d.preset) {
      if (d.preset === 'clear') {
        placements = [];
      } else {
        const preset = BUNKER_PRESETS.find((p) => p.id === d.preset);
        if (preset) placements = preset.placements.map((p) => ({ ...p }));
      }
      renderRoomsStep();
      return;
    }
    if (d.wizSlot !== undefined) {
      const idx = Number(d.wizSlot);
      const existingIdx = placements.findIndex((p) => p.slotIndex === idx);
      const toolRoom = getRoomById(selectedRoomTool);
      if (!toolRoom) return;

      if (existingIdx >= 0 && placements[existingIdx].roomId === selectedRoomTool) {
        placements.splice(existingIdx, 1);
      } else {
        const refund = existingIdx >= 0 ? (getRoomById(placements[existingIdx].roomId)?.custo ?? 0) : 0;
        if (getRemainingBudget() + refund < toolRoom.custo) {
          toast(`Moedas insuficientes! Precisa de ${toolRoom.custo} moedas.`);
          return;
        }
        if (existingIdx >= 0) placements[existingIdx] = { slotIndex: idx, roomId: selectedRoomTool };
        else placements.push({ slotIndex: idx, roomId: selectedRoomTool });
      }
      renderRoomsStep();
      return;
    }

    // Ações principais
    if (d.act === 'play') {
      const saved = saves[slot];
      if (saved) {
        launchConfig({ slot, ...saved });
      } else {
        openWizardFromSlot(true);
      }
    } else if (d.act === 'edit') {
      openWizardFromSlot(false);
    } else if (d.act === 'clear-slot') {
      if (clearConfirmSlot === slot) {
        saves[slot] = null;
        clearConfirmSlot = null;
        persistSaves();
        renderSlots();
        toast(`Espaço ${slot + 1} limpo.`);
      } else {
        clearConfirmSlot = slot;
        renderSlots();
      }
    } else if (d.act === 'to-crew') {
      bunkerName = bunkerName.trim() || `Bunker ${slot + 1}`;
      renderCrewStep();
      go('crew');
    } else if (d.act === 'to-rooms') {
      if (!crew.size) {
        toast('Escolha pelo menos 1 sobrevivente para a equipe!');
        return;
      }
      renderRoomsStep();
      go('rooms');
    } else if (d.act === 'start') {
      if (!placements.length) {
        toast('Monte pelo menos 1 sala na planta do bunker!');
        return;
      }
      const crewArr = [...crew];
      const appRecord: Record<string, CharacterAppearance> = {};
      for (const id of crewArr) appRecord[id] = { ...ensureAppearance(id) };
      const existingResources = saves[slot]?.resources;
      const cfg: BunkerConfig = {
        slot,
        name: bunkerName.trim() || `Bunker ${slot + 1}`,
        biome,
        mode,
        crew: crewArr,
        rooms: placements.map((p) => p.roomId),
        placements: placements.map((p) => ({ ...p })),
        appearances: appRecord,
        resources: existingResources ?? {
          moedas: Math.max(200, getRemainingBudget() + 180),
          comida: 65,
          energia: 75,
          moral: 85,
          dia: 1,
        },
      };
      launchConfig(cfg);
    } else if (d.act === 'engine') {
      root.hidden = true;
      topbar.hidden = true;
      panel.hidden = true;
      dock.hidden = true;
      back.hidden = false;
      callbacks.onOpenEngine();
    }
  });

  // Atalho discreto para abrir a OTV Engine a partir do menu principal (botão permanece oculto)
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyE' && !root.hidden) {
      e.preventDefault();
      root.hidden = true;
      topbar.hidden = true;
      panel.hidden = true;
      dock.hidden = true;
      back.hidden = false;
      callbacks.onOpenEngine();
    }
  });

  // Painel da Equipe In-Game
  panel.addEventListener('click', (event) => {
    const styleBtn = (event.target as HTMLElement).closest<HTMLElement>('[data-style-member]');
    if (styleBtn?.dataset.styleMember) {
      openStyleModal(styleBtn.dataset.styleMember);
      return;
    }
    const button = (event.target as HTMLElement).closest<HTMLElement>('[data-member]');
    if (button?.dataset.member) callbacks.onSelectMember(Number(button.dataset.member));
  });

  // Dock In-Game
  dock.addEventListener('click', (event) => {
    const btn = (event.target as HTMLElement).closest<HTMLElement>('[data-dock]');
    if (!btn) return;
    if (btn.dataset.dock === 'build') openBuildModal();
    else if (btn.dataset.dock === 'style') openStyleModal();
    else if (btn.dataset.dock === 'interact') callbacks.onInteract?.();
  });

  // Modal In-Game (Construir & Personalizar ao vivo)
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
      return;
    }
    const btn = (event.target as HTMLElement).closest<HTMLElement>('button');
    if (!btn || !liveConfig) return;
    const d = btn.dataset;
    if (d.modalClose) { closeModal(); return; }

    if (d.liveRoom) {
      liveSelectedRoomTool = d.liveRoom;
      renderLiveBuildModal();
      return;
    }
    if (d.liveSlot !== undefined) {
      const idx = Number(d.liveSlot);
      if (callbacks.onBuildLiveRoom?.(idx, liveSelectedRoomTool)) {
        renderLiveBuildModal();
      }
      return;
    }

    if (d.liveMember) {
      liveEditingNpcId = d.liveMember;
      renderLiveStyleModal();
      return;
    }
    if (d.liveTab) {
      liveStudioTab = d.liveTab as StudioTab;
      renderLiveStyleModal();
      return;
    }

    const app = liveConfig.appearances[liveEditingNpcId] ?? defaultAppearanceForNpc(liveEditingNpcId);
    liveConfig.appearances[liveEditingNpcId] = app;
    let changed = false;
    if (d.liveSkin) { app.skinId = d.liveSkin as SkinId; changed = true; }
    else if (d.liveMind) {
      app.mindId = d.liveMind as MindId;
      app.expression = getMindOption(app.mindId).defaultExpression;
      changed = true;
    } else if (d.liveHat) { app.hatId = d.liveHat as HatId; changed = true; }
    else if (d.liveHair) { app.hairId = d.liveHair as HairId; changed = true; }
    else if (d.liveHaircolor) { app.hairColor = d.liveHaircolor; changed = true; }
    else if (d.liveJacket) { app.jacketId = d.liveJacket as JacketId; changed = true; }
    else if (d.liveExpr) { app.expression = d.liveExpr as FaceExpression; changed = true; }
    else if (d.liveEyecolor) { app.eyeColor = d.liveEyecolor; changed = true; }
    else if (d.liveRandom) {
      liveConfig.appearances[liveEditingNpcId] = createRandomAppearance();
      changed = true;
    }

    if (changed) {
      const updated = { ...liveConfig.appearances[liveEditingNpcId] };
      callbacks.onUpdateAppearance?.(liveEditingNpcId, updated);
      persistLiveState(liveConfig);
      renderLiveStyleModal();
    }
  });

  show();

  return {
    show,
    renderPanel,
    updateTopbar,
    setInteractPrompt,
    openBuildModal,
    openStyleModal,
    closeModal,
    isModalOpen: () => activeModalKind !== null,
    persistLiveState,
    toast,
    back,
  };
}
