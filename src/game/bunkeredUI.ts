import './bunkered.css';
import {
  BIOMES,
  BUNKER_PRESETS,
  INITIAL_BUDGET,
  NPCS,
  ROOMS,
  buildDefaultCells,
  defaultAppearanceForNpc,
  getNpcById,
  getRoomById,
  type BunkerBiome,
  type BunkerConfig,
  type BunkerResources,
} from './bunkeredData';
import {
  canPlaceCell,
  canRemoveCell,
  cellKey,
  ensureEntryConnection,
  type BunkerCell,
  type CellKind,
} from './bunkerGrid';
import {
  EYE_COLOR_PRESETS,
  HAIR_CATALOG,
  HAIR_COLORS,
  HAT_CATALOG,
  JACKET_CATALOG,
  MIND_CATALOG,
  SKIN_CATALOG,
  createRandomAppearance,
  type CharacterAppearance,
} from '../entities/characterCatalog';
import { getBiomePreviewDataUrl, getBunkerSlotImageDataUrl } from './bunkerTextures';
import { getNpcPortraitDataUrl, getRoomThumbDataUrl, getStatIconSvg } from './portraits';
import type { FaceExpression } from '../entities/createChibiCharacter';

const SAVE_KEY = 'bunkered_saves_v3';

export interface BunkeredCallbacks {
  onStartBunker: (config: BunkerConfig) => void;
  onSelectCharacter: (npcId: string) => void;
  onUpdateBunkerCells: (cells: BunkerCell[]) => void;
  onUpdateAppearance: (npcId: string, appearance: CharacterAppearance) => void;
  onPreviewAppearance?: (npcId: string, appearance: CharacterAppearance) => void;
  onPreviewBiome?: (biome: BunkerBiome) => void;
  onBuilderViewChange?: (state: {
    active: boolean;
    mode: 'wizard' | 'live' | 'off';
    level: number;
    tool: CellKind | 'erase';
    cells: BunkerCell[];
    biome: BunkerBiome;
  }) => void;
  onTriggerRoomAction?: () => void;
  onElevatorMove?: (dir: 1 | -1) => void;
  onConfirmExitToWasteland?: () => void;
  onCancelExitPrompt?: () => void;
  onReturnToBunker?: () => void;
  onReturnToMenu: () => void;
}

export interface BunkeredUIHandle {
  showMenu: () => void;
  hideMenu: () => void;
  setActiveCrew: (npcId: string) => void;
  setCrewList: (npcIds: string[]) => void;
  setWorldZone: (zone: 'bunker' | 'wasteland') => void;
  updateResources: (res: BunkerResources) => void;
  setRoomPrompt: (label: string | null) => void;
  setElevatorPrompt: (visible: boolean, floorLabel?: string) => void;
  showExitPrompt: () => void;
  hideExitPrompt: () => void;
  isExitPromptOpen: () => boolean;
  isBuilderOpen: () => boolean;
  toggleLiveBuilder: (force?: boolean) => void;
  openStyleModal: (npcId?: string) => void;
  handleBuilderCellClick: (gx: number, level: number, gz: number) => void;
  showToast: (title: string) => void;
  getCurrentConfig: () => BunkerConfig | null;
  getDraftCells: () => BunkerCell[];
  saveCurrentConfig: () => void;
  quickStartDefault: () => BunkerConfig;
}

type StudioTab = 'skin' | 'hair' | 'hat' | 'jacket' | 'face' | 'mind';

const EXPRESSIONS: Array<{ id: FaceExpression; nome: string }> = [
  { id: 'normal', nome: 'Normal' },
  { id: 'happy', nome: 'Feliz' },
  { id: 'wink', nome: 'Piscada' },
  { id: 'surprised', nome: 'Surpreso' },
  { id: 'angry', nome: 'Firme' },
];

function cloneAppearance(a: CharacterAppearance): CharacterAppearance {
  return { ...a };
}

function defaultResources(): BunkerResources {
  return { moedas: 350, comida: 100, energia: 100, moral: 85, dia: 1 };
}

function normalizeBiome(raw: unknown): BunkerBiome {
  if (raw === 'desert' || raw === 'beach' || raw === 'ship' || raw === 'grass' || raw === 'snow') {
    return raw;
  }
  if (raw === 'sand') return 'desert';
  if (raw === 'stone') return 'ship';
  return 'desert';
}

function normalizeConfig(raw: Partial<BunkerConfig>, slot: number): BunkerConfig {
  const crew = Array.isArray(raw.crew) && raw.crew.length > 0 ? raw.crew : ['policial', 'engenheira', 'medico'];
  const appearances: Record<string, CharacterAppearance> = {};
  for (const id of crew) {
    appearances[id] = raw.appearances?.[id]
      ? cloneAppearance(raw.appearances[id])
      : defaultAppearanceForNpc(id);
  }
  const cells = Array.isArray(raw.cells) && raw.cells.length > 0
    ? ensureEntryConnection(raw.cells.map((c) => ({ ...c })))
    : buildDefaultCells();

  return {
    slot,
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : `BUNKER ${slot}`,
    biome: normalizeBiome(raw.biome),
    mode: raw.mode === 'online' ? 'online' : 'local',
    crew,
    cells,
    appearances,
    resources: raw.resources ? { ...defaultResources(), ...raw.resources } : defaultResources(),
  };
}

function loadSaves(): Record<number, BunkerConfig> {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<BunkerConfig>>;
    const out: Record<number, BunkerConfig> = {};
    for (const k of ['1', '2', '3']) {
      if (parsed[k]) out[Number(k)] = normalizeConfig(parsed[k], Number(k));
    }
    return out;
  } catch {
    return {};
  }
}

function persistSaves(saves: Record<number, BunkerConfig>): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
  } catch {
    // Ignore storage quota errors
  }
}

function totalCellsCost(cells: BunkerCell[]): number {
  return cells.reduce((sum, c) => sum + (getRoomById(c.kind)?.custo ?? 0), 0);
}

export function initBunkeredUI(callbacks: BunkeredCallbacks): BunkeredUIHandle {
  const saves = loadSaves();

  // Root container
  const root = document.createElement('div');
  root.id = 'bunkered-root';
  document.body.appendChild(root);

  const overlay = document.createElement('div');
  overlay.className = 'bk-overlay';
  root.appendChild(overlay);

  // In-game HUD elements
  const topbar = document.createElement('div');
  topbar.className = 'bk-topbar bk-hidden';
  root.appendChild(topbar);

  const crewDock = document.createElement('div');
  crewDock.className = 'bk-crew-dock bk-hidden';
  root.appendChild(crewDock);

  const actionPrompt = document.createElement('button');
  actionPrompt.type = 'button';
  actionPrompt.className = 'bk-action-prompt bk-hidden';
  actionPrompt.addEventListener('click', () => callbacks.onTriggerRoomAction?.());
  root.appendChild(actionPrompt);

  const elevControls = document.createElement('div');
  elevControls.className = 'bk-elev-controls bk-hidden';
  root.appendChild(elevControls);

  const exitModal = document.createElement('div');
  exitModal.className = 'bk-modal-backdrop bk-hidden';
  root.appendChild(exitModal);

  const styleModal = document.createElement('div');
  styleModal.className = 'bk-modal-backdrop bk-hidden';
  root.appendChild(styleModal);

  const toastEl = document.createElement('div');
  toastEl.className = 'bk-toast bk-hidden';
  root.appendChild(toastEl);

  let toastTimer: number | null = null;
  let selectedSlot = 1;
  let screen: 'menu' | 'wizard1' | 'wizard2' | 'wizard3' | 'playing' | 'live_builder' = 'menu';
  let activeConfig: BunkerConfig | null = null;
  let activeCrewId = 'policial';
  let activeZone: 'bunker' | 'wasteland' = 'bunker';
  let draftConfig: BunkerConfig = normalizeConfig({}, 1);
  let studioFocusId = 'policial';
  let studioTab: StudioTab = 'skin';
  let builderLevel = -1;
  let builderTool: CellKind | 'erase' = 'dormitorio';
  let liveBuilderOpen = false;
  let exitPromptOpen = false;

  const showToast = (title: string): void => {
    toastEl.textContent = title;
    toastEl.classList.remove('bk-hidden');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.add('bk-hidden');
    }, 2400);
  };

  const notifyBuilderState = (): void => {
    if (screen === 'wizard3') {
      callbacks.onBuilderViewChange?.({
        active: true,
        mode: 'wizard',
        level: builderLevel,
        tool: builderTool,
        cells: draftConfig.cells,
        biome: draftConfig.biome,
      });
    } else if (liveBuilderOpen && activeConfig) {
      callbacks.onBuilderViewChange?.({
        active: true,
        mode: 'live',
        level: builderLevel,
        tool: builderTool,
        cells: activeConfig.cells,
        biome: activeConfig.biome,
      });
    } else {
      callbacks.onBuilderViewChange?.({
        active: false,
        mode: 'off',
        level: builderLevel,
        tool: builderTool,
        cells: activeConfig?.cells ?? draftConfig.cells,
        biome: activeConfig?.biome ?? draftConfig.biome,
      });
    }
  };

  // ==================== STUDIO CONTROLS RENDERER ====================
  const renderStudioBox = (
    cfg: BunkerConfig,
    focusId: string,
    onMutate: (npcId: string, app: CharacterAppearance) => void,
    rerender: () => void,
  ): HTMLElement => {
    const npc = getNpcById(focusId) ?? NPCS[0];
    const app = cfg.appearances[npc.id] ?? defaultAppearanceForNpc(npc.id);
    cfg.appearances[npc.id] = app;

    const box = document.createElement('div');
    box.className = 'bk-studio-box';

    const head = document.createElement('div');
    head.className = 'bk-studio-head';
    head.innerHTML = `
      <div class="bk-studio-identity">
        <img class="bk-portrait" src="${getNpcPortraitDataUrl(app, 96)}" alt="${npc.nome}" />
        <div>
          <div class="bk-section-title" style="font-size:16px">${npc.nome}</div>
          <div class="bk-crew-role">${npc.profissao}</div>
        </div>
      </div>
    `;

    const randBtn = document.createElement('button');
    randBtn.type = 'button';
    randBtn.className = 'bk-btn bk-btn-sm';
    randBtn.innerHTML = `${getStatIconSvg('random')} <span>Aleatório</span>`;
    randBtn.addEventListener('click', () => {
      const next = createRandomAppearance();
      cfg.appearances[npc.id] = next;
      onMutate(npc.id, next);
      rerender();
    });
    head.appendChild(randBtn);
    box.appendChild(head);

    const tabs = document.createElement('div');
    tabs.className = 'bk-studio-tabs';
    const tabDefs: Array<{ id: StudioTab; label: string }> = [
      { id: 'skin', label: 'Pele' },
      { id: 'hair', label: 'Cabelo' },
      { id: 'hat', label: 'Chapéu' },
      { id: 'jacket', label: 'Jaqueta' },
      { id: 'face', label: 'Rosto' },
      { id: 'mind', label: 'Mente' },
    ];
    for (const t of tabDefs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `bk-tab-btn ${studioTab === t.id ? 'is-active' : ''}`;
      b.textContent = t.label;
      b.addEventListener('click', () => {
        studioTab = t.id;
        rerender();
      });
      tabs.appendChild(b);
    }
    box.appendChild(tabs);

    const opts = document.createElement('div');
    opts.className = 'bk-studio-options';

    const commit = (patch: Partial<CharacterAppearance>) => {
      const next = { ...app, ...patch };
      cfg.appearances[npc.id] = next;
      onMutate(npc.id, next);
      rerender();
    };

    if (studioTab === 'skin') {
      for (const s of SKIN_CATALOG) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.skinId === s.id ? 'is-selected' : ''}`;
        b.innerHTML = `<span class="bk-swatch" style="background:${s.swatch}"></span><span>${s.nome}</span>`;
        b.addEventListener('click', () => commit({ skinId: s.id }));
        opts.appendChild(b);
      }
    } else if (studioTab === 'hair') {
      for (const h of HAIR_CATALOG) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.hairId === h.id ? 'is-selected' : ''}`;
        b.textContent = h.nome;
        b.addEventListener('click', () => commit({ hairId: h.id }));
        opts.appendChild(b);
      }
      const colors = document.createElement('div');
      colors.className = 'bk-color-row';
      for (const c of HAIR_COLORS) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `bk-color-dot ${app.hairColor === c.hex ? 'is-selected' : ''}`;
        dot.style.background = c.hex;
        dot.title = c.nome;
        dot.addEventListener('click', () => commit({ hairColor: c.hex }));
        colors.appendChild(dot);
      }
      box.appendChild(colors);
    } else if (studioTab === 'hat') {
      for (const h of HAT_CATALOG) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.hatId === h.id ? 'is-selected' : ''}`;
        b.innerHTML = `<span class="bk-swatch" style="background:${h.primaryColor}"></span><span>${h.nome}</span>`;
        b.addEventListener('click', () => commit({ hatId: h.id }));
        opts.appendChild(b);
      }
    } else if (studioTab === 'jacket') {
      for (const j of JACKET_CATALOG) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.jacketId === j.id ? 'is-selected' : ''}`;
        b.innerHTML = `<span class="bk-swatch" style="background:${j.primaryColor}"></span><span>${j.nome}</span>`;
        b.addEventListener('click', () => commit({ jacketId: j.id }));
        opts.appendChild(b);
      }
    } else if (studioTab === 'face') {
      for (const e of EXPRESSIONS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.expression === e.id ? 'is-selected' : ''}`;
        b.textContent = e.nome;
        b.addEventListener('click', () => commit({ expression: e.id }));
        opts.appendChild(b);
      }
      const colors = document.createElement('div');
      colors.className = 'bk-color-row';
      for (const e of EYE_COLOR_PRESETS) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `bk-color-dot ${app.eyeColor === e.hex ? 'is-selected' : ''}`;
        dot.style.background = e.hex;
        dot.title = e.nome;
        dot.addEventListener('click', () => commit({ eyeColor: e.hex }));
        colors.appendChild(dot);
      }
      box.appendChild(colors);
    } else if (studioTab === 'mind') {
      for (const m of MIND_CATALOG) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${app.mindId === m.id ? 'is-selected' : ''}`;
        b.textContent = m.nome;
        b.addEventListener('click', () => commit({ mindId: m.id, expression: m.defaultExpression }));
        opts.appendChild(b);
      }
    }

    box.appendChild(opts);
    return box;
  };

  // ==================== BUILDER OVERLAY (WIZARD 3 & LIVE [B]) ====================
  const render3DBuilderOverlay = (mode: 'wizard' | 'live'): void => {
    const cfg = mode === 'wizard' ? draftConfig : activeConfig!;
    const remainingBudget =
      mode === 'wizard'
        ? Math.max(0, INITIAL_BUDGET - totalCellsCost(cfg.cells))
        : cfg.resources.moedas;

    overlay.className = 'bk-overlay bk-passthrough';
    overlay.innerHTML = '';

    const shell = document.createElement('div');
    shell.className = 'bk-builder-shell';

    // Top bar: Title + Floor selector + Budget + Finish
    const top = document.createElement('div');
    top.className = 'bk-builder-top';

    const leftGroup = document.createElement('div');
    leftGroup.style.display = 'flex';
    leftGroup.style.alignItems = 'center';
    leftGroup.style.gap = '12px';

    if (mode === 'wizard') {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'bk-btn bk-btn-sm';
      backBtn.innerHTML = `${getStatIconSvg('back')} <span>Equipe</span>`;
      backBtn.addEventListener('click', () => {
        screen = 'wizard2';
        notifyBuilderState();
        renderOverlay();
      });
      leftGroup.appendChild(backBtn);
    }

    const title = document.createElement('h2');
    title.className = 'bk-section-title';
    title.textContent = 'CONSTRUIR BUNKER 3D';
    leftGroup.appendChild(title);

    const floorTabs = document.createElement('div');
    floorTabs.className = 'bk-floor-tabs';
    for (const lv of [-1, -2, -3]) {
      const fb = document.createElement('button');
      fb.type = 'button';
      fb.className = `bk-tab-btn ${builderLevel === lv ? 'is-active' : ''}`;
      fb.textContent = `Subsolo ${Math.abs(lv)}`;
      fb.addEventListener('click', () => {
        builderLevel = lv;
        notifyBuilderState();
        render3DBuilderOverlay(mode);
      });
      floorTabs.appendChild(fb);
    }
    leftGroup.appendChild(floorTabs);

    const rightGroup = document.createElement('div');
    rightGroup.style.display = 'flex';
    rightGroup.style.alignItems = 'center';
    rightGroup.style.gap = '10px';

    const budget = document.createElement('div');
    budget.className = 'bk-budget-chip';
    budget.innerHTML = `${getStatIconSvg('coins')} <span>${remainingBudget}</span>`;
    rightGroup.appendChild(budget);

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'bk-btn bk-btn-primary';
    doneBtn.innerHTML = `${getStatIconSvg('check')} <span>${mode === 'wizard' ? 'Entrar no Bunker' : 'Concluir'}</span>`;
    doneBtn.addEventListener('click', () => {
      if (mode === 'wizard') {
        startGameWithConfig(draftConfig);
      } else {
        liveBuilderOpen = false;
        screen = 'playing';
        overlay.classList.add('bk-hidden');
        notifyBuilderState();
        renderTopbar();
      }
    });
    rightGroup.appendChild(doneBtn);

    top.appendChild(leftGroup);
    top.appendChild(rightGroup);
    shell.appendChild(top);

    // Bottom dock: Presets + Room/Elevator/Stairs/Empty/Eraser palette
    const bottom = document.createElement('div');
    bottom.className = 'bk-builder-bottom';

    if (mode === 'wizard') {
      const presetRow = document.createElement('div');
      presetRow.style.display = 'flex';
      presetRow.style.gap = '8px';
      presetRow.style.flexWrap = 'wrap';
      for (const p of BUNKER_PRESETS) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = 'bk-btn bk-btn-sm';
        pb.textContent = p.nome;
        pb.addEventListener('click', () => {
          draftConfig.cells = ensureEntryConnection(p.cells.map((c) => ({ ...c })));
          notifyBuilderState();
          render3DBuilderOverlay('wizard');
        });
        presetRow.appendChild(pb);
      }
      bottom.appendChild(presetRow);
    }

    const palette = document.createElement('div');
    palette.className = 'bk-palette-row';

    for (const room of ROOMS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bk-room-btn ${builderTool === room.id ? 'is-selected' : ''}`;
      btn.innerHTML = `
        <img class="bk-room-thumb" src="${getRoomThumbDataUrl(room.id)}" alt="${room.nome}" />
        <span class="bk-room-name">${room.nome}</span>
        <span class="bk-room-cost">$${room.custo}</span>
      `;
      btn.addEventListener('click', () => {
        builderTool = room.id;
        notifyBuilderState();
        render3DBuilderOverlay(mode);
      });
      palette.appendChild(btn);
    }

    // Eraser button
    const eraseBtn = document.createElement('button');
    eraseBtn.type = 'button';
    eraseBtn.className = `bk-room-btn ${builderTool === 'erase' ? 'is-selected' : ''}`;
    eraseBtn.innerHTML = `
      <div class="bk-room-thumb" style="display:grid;place-items:center;background:#450a0a;color:#f87171">${getStatIconSvg('trash')}</div>
      <span class="bk-room-name">Remover</span>
      <span class="bk-room-cost">+50%</span>
    `;
    eraseBtn.addEventListener('click', () => {
      builderTool = 'erase';
      notifyBuilderState();
      render3DBuilderOverlay(mode);
    });
    palette.appendChild(eraseBtn);

    bottom.appendChild(palette);
    shell.appendChild(bottom);
    overlay.appendChild(shell);
  };

  // ==================== MAIN OVERLAY RENDERER ====================
  const renderOverlay = (): void => {
    if (screen === 'playing') {
      overlay.classList.add('bk-hidden');
      return;
    }

    overlay.classList.remove('bk-hidden');
    if (screen === 'wizard3') {
      render3DBuilderOverlay('wizard');
      return;
    }
    if (screen === 'live_builder' && activeConfig) {
      render3DBuilderOverlay('live');
      return;
    }

    overlay.className = 'bk-overlay';
    overlay.innerHTML = '';

    const panel = document.createElement('div');
    panel.className = 'bk-panel';

    if (screen === 'menu') {
      const brand = document.createElement('div');
      brand.className = 'bk-brand';
      brand.innerHTML = `<div class="bk-brand-lockup"><img class="bk-brand-mark" src="/assets/ui/bunker-insignia.svg" alt="" aria-hidden="true" /><h1 class="bk-title">BUNKERED</h1></div>`;
      panel.appendChild(brand);

      const grid = document.createElement('div');
      grid.className = 'bk-slot-grid';

      for (const slot of [1, 2, 3]) {
        const saved = saves[slot];
        const card = document.createElement('div');
        card.className = `bk-slot-card ${selectedSlot === slot ? 'is-selected' : ''}`;
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        const imgUrl = saved
          ? getBunkerSlotImageDataUrl(saved.biome)
          : getBunkerSlotImageDataUrl(slot === 1 ? 'desert' : slot === 2 ? 'beach' : 'ship');
        const biomeTitle = saved
          ? BIOMES.find((b) => b.id === saved.biome)?.nome ?? 'Deserto'
          : 'Vazio';

        card.innerHTML = `
          <img class="bk-slot-img" src="${imgUrl}" alt="Slot ${slot}" />
          <div class="bk-slot-head">
            <span class="bk-slot-name">${saved ? saved.name : `BUNKER ${slot}`}</span>
            <span class="bk-slot-tag">${biomeTitle}</span>
          </div>
        `;

        card.addEventListener('click', () => {
          selectedSlot = slot;
          renderOverlay();
        });

        if (saved) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'bk-slot-del';
          del.title = 'Apagar';
          del.innerHTML = getStatIconSvg('trash');
          del.addEventListener('click', (e) => {
            e.stopPropagation();
            delete saves[slot];
            persistSaves(saves);
            renderOverlay();
          });
          card.appendChild(del);
        }

        grid.appendChild(card);
      }
      panel.appendChild(grid);

      const actions = document.createElement('div');
      actions.className = 'bk-actions-row';

      const currentSaved = saves[selectedSlot];
      if (currentSaved) {
        const contBtn = document.createElement('button');
        contBtn.type = 'button';
        contBtn.className = 'bk-btn bk-btn-primary';
        contBtn.textContent = 'Continuar';
        contBtn.addEventListener('click', () => startGameWithConfig(currentSaved));
        actions.appendChild(contBtn);
      }

      const newBtn = document.createElement('button');
      newBtn.type = 'button';
      newBtn.className = currentSaved ? 'bk-btn' : 'bk-btn bk-btn-primary';
      newBtn.textContent = currentSaved ? 'Novo Bunker' : 'Criar Bunker';
      newBtn.addEventListener('click', () => {
        draftConfig = normalizeConfig({ slot: selectedSlot, name: `BUNKER ${selectedSlot}` }, selectedSlot);
        studioFocusId = draftConfig.crew[0] ?? 'policial';
        screen = 'wizard1';
        callbacks.onPreviewBiome?.(draftConfig.biome);
        renderOverlay();
      });
      actions.appendChild(newBtn);

      panel.appendChild(actions);
    } else if (screen === 'wizard1') {
      const head = document.createElement('div');
      head.className = 'bk-actions-row';
      head.innerHTML = `
        <h2 class="bk-section-title">LOCAL DO BUNKER</h2>
        <div class="bk-stepper">
          <span class="bk-step-pill is-active">1. Local</span>
          <span class="bk-step-pill">2. Equipe</span>
          <span class="bk-step-pill">3. Bunker 3D</span>
        </div>
      `;
      panel.appendChild(head);

      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'bk-input';
      nameInput.maxLength = 20;
      nameInput.value = draftConfig.name;
      nameInput.placeholder = 'NOME DO BUNKER';
      nameInput.addEventListener('input', () => {
        draftConfig.name = nameInput.value.trim() || `BUNKER ${draftConfig.slot}`;
      });
      panel.appendChild(nameInput);

      const biomeGrid = document.createElement('div');
      biomeGrid.className = 'bk-biome-grid';
      for (const b of BIOMES) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `bk-biome-card ${draftConfig.biome === b.id ? 'is-selected' : ''}`;
        card.innerHTML = `
          <img class="bk-biome-img" src="${getBiomePreviewDataUrl(b.id)}" alt="${b.nome}" />
          <span class="bk-biome-title">${b.nome}</span>
        `;
        card.addEventListener('click', () => {
          draftConfig.biome = b.id;
          callbacks.onPreviewBiome?.(b.id);
          renderOverlay();
        });
        biomeGrid.appendChild(card);
      }
      panel.appendChild(biomeGrid);

      const actions = document.createElement('div');
      actions.className = 'bk-actions-row';
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'bk-btn';
      backBtn.innerHTML = `${getStatIconSvg('back')} <span>Voltar</span>`;
      backBtn.addEventListener('click', () => {
        screen = 'menu';
        renderOverlay();
      });
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'bk-btn bk-btn-primary';
      nextBtn.textContent = 'Equipe';
      nextBtn.addEventListener('click', () => {
        screen = 'wizard2';
        callbacks.onPreviewAppearance?.(
          studioFocusId,
          draftConfig.appearances[studioFocusId] ?? defaultAppearanceForNpc(studioFocusId),
        );
        renderOverlay();
      });
      actions.append(backBtn, nextBtn);
      panel.appendChild(actions);
    } else if (screen === 'wizard2') {
      const head = document.createElement('div');
      head.className = 'bk-actions-row';
      head.innerHTML = `
        <h2 class="bk-section-title">EQUIPE (${draftConfig.crew.length}/4)</h2>
        <div class="bk-stepper">
          <span class="bk-step-pill">1. Local</span>
          <span class="bk-step-pill is-active">2. Equipe</span>
          <span class="bk-step-pill">3. Bunker 3D</span>
        </div>
      `;
      panel.appendChild(head);

      const layout = document.createElement('div');
      layout.className = 'bk-crew-layout';

      const crewGrid = document.createElement('div');
      crewGrid.className = 'bk-crew-grid';
      for (const npc of NPCS) {
        const selected = draftConfig.crew.includes(npc.id);
        const app = draftConfig.appearances[npc.id] ?? npc.appearance;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `bk-crew-card ${selected ? 'is-selected' : ''} ${studioFocusId === npc.id ? 'is-focused' : ''}`;
        card.innerHTML = `
          <img class="bk-portrait" src="${getNpcPortraitDataUrl(app, 96)}" alt="${npc.nome}" />
          <span class="bk-crew-name">${npc.nome}</span>
          <span class="bk-crew-role">${npc.profissao}</span>
        `;
        card.addEventListener('click', () => {
          studioFocusId = npc.id;
          if (!draftConfig.appearances[npc.id]) {
            draftConfig.appearances[npc.id] = defaultAppearanceForNpc(npc.id);
          }
          if (selected) {
            if (draftConfig.crew.length > 1) {
              draftConfig.crew = draftConfig.crew.filter((id) => id !== npc.id);
            }
          } else if (draftConfig.crew.length < 4) {
            draftConfig.crew = [...draftConfig.crew, npc.id];
          }
          callbacks.onPreviewAppearance?.(npc.id, draftConfig.appearances[npc.id]);
          renderOverlay();
        });
        crewGrid.appendChild(card);
      }

      const studio = renderStudioBox(
        draftConfig,
        studioFocusId,
        (npcId, app) => callbacks.onPreviewAppearance?.(npcId, app),
        renderOverlay,
      );

      layout.append(crewGrid, studio);
      panel.appendChild(layout);

      const actions = document.createElement('div');
      actions.className = 'bk-actions-row';
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'bk-btn';
      backBtn.innerHTML = `${getStatIconSvg('back')} <span>Local</span>`;
      backBtn.addEventListener('click', () => {
        screen = 'wizard1';
        renderOverlay();
      });
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'bk-btn bk-btn-primary';
      nextBtn.textContent = 'Construir Bunker 3D';
      nextBtn.addEventListener('click', () => {
        builderLevel = -1;
        builderTool = 'dormitorio';
        screen = 'wizard3';
        notifyBuilderState();
        renderOverlay();
      });
      actions.append(backBtn, nextBtn);
      panel.appendChild(actions);
    }

    overlay.appendChild(panel);
  };

  // ==================== IN-GAME TOPBAR & CREW DOCK ====================
  const renderTopbar = (): void => {
    if (!activeConfig || screen !== 'playing') {
      topbar.classList.add('bk-hidden');
      crewDock.classList.add('bk-hidden');
      return;
    }

    topbar.classList.remove('bk-hidden');
    const r = activeConfig.resources;
    const isWaste = activeZone === 'wasteland';

    topbar.innerHTML = `
      <div class="bk-topbar-left">
        <span class="bk-zone-title">${isWaste ? 'MUNDO DESTRUÍDO' : activeConfig.name}</span>
        <span class="bk-zone-badge ${isWaste ? 'is-wasteland' : ''}">
          ${isWaste ? 'PERIGO' : (BIOMES.find((b) => b.id === activeConfig!.biome)?.nome ?? 'BUNKER')}
        </span>
      </div>
      <div class="bk-stats-row">
        <span class="bk-stat-item">${getStatIconSvg('coins')} <span>${Math.floor(r.moedas)}</span></span>
        <span class="bk-stat-item">${getStatIconSvg('food')} <span>${Math.floor(r.comida)}</span></span>
        <span class="bk-stat-item">${getStatIconSvg('energy')} <span>${Math.floor(r.energia)}</span></span>
        <span class="bk-stat-item">${getStatIconSvg('morale')} <span>${Math.floor(r.moral)}</span></span>
        <span class="bk-stat-item">${getStatIconSvg('day')} <span>Dia ${r.dia}</span></span>
      </div>
      <div class="bk-topbar-actions" id="bk-top-actions"></div>
    `;

    const actions = topbar.querySelector('#bk-top-actions')!;

    if (isWaste) {
      const returnBtn = document.createElement('button');
      returnBtn.type = 'button';
      returnBtn.className = 'bk-btn bk-btn-primary bk-btn-sm';
      returnBtn.innerHTML = `${getStatIconSvg('back')} <span>Voltar ao Bunker</span>`;
      returnBtn.addEventListener('click', () => callbacks.onReturnToBunker?.());
      actions.appendChild(returnBtn);
    } else {
      const buildBtn = document.createElement('button');
      buildBtn.type = 'button';
      buildBtn.className = 'bk-btn bk-btn-sm';
      buildBtn.innerHTML = `${getStatIconSvg('build')} <span>Construir [B]</span>`;
      buildBtn.addEventListener('click', () => toggleLiveBuilder(true));
      actions.appendChild(buildBtn);

      const styleBtn = document.createElement('button');
      styleBtn.type = 'button';
      styleBtn.className = 'bk-btn bk-btn-sm';
      styleBtn.innerHTML = `${getStatIconSvg('style')} <span>Estilo</span>`;
      styleBtn.addEventListener('click', () => openStyleModal(activeCrewId));
      actions.appendChild(styleBtn);
    }

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'bk-btn bk-btn-sm';
    menuBtn.textContent = 'Menu';
    menuBtn.addEventListener('click', () => {
      saveCurrentConfig();
      liveBuilderOpen = false;
      exitPromptOpen = false;
      exitModal.classList.add('bk-hidden');
      styleModal.classList.add('bk-hidden');
      screen = 'menu';
      activeZone = 'bunker';
      document.body.classList.remove('bunkered-play');
      topbar.classList.add('bk-hidden');
      crewDock.classList.add('bk-hidden');
      actionPrompt.classList.add('bk-hidden');
      elevControls.classList.add('bk-hidden');
      notifyBuilderState();
      callbacks.onReturnToMenu();
      renderOverlay();
    });
    actions.appendChild(menuBtn);

    renderCrewDock();
  };

  const renderCrewDock = (): void => {
    if (!activeConfig || screen !== 'playing' || activeZone === 'wasteland') {
      crewDock.classList.add('bk-hidden');
      return;
    }

    crewDock.classList.remove('bk-hidden');
    crewDock.innerHTML = `<div class="bk-dock-title">EQUIPE</div>`;
    const list = document.createElement('div');
    list.className = 'bk-crew-list';

    for (const id of activeConfig.crew) {
      const npc = getNpcById(id);
      if (!npc) continue;
      const app = activeConfig.appearances[id] ?? npc.appearance;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `bk-npc-row ${id === activeCrewId ? 'is-active' : ''}`;
      row.innerHTML = `
        <img class="bk-portrait bk-portrait-sm" src="${getNpcPortraitDataUrl(app, 64)}" alt="${npc.nome}" />
        <div class="bk-npc-info">
          <span class="bk-npc-name">${npc.nome}</span>
          <span class="bk-npc-role">${npc.profissao}</span>
        </div>
      `;
      row.addEventListener('click', () => {
        activeCrewId = id;
        callbacks.onSelectCharacter(id);
        renderCrewDock();
      });
      list.appendChild(row);
    }

    crewDock.appendChild(list);
  };

  // ==================== EXIT MODAL ("Deseja sair?") ====================
  const renderExitModal = (): void => {
    exitModal.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'bk-modal-card';

    const title = document.createElement('h2');
    title.className = 'bk-section-title';
    title.style.fontSize = '26px';
    title.textContent = 'Deseja sair?';

    const row = document.createElement('div');
    row.className = 'bk-actions-row';
    row.style.justifyContent = 'center';

    const stayBtn = document.createElement('button');
    stayBtn.type = 'button';
    stayBtn.className = 'bk-btn';
    stayBtn.textContent = 'Ficar';
    stayBtn.addEventListener('click', () => {
      hideExitPrompt();
      callbacks.onCancelExitPrompt?.();
    });

    const leaveBtn = document.createElement('button');
    leaveBtn.type = 'button';
    leaveBtn.className = 'bk-btn bk-btn-danger';
    leaveBtn.innerHTML = `${getStatIconSvg('exit')} <span>Sair</span>`;
    leaveBtn.addEventListener('click', () => {
      hideExitPrompt();
      callbacks.onConfirmExitToWasteland?.();
    });

    row.append(stayBtn, leaveBtn);
    card.append(title, row);
    exitModal.appendChild(card);
  };

  const showExitPrompt = (): void => {
    if (exitPromptOpen) return;
    exitPromptOpen = true;
    renderExitModal();
    exitModal.classList.remove('bk-hidden');
  };

  const hideExitPrompt = (): void => {
    exitPromptOpen = false;
    exitModal.classList.add('bk-hidden');
  };

  // ==================== IN-GAME STYLE MODAL ====================
  const openStyleModal = (npcId?: string): void => {
    if (!activeConfig) return;
    studioFocusId = npcId && activeConfig.crew.includes(npcId) ? npcId : activeCrewId;

    const rerenderStyle = (): void => {
      if (!activeConfig) return;
      styleModal.innerHTML = '';
      const card = document.createElement('div');
      card.className = 'bk-modal-card bk-modal-wide';

      const head = document.createElement('div');
      head.className = 'bk-actions-row';
      head.innerHTML = `<h2 class="bk-section-title">ESTILO</h2>`;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'bk-btn bk-btn-sm';
      closeBtn.textContent = 'Fechar';
      closeBtn.addEventListener('click', () => {
        styleModal.classList.add('bk-hidden');
        saveCurrentConfig();
      });
      head.appendChild(closeBtn);
      card.appendChild(head);

      const crewTabs = document.createElement('div');
      crewTabs.className = 'bk-studio-tabs';
      for (const cid of activeConfig.crew) {
        const npc = getNpcById(cid);
        if (!npc) continue;
        const app = activeConfig.appearances[cid] ?? npc.appearance;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `bk-opt-btn ${studioFocusId === cid ? 'is-selected' : ''}`;
        b.innerHTML = `<img class="bk-portrait bk-portrait-sm" src="${getNpcPortraitDataUrl(app, 64)}" alt="${npc.nome}" /><span>${npc.nome}</span>`;
        b.addEventListener('click', () => {
          studioFocusId = cid;
          rerenderStyle();
        });
        crewTabs.appendChild(b);
      }
      card.appendChild(crewTabs);

      const studio = renderStudioBox(
        activeConfig,
        studioFocusId,
        (id, app) => {
          callbacks.onUpdateAppearance(id, app);
          renderCrewDock();
          saveCurrentConfig();
        },
        rerenderStyle,
      );
      card.appendChild(studio);
      styleModal.appendChild(card);
    };

    rerenderStyle();
    styleModal.classList.remove('bk-hidden');
  };

  // ==================== BUILDER CELL CLICK HANDLER ====================
  const handleBuilderCellClick = (gx: number, level: number, gz: number): void => {
    const isWizard = screen === 'wizard3';
    const isLive = screen === 'live_builder' && liveBuilderOpen;
    if (!isWizard && !isLive) return;

    const cfg = isWizard ? draftConfig : activeConfig;
    if (!cfg) return;

    const key = cellKey(gx, level, gz);
    const existing = cfg.cells.find((c) => cellKey(c.gx, c.level, c.gz) === key);

    if (builderTool === 'erase') {
      if (!existing) return;
      if (!canRemoveCell(cfg.cells, gx, level, gz)) {
        showToast('CONEXÃO OBRIGATÓRIA');
        return;
      }
      const refund = Math.floor((getRoomById(existing.kind)?.custo ?? 0) * 0.5);
      cfg.cells = cfg.cells.filter((c) => cellKey(c.gx, c.level, c.gz) !== key);
      if (!isWizard) {
        cfg.resources.moedas += refund;
        callbacks.onUpdateBunkerCells(cfg.cells);
        saveCurrentConfig();
      }
      notifyBuilderState();
      render3DBuilderOverlay(isWizard ? 'wizard' : 'live');
      return;
    }

    const kind = builderTool;
    const check = canPlaceCell(cfg.cells, gx, level, gz, kind);
    if (!check.ok) {
      if (check.reason === 'above_door') showToast('ABAIXO DA PORTA');
      else if (check.reason === 'entry_requires_connector') showToast('ELEVADOR OU ESCADA');
      else showToast('CONECTE AO BUNKER');
      return;
    }

    const roomCost = getRoomById(kind)?.custo ?? 0;
    const prevCost = existing ? getRoomById(existing.kind)?.custo ?? 0 : 0;
    const deltaCost = Math.max(0, roomCost - prevCost);

    if (isWizard) {
      const remaining = INITIAL_BUDGET - totalCellsCost(cfg.cells);
      if (deltaCost > remaining) {
        showToast('SEM MOEDAS');
        return;
      }
    } else {
      if (deltaCost > cfg.resources.moedas) {
        showToast('SEM MOEDAS');
        return;
      }
      cfg.resources.moedas -= deltaCost;
    }

    if (existing) {
      existing.kind = kind;
    } else {
      cfg.cells = [...cfg.cells, { gx, level, gz, kind }];
    }

    if (!isWizard) {
      callbacks.onUpdateBunkerCells(cfg.cells);
      saveCurrentConfig();
    }
    notifyBuilderState();
    render3DBuilderOverlay(isWizard ? 'wizard' : 'live');
  };

  const toggleLiveBuilder = (force?: boolean): void => {
    if (!activeConfig || activeZone === 'wasteland') return;
    const next = typeof force === 'boolean' ? force : !liveBuilderOpen;
    liveBuilderOpen = next;
    screen = next ? 'live_builder' : 'playing';
    if (next) {
      overlay.classList.remove('bk-hidden');
      render3DBuilderOverlay('live');
    } else {
      overlay.classList.add('bk-hidden');
    }
    notifyBuilderState();
    renderTopbar();
  };

  const saveCurrentConfig = (): void => {
    if (!activeConfig) return;
    saves[activeConfig.slot] = normalizeConfig(activeConfig, activeConfig.slot);
    persistSaves(saves);
  };

  const startGameWithConfig = (cfg: BunkerConfig): void => {
    const normalized = normalizeConfig(cfg, cfg.slot);
    activeConfig = normalized;
    saves[normalized.slot] = normalized;
    persistSaves(saves);
    activeCrewId = normalized.crew[0] ?? 'policial';
    activeZone = 'bunker';
    liveBuilderOpen = false;
    exitPromptOpen = false;
    screen = 'playing';
    document.body.classList.add('bunkered-play');
    overlay.classList.add('bk-hidden');
    notifyBuilderState();
    callbacks.onStartBunker(normalized);
    renderTopbar();
  };

  // Render initial menu
  renderOverlay();

  return {
    showMenu(): void {
      screen = 'menu';
      liveBuilderOpen = false;
      document.body.classList.remove('bunkered-play');
      topbar.classList.add('bk-hidden');
      crewDock.classList.add('bk-hidden');
      notifyBuilderState();
      renderOverlay();
    },
    hideMenu(): void {
      overlay.classList.add('bk-hidden');
    },
    setActiveCrew(npcId: string): void {
      activeCrewId = npcId;
      renderCrewDock();
    },
    setCrewList(npcIds: string[]): void {
      if (!activeConfig) return;
      activeConfig.crew = [...npcIds];
      if (!activeConfig.crew.includes(activeCrewId) && activeConfig.crew.length > 0) {
        activeCrewId = activeConfig.crew[0];
      }
      saveCurrentConfig();
      renderCrewDock();
    },
    setWorldZone(zone: 'bunker' | 'wasteland'): void {
      activeZone = zone;
      if (zone === 'wasteland' && liveBuilderOpen) {
        liveBuilderOpen = false;
        screen = 'playing';
        overlay.classList.add('bk-hidden');
        notifyBuilderState();
      }
      renderTopbar();
    },
    updateResources(res: BunkerResources): void {
      if (!activeConfig) return;
      activeConfig.resources = { ...res };
      renderTopbar();
    },
    setRoomPrompt(label: string | null): void {
      if (!label || liveBuilderOpen || screen !== 'playing') {
        actionPrompt.classList.add('bk-hidden');
        return;
      }
      actionPrompt.innerHTML = `<span class="bk-keycap">E</span><span>${label}</span>`;
      actionPrompt.classList.remove('bk-hidden');
    },
    setElevatorPrompt(visible: boolean, floorLabel = 'Elevador'): void {
      if (!visible || liveBuilderOpen || screen !== 'playing' || activeZone === 'wasteland') {
        elevControls.classList.add('bk-hidden');
        return;
      }
      elevControls.innerHTML = '';
      const lbl = document.createElement('span');
      lbl.className = 'bk-dock-title';
      lbl.textContent = floorLabel;
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'bk-btn bk-btn-sm';
      upBtn.innerHTML = `${getStatIconSvg('up')} <span>Subir [R]</span>`;
      upBtn.addEventListener('click', () => callbacks.onElevatorMove?.(1));
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'bk-btn bk-btn-sm';
      downBtn.innerHTML = `${getStatIconSvg('down')} <span>Descer [F]</span>`;
      downBtn.addEventListener('click', () => callbacks.onElevatorMove?.(-1));
      elevControls.append(lbl, upBtn, downBtn);
      elevControls.classList.remove('bk-hidden');
    },
    showExitPrompt,
    hideExitPrompt,
    isExitPromptOpen: () => exitPromptOpen,
    isBuilderOpen: () => screen === 'wizard3' || liveBuilderOpen,
    toggleLiveBuilder,
    openStyleModal,
    handleBuilderCellClick,
    showToast,
    getCurrentConfig: () => activeConfig,
    getDraftCells: () => (screen === 'wizard3' ? draftConfig.cells : (activeConfig?.cells ?? [])),
    saveCurrentConfig,
    quickStartDefault(): BunkerConfig {
      const cfg = saves[1] ?? normalizeConfig({ slot: 1, name: 'BUNKER 1', biome: 'desert' }, 1);
      startGameWithConfig(cfg);
      return cfg;
    },
  };
}
