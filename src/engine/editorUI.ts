import * as THREE from 'three';
import { t, onLanguageChange, setLanguage, getLanguage, LANGUAGE_LABELS, type LanguageCode } from './i18n';
import {
  BLOCK_CATALOG,
  CATEGORY_LABELS,
  compileBlocksToSource,
  compileProjectToTypeScript,
  createBlock,
  getBlockLabel,
  type BlockCategory,
  type ParamSpec,
} from './blockProgramming';
import { Character, GameObject, Person, type AIMode, type WeaponSlotId } from '../core/GameObjects';
import type { FaceExpression } from '../entities/createChibiCharacter';
import {
  HAIR_CATALOG,
  HAIR_COLORS,
  HAT_CATALOG,
  JACKET_CATALOG,
  MIND_CATALOG,
  SKIN_CATALOG,
  type HairId,
  type HatId,
  type JacketId,
  type MindId,
  type SkinId,
} from '../entities/characterCatalog';
import { importModelFile } from './modelImporter';
import type { EngineProject } from './projectManager';
import type { GizmoTool } from './viewportControls';
import {
  getGraphicsSettings,
  onGraphicsSettingsChange,
  QUALITY_ORDER,
  updateGraphicsSettings,
  type WorldQualityLevel,
} from './graphicsSettings';

export type SpawnableObjectTemplate = 'box' | 'sphere' | 'cylinder' | 'light' | 'npc' | 'civilian' | 'police' | 'spider' | 'terrain_grass' | 'terrain_sand' | 'terrain_snow' | 'terrain_stone' | 'block_grass' | 'block_dirt' | 'block_stone' | 'block_sand' | 'block_snow' | 'block_wood' | 'block_metal' | 'block_leaves' | 'block_glass' | 'block_brick' | 'block_gravel' | 'block_obsidian';

export interface EngineEditorCallbacks {
  onBackToProjectManager: () => void;
  onPlayProject: () => void;
  onPausePlay: () => void;
  onStopPlay: () => void;
  onResetScene: () => void;
  onSelectNode: (node: GameObject) => void;
  onToolChange: (tool: GizmoTool, snap: boolean) => void;
  onSpawnObject: (template: SpawnableObjectTemplate, parent?: GameObject) => GameObject | null;
  onImportModel?: (name: string, root: THREE.Group) => GameObject;
  onDeleteNode: (node: GameObject) => void;
  onAssignPlayerAI?: (charNode: Character) => void;
}

export function createEngineEditorUI(
  nodes: GameObject[],
  callbacks: EngineEditorCallbacks,
): {
  root: HTMLDivElement;
  show: (project: EngineProject) => void;
  hide: () => void;
  refreshInspector: () => void;
  refreshTree: () => void;
  selectObjectById: (id: string) => void;
  setActiveWorkspace: (ws: '3d' | 'blocks' | 'source') => void;
  logOutput: (msg: string) => void;
  setPlayState: (running: boolean) => void;
} {
  let activeProject: EngineProject | null = null;
  let selectedNode: GameObject = nodes[1] ?? nodes[0];
  let activeWorkspace: '3d' | 'blocks' | 'source' = '3d';
  let activeTool: GizmoTool = 'move';
  let snapEnabled = true;
  let activeFilePath = 'src/engine/generatedSceneData.ts';
  let projectFiles: string[] = [];
  let isPlayingPreview = false;
  let bottomTab: 'blocks' | 'output' = 'blocks';

  const root = document.createElement('div');
  root.id = 'otv-scene-editor';
  root.style.cssText = `
    position: fixed; inset: 0; z-index: 40; display: none;
    pointer-events: none; font-family: 'Segoe UI', system-ui, sans-serif;
    color: #e2e8f0;
  `;

  const makeBtn = (bg = '#272c37', border = '#3e4759') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = `
      background:${bg};color:#f1f5f9;border:1px solid ${border};border-radius:4px;
      padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;
    `;
    return b;
  };

  // ==================== TOP BAR ====================
  const topBar = document.createElement('div');
  topBar.style.cssText = `
    position:absolute;top:0;left:0;right:0;height:44px;background:#1d222b;
    border-bottom:2px solid #0b0e14;display:flex;align-items:center;
    justify-content:space-between;padding:0 12px;gap:10px;pointer-events:auto;
    box-sizing:border-box;
  `;

  const topLeft = document.createElement('div');
  topLeft.style.cssText = 'display:flex;align-items:center;gap:6px;';
  const btnPM = makeBtn('#2a3140', '#414c61');
  const projBadge = document.createElement('span');
  projBadge.style.cssText = 'font-size:12px;font-weight:700;color:#60a5fa;padding:0 6px;';
  topLeft.append(btnPM, projBadge);

  const wsBar = document.createElement('div');
  wsBar.style.cssText = 'display:flex;gap:4px;background:#13171e;padding:3px;border-radius:5px;border:1px solid #2d3544;';
  const btnWs3D = makeBtn();
  const btnWsBlocks = makeBtn();
  const btnWsSource = makeBtn();
  wsBar.append(btnWs3D, btnWsBlocks, btnWsSource);

  const topRight = document.createElement('div');
  topRight.style.cssText = 'display:flex;align-items:center;gap:6px;';
  const btnRun = makeBtn('#1f6f43', '#2ea05f');
  const btnPause = makeBtn('#854d0e', '#ca8a04');
  const btnStop = makeBtn('#7f1d1d', '#b91c1c');
  const btnReset = makeBtn('#2e3646', '#465269');
  const btnApplySource = makeBtn('#1d4ed8', '#3b82f6');
  const qualSelect = document.createElement('select');
  qualSelect.style.cssText = 'background:#13171e;color:#f1f5f9;border:1px solid #3c4659;border-radius:4px;padding:4px 6px;font-size:11px;cursor:pointer;';
  const qualKeys: Record<WorldQualityLevel, string> = {
    ultra_low: 'qualUltraLow',
    low: 'qualLow',
    medium: 'qualMedium',
    high: 'qualHigh',
    ultra_high: 'qualUltraHigh',
  };
  for (const q of QUALITY_ORDER) {
    const opt = document.createElement('option');
    opt.value = q;
    qualSelect.appendChild(opt);
  }
  qualSelect.onchange = () => updateGraphicsSettings({ quality: qualSelect.value as WorldQualityLevel });

  const btnRealistic = makeBtn('#13171e', '#3c4659');
  btnRealistic.style.fontSize = '11px';
  btnRealistic.style.padding = '4px 7px';
  btnRealistic.onclick = () => updateGraphicsSettings({ realisticLighting: !getGraphicsSettings().realisticLighting });

  const syncEditorGraphicsUI = () => {
    const gs = getGraphicsSettings();
    Array.from(qualSelect.options).forEach((opt) => {
      opt.textContent = t(qualKeys[opt.value as WorldQualityLevel]);
    });
    qualSelect.value = gs.quality;
    btnRealistic.textContent = `${t('realisticLighting')}: ${gs.realisticLighting ? 'ON' : 'OFF'}`;
    btnRealistic.style.borderColor = gs.realisticLighting ? '#42d9e8' : '#3c4659';
    btnRealistic.style.color = gs.realisticLighting ? '#9df2fa' : '#94a3b8';
  };
  onGraphicsSettingsChange(syncEditorGraphicsUI);

  const langSelect = document.createElement('select');
  langSelect.style.cssText = 'background:#13171e;color:#f1f5f9;border:1px solid #3c4659;border-radius:4px;padding:4px 6px;font-size:11px;';
  (['pt-BR', 'en', 'zh-CN'] as LanguageCode[]).forEach((code) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = LANGUAGE_LABELS[code];
    langSelect.appendChild(opt);
  });
  langSelect.value = getLanguage();
  langSelect.onchange = () => setLanguage(langSelect.value as LanguageCode);

  topRight.append(btnRun, btnPause, btnStop, btnReset, btnApplySource, qualSelect, btnRealistic, langSelect);
  topBar.append(topLeft, wsBar, topRight);

  // ==================== CENTER 3D SUB-TOOLBAR ====================
  const viewportToolbar = document.createElement('div');
  viewportToolbar.style.cssText = `
    position:absolute;top:44px;left:300px;right:300px;height:40px;
    background:rgba(28,33,43,0.94);border-bottom:2px solid #0b0e14;
    display:flex;align-items:center;justify-content:space-between;
    padding:0 12px;gap:8px;pointer-events:auto;box-sizing:border-box;
  `;
  const toolBtnsRow = document.createElement('div');
  toolBtnsRow.style.cssText = 'display:flex;align-items:center;gap:4px;';
  const btnSelectTool = makeBtn();
  const btnMoveTool = makeBtn();
  const btnRotateTool = makeBtn();
  const btnScaleTool = makeBtn();
  const btnSnapTool = makeBtn();
  const btnAddNode = makeBtn('#2d6da3', '#478cbf');
  const btnImportModel = makeBtn('#1f6f43', '#2ea05f');
  btnImportModel.textContent = 'Importar (.bbmodel/.obj/.fbx)';
  const modelFileInput = document.createElement('input');
  modelFileInput.type = 'file';
  modelFileInput.accept = '.bbmodel,.obj,.fbx';
  modelFileInput.style.display = 'none';
  root.appendChild(modelFileInput);
  btnImportModel.onclick = () => modelFileInput.click();
  modelFileInput.onchange = async () => {
    const file = modelFileInput.files?.[0];
    if (!file || !callbacks.onImportModel) return;
    try {
      const { name, root: modelRoot } = await importModelFile(file);
      const node = callbacks.onImportModel(name, modelRoot);
      selectedNode = node;
      renderTree();
      refreshInspector();
      renderBlocks();
      callbacks.onSelectNode(node);
      logOutput(`Modelo importado: ${name}`);
    } catch (err) {
      logOutput(err instanceof Error ? err.message : 'Erro ao importar modelo');
    }
    modelFileInput.value = '';
  };
  toolBtnsRow.append(btnSelectTool, btnMoveTool, btnRotateTool, btnScaleTool, btnSnapTool, btnAddNode, btnImportModel);

  viewportToolbar.appendChild(toolBtnsRow);

  // ==================== LEFT DOCK: SCENE TREE + FILESYSTEM ====================
  const leftDock = document.createElement('div');
  leftDock.style.cssText = `
    position:absolute;top:44px;left:0;bottom:200px;width:300px;
    background:rgba(24,28,36,0.96);border-right:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;

  const scenePane = document.createElement('div');
  scenePane.style.cssText = 'flex:1;min-height:140px;display:flex;flex-direction:column;border-bottom:2px solid #0b0e14;';
  const sceneHead = document.createElement('div');
  sceneHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;';
  const sceneTitle = document.createElement('span');
  sceneTitle.style.cssText = 'font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;';
  const btnTreePlus = makeBtn('#2d6da3', '#478cbf');
  btnTreePlus.textContent = '+';
  btnTreePlus.style.padding = '2px 8px';
  sceneHead.append(sceneTitle, btnTreePlus);

  const treeList = document.createElement('div');
  treeList.style.cssText = 'flex:1;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px;';
  scenePane.append(sceneHead, treeList);

  const fsPane = document.createElement('div');
  fsPane.style.cssText = 'flex:1.25;min-height:180px;display:flex;flex-direction:column;';
  const fsHead = document.createElement('div');
  fsHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;';
  const fsTitle = document.createElement('span');
  fsTitle.style.cssText = 'font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;';
  const btnFsRefresh = makeBtn();
  btnFsRefresh.textContent = '↻';
  btnFsRefresh.style.padding = '2px 7px';
  fsHead.append(fsTitle, btnFsRefresh);

  const fsList = document.createElement('div');
  fsList.style.cssText = 'flex:1;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px;font-size:12px;';
  fsPane.append(fsHead, fsList);

  leftDock.append(scenePane, fsPane);

  // ==================== RIGHT DOCK: INSPECTOR ====================
  const rightDock = document.createElement('div');
  rightDock.style.cssText = `
    position:absolute;top:44px;right:0;bottom:200px;width:300px;
    background:rgba(24,28,36,0.96);border-left:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;
  const inspHead = document.createElement('div');
  inspHead.style.cssText = 'padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;';
  const inspectorBody = document.createElement('div');
  inspectorBody.style.cssText = 'flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;font-size:12px;';
  rightDock.append(inspHead, inspectorBody);

  // ==================== BOTTOM DOCK: VISUALSCRIPT + OUTPUT ====================
  const bottomDock = document.createElement('div');
  bottomDock.style.cssText = `
    position:absolute;left:0;right:0;bottom:0;height:200px;
    background:rgba(19,23,30,0.97);border-top:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;

  const bottomTabsBar = document.createElement('div');
  bottomTabsBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:4px 10px;background:#1a1f28;border-bottom:1px solid #2b3240;';
  const bottomTabLeft = document.createElement('div');
  bottomTabLeft.style.cssText = 'display:flex;gap:6px;';
  const btnTabBlocks = makeBtn();
  const btnTabOutput = makeBtn();
  bottomTabLeft.append(btnTabBlocks, btnTabOutput);
  bottomTabsBar.appendChild(bottomTabLeft);

  const bottomContent = document.createElement('div');
  bottomContent.style.cssText = 'flex:1;min-height:0;display:flex;padding:8px 10px;gap:10px;';

  const blocksWorkspaceMount = document.createElement('div');
  blocksWorkspaceMount.style.cssText = 'flex:1;display:flex;gap:10px;min-height:0;';

  const paletteCol = document.createElement('div');
  paletteCol.style.cssText = 'width:230px;overflow-y:auto;background:#141820;border:1px solid #2c3445;border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:4px;';

  const stackCol = document.createElement('div');
  stackCol.style.cssText = 'flex:1.4;overflow-y:auto;background:#141820;border:1px solid #2c3445;border-radius:5px;padding:8px;display:flex;flex-direction:column;gap:6px;';

  const codePreview = document.createElement('pre');
  codePreview.style.cssText = `
    flex:1;margin:0;background:#0b111c;border:1px solid #2c3445;border-radius:5px;
    padding:8px 10px;font-size:11px;color:#93c5fd;overflow:auto;
    font-family:Consolas,'Courier New',monospace;line-height:1.45;
  `;

  blocksWorkspaceMount.append(paletteCol, stackCol, codePreview);

  const outputLogBox = document.createElement('div');
  outputLogBox.style.cssText = `
    flex:1;display:none;overflow-y:auto;background:#0b111c;border:1px solid #2c3445;
    border-radius:5px;padding:8px 10px;font-family:Consolas,monospace;font-size:12px;
    color:#a7f3d0;flex-direction:column;gap:3px;
  `;

  bottomContent.append(blocksWorkspaceMount, outputLogBox);
  bottomDock.append(bottomTabsBar, bottomContent);

  // ==================== CENTER OVERLAYS ====================
  const centerWorkspaceOverlay = document.createElement('div');
  centerWorkspaceOverlay.style.cssText = `
    position:absolute;top:44px;left:300px;right:300px;bottom:200px;
    background:#131720;display:none;flex-direction:column;padding:12px;gap:10px;
    pointer-events:auto;box-sizing:border-box;
  `;

  const sourceHeader = document.createElement('div');
  sourceHeader.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
  const sourcePathLabel = document.createElement('div');
  sourcePathLabel.style.cssText = 'font-size:12px;font-weight:700;color:#93c5fd;font-family:Consolas,monospace;';
  const sourceBtns = document.createElement('div');
  sourceBtns.style.cssText = 'display:flex;gap:6px;';
  const btnReloadFile = makeBtn();
  const btnSaveFile = makeBtn('#1d4ed8', '#3b82f6');
  sourceBtns.append(btnReloadFile, btnSaveFile);
  sourceHeader.append(sourcePathLabel, sourceBtns);

  const sourceTextarea = document.createElement('textarea');
  sourceTextarea.spellcheck = false;
  sourceTextarea.style.cssText = `
    flex:1;background:#0b1019;color:#e2e8f0;border:1px solid #30394a;border-radius:5px;
    padding:10px 12px;font-family:Consolas,'Courier New',monospace;font-size:12.5px;
    line-height:1.5;resize:none;outline:none;
  `;

  const fullBlocksHost = document.createElement('div');
  fullBlocksHost.style.cssText = 'flex:1;display:none;min-height:0;';
  centerWorkspaceOverlay.append(sourceHeader, sourceTextarea, fullBlocksHost);

  // ==================== ADD NODE MODAL ====================
  const addNodeModal = document.createElement('div');
  addNodeModal.style.cssText = `
    position:fixed;inset:0;background:rgba(6,9,14,0.7);display:none;
    align-items:center;justify-content:center;z-index:80;pointer-events:auto;
  `;
  const addNodeCard = document.createElement('div');
  addNodeCard.style.cssText = 'width:min(92vw,420px);background:#1e242f;border:1px solid #478cbf;border-radius:7px;padding:16px;display:flex;flex-direction:column;gap:8px;';
  const addNodeTitle = document.createElement('div');
  addNodeTitle.style.cssText = 'font-size:14px;font-weight:700;color:#fff;margin-bottom:4px;';
  const addNodeList = document.createElement('div');
  addNodeList.style.cssText = 'display:flex;flex-direction:column;gap:6px;';
  const childModeLabel = document.createElement('label');
  childModeLabel.style.cssText = 'display:flex;align-items:center;gap:8px;color:#cbd5e1;font-size:12px;padding:6px 2px;';
  const childModeToggle = document.createElement('input');
  childModeToggle.type = 'checkbox';
  childModeLabel.append(childModeToggle, document.createTextNode('Adicionar dentro do objeto selecionado'));
  addNodeCard.append(addNodeTitle, childModeLabel, addNodeList);
  const spawnOptions: Array<{ tpl: SpawnableObjectTemplate; label: string }> = [
    { tpl: 'box', label: 'Bloco / Parede' },
    { tpl: 'sphere', label: 'Esfera' },
    { tpl: 'cylinder', label: 'Pilar / Cilindro' },
    { tpl: 'light', label: 'Luz Pontual' },
    { tpl: 'civilian', label: 'Civil' },
    { tpl: 'police', label: 'Policial' },
    { tpl: 'spider', label: 'Spider Bot' },
    { tpl: 'terrain_grass', label: 'Terreno de grama' },
    { tpl: 'terrain_sand', label: 'Terreno de areia' },
    { tpl: 'terrain_snow', label: 'Terreno de neve' },
    { tpl: 'terrain_stone', label: 'Terreno rochoso' },
    { tpl: 'block_grass', label: 'Bloco -> Grama' },
    { tpl: 'block_dirt', label: 'Bloco -> Terra' },
    { tpl: 'block_stone', label: 'Bloco -> Pedra' },
    { tpl: 'block_sand', label: 'Bloco -> Areia' },
    { tpl: 'block_snow', label: 'Bloco -> Neve' },
    { tpl: 'block_wood', label: 'Bloco -> Madeira' },
    { tpl: 'block_metal', label: 'Bloco -> Metal' },
    { tpl: 'block_leaves', label: 'Bloco -> Folhagem' },
    { tpl: 'block_glass', label: 'Bloco -> Vidro' },
    { tpl: 'block_brick', label: 'Bloco -> Tijolos' },
    { tpl: 'block_gravel', label: 'Bloco -> Cascalho' },
    { tpl: 'block_obsidian', label: 'Bloco -> Rocha vulcânica' },
  ];
  for (const opt of spawnOptions) {
    const b = makeBtn('#262e3d', '#3e4a61');
    b.style.textAlign = 'left';
    b.style.padding = '8px 10px';
    b.textContent = opt.label;
    b.onclick = () => {
      const created = callbacks.onSpawnObject(opt.tpl, childModeToggle.checked ? selectedNode : undefined);
      addNodeModal.style.display = 'none';
      if (created) {
        selectedNode = created;
        renderTree();
        refreshInspector();
        renderBlocks();
        callbacks.onSelectNode(created);
        logOutput(`Objeto criado: ${created.name}`);
      }
    };
    addNodeList.appendChild(b);
  }
  const btnCancelAdd = makeBtn('#3b2226', '#7f353d');
  btnCancelAdd.onclick = () => { addNodeModal.style.display = 'none'; };
  addNodeCard.append(btnCancelAdd);
  addNodeModal.appendChild(addNodeCard);

  root.append(
    topBar,
    viewportToolbar,
    leftDock,
    rightDock,
    bottomDock,
    centerWorkspaceOverlay,
    addNodeModal,
  );

  // ==================== HELPERS ====================
  function logOutput(msg: string): void {
    const line = document.createElement('div');
    line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    outputLogBox.appendChild(line);
    outputLogBox.scrollTop = outputLogBox.scrollHeight;
  }

  function buildParamControl(
    spec: ParamSpec,
    currentVal: string,
    onChange: (nextVal: string) => void,
  ): HTMLElement {
    if (spec.kind === 'target') {
      const sel = document.createElement('select');
      sel.title = spec.label;
      sel.style.cssText = 'max-width:165px;background:rgba(0,0,0,0.34);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 5px;font-size:11px;cursor:pointer;';
      const candidates = nodes.filter((n) => n.nodeType !== 'World');
      for (const targetNode of candidates) {
        const opt = document.createElement('option');
        opt.value = targetNode.id;
        opt.textContent = `${targetNode.name} (${targetNode.nodeType})`;
        sel.appendChild(opt);
      }
      const matched = candidates.find(
        (c) => c.id === currentVal || c.name.toLowerCase() === currentVal.toLowerCase(),
      );
      if (matched) {
        sel.value = matched.id;
      } else if (candidates.length > 0) {
        sel.value = candidates[0].id;
        onChange(candidates[0].id);
      }
      sel.onchange = () => onChange(sel.value);
      return sel;
    }

    if (spec.kind === 'select') {
      const sel = document.createElement('select');
      sel.title = spec.label;
      sel.style.cssText = 'background:rgba(0,0,0,0.34);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 5px;font-size:11px;cursor:pointer;';
      const opts = spec.options ? [...spec.options] : [];
      if (currentVal && !opts.includes(currentVal)) opts.unshift(currentVal);
      for (const v of opts) {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        sel.appendChild(opt);
      }
      sel.value = currentVal;
      sel.onchange = () => onChange(sel.value);
      return sel;
    }

    const inp = document.createElement('input');
    inp.value = currentVal;
    inp.title = spec.label;
    inp.placeholder = spec.label;
    inp.style.cssText = 'width:120px;background:rgba(0,0,0,0.32);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 6px;font-size:11px;';
    inp.oninput = () => onChange(inp.value);
    return inp;
  }

  function renderPalette(): void {
    paletteCol.innerHTML = '';
    const cats: BlockCategory[] = ['events', 'motion', 'combat', 'logic', 'props'];
    for (const cat of cats) {
      const catHdr = document.createElement('div');
      catHdr.style.cssText = 'font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;margin-top:4px;';
      catHdr.textContent = CATEGORY_LABELS[cat][getLanguage()] ?? cat;
      paletteCol.appendChild(catHdr);

      for (const def of BLOCK_CATALOG.filter((b) => b.category === cat)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = `+ ${getBlockLabel(def)}`;
        b.style.cssText = `
          background:${def.color};color:#fff;border:none;border-radius:4px;
          padding:5px 7px;font-size:11px;font-weight:600;text-align:left;cursor:pointer;
        `;
        b.onclick = () => {
          selectedNode.blocks.push(createBlock(def.type));
          renderBlocks();
        };
        paletteCol.appendChild(b);
      }
    }
  }

  function renderBlocks(): void {
    stackCol.innerHTML = '';
    if (selectedNode.blocks.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'color:#64748b;font-size:12px;padding:12px;text-align:center;';
      empty.textContent = `${selectedNode.name}: adicione scripts pelos blocos à esquerda`;
      stackCol.appendChild(empty);
    }

    selectedNode.blocks.forEach((blk, idx) => {
      const def = BLOCK_CATALOG.find((d) => d.type === blk.type) ?? BLOCK_CATALOG[0];
      const row = document.createElement('div');
      row.style.cssText = `
        background:${def.color};color:#fff;border-radius:5px;padding:6px 8px;
        display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;font-weight:600;
        ${blk.type === 'if_distance' ? 'border-left:4px solid #fef08a;' : ''}
      `;
      const lbl = document.createElement('span');
      lbl.textContent = `${idx + 1}. ${getBlockLabel(def)}`;
      row.appendChild(lbl);

      if (def.paramASpec) {
        row.appendChild(
          buildParamControl(def.paramASpec, blk.paramA, (val) => {
            blk.paramA = val;
            codePreview.textContent = compileBlocksToSource(selectedNode.name, selectedNode.blocks);
          }),
        );
      }

      if (def.paramBSpec) {
        row.appendChild(
          buildParamControl(def.paramBSpec, blk.paramB, (val) => {
            blk.paramB = val;
            codePreview.textContent = compileBlocksToSource(selectedNode.name, selectedNode.blocks);
          }),
        );
      }

      const actions = document.createElement('div');
      actions.style.cssText = 'margin-left:auto;display:flex;gap:3px;';
      const up = makeBtn('rgba(0,0,0,0.25)', 'transparent');
      up.textContent = '↑';
      up.style.padding = '1px 5px';
      up.onclick = () => {
        if (idx === 0) return;
        const [item] = selectedNode.blocks.splice(idx, 1);
        selectedNode.blocks.splice(idx - 1, 0, item);
        renderBlocks();
      };
      const del = makeBtn('rgba(0,0,0,0.25)', 'transparent');
      del.textContent = '×';
      del.style.padding = '1px 6px';
      del.onclick = () => {
        selectedNode.blocks.splice(idx, 1);
        renderBlocks();
      };
      actions.append(up, del);
      row.appendChild(actions);
      stackCol.appendChild(row);
    });

    codePreview.textContent = compileBlocksToSource(selectedNode.name, selectedNode.blocks);
  }

  function renderTree(): void {
    treeList.innerHTML = '';
    const getDepth = (n: GameObject): number => {
      let d = 0;
      let cur = n.parent;
      while (cur) {
        d++;
        cur = cur.parent;
      }
      return d;
    };

    for (const node of nodes) {
      const depth = getDepth(node);
      const active = node.id === selectedNode.id;
      const row = document.createElement('div');
      row.style.cssText = `
        display:flex;align-items:center;justify-content:space-between;gap:4px;
        padding:4px 6px 4px ${6 + depth * 12}px;border-radius:4px;cursor:pointer;
        background:${active ? '#3c668e' : 'transparent'};
        color:${active ? '#ffffff' : '#cbd5e1'};font-size:12px;outline:${active ? '2px solid #f4b860' : 'none'};box-shadow:${active ? '0 2px 0 #111722, 0 4px 9px rgba(0,0,0,.28)' : 'none'};
      `;

      const nameSpan = document.createElement('span');
      nameSpan.style.cssText = 'flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;';
      nameSpan.textContent = node.name;
      row.appendChild(nameSpan);

      const icons = document.createElement('div');
      icons.style.cssText = 'display:flex;gap:4px;align-items:center;';

      if (node.blocks.length > 0) {
        const scr = document.createElement('span');
        scr.textContent = 'VS';
        scr.title = 'Scripts';
        scr.style.cssText = 'font-size:10px;font-weight:700;opacity:0.85;';
        scr.onclick = (e) => {
          e.stopPropagation();
          selectObjectById(node.id);
          setActiveWorkspace('blocks');
        };
        icons.appendChild(scr);
      }

      const eye = document.createElement('button');
      eye.type = 'button';
      eye.textContent = node.root.visible ? 'ON' : 'OFF';
      eye.style.cssText = 'background:transparent;border:none;color:inherit;cursor:pointer;font-size:10px;font-weight:700;';
      eye.onclick = (e) => {
        e.stopPropagation();
        node.root.visible = !node.root.visible;
        renderTree();
        if (selectedNode.id === node.id) refreshInspector();
      };
      icons.appendChild(eye);

      row.appendChild(icons);
      row.onclick = () => selectObjectById(node.id);
      treeList.appendChild(row);
    }
  }

  function refreshInspector(): void {
    inspectorBody.innerHTML = '';
    const obj = selectedNode.root;

    const section = (title: string) => {
      const box = document.createElement('div');
      box.style.cssText = 'background:linear-gradient(180deg,#242b37,#191f29);border:2px solid #0b0e14;border-radius:9px;padding:9px;box-shadow:0 3px 0 #0b0e14,0 7px 14px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:7px;';
      const hdr = document.createElement('div');
      hdr.style.cssText = 'font-size:12px;font-weight:800;color:#f4b860;border-bottom:2px solid #3b4658;padding-bottom:6px;letter-spacing:.04em;';
      hdr.textContent = title;
      box.appendChild(hdr);
      inspectorBody.appendChild(box);
      return box;
    };

    // Class inheritance hierarchy & state
    const nodeSec = section(`${t('propNode')}: ${selectedNode.name}`);
    const stateEl = document.createElement('div');
    stateEl.style.cssText = 'font-size:11px;color:#cbd5e1;';
    stateEl.textContent = `Estado: ${selectedNode.state}`;
    nodeSec.append(stateEl);

    if (selectedNode.removable) {
      const delBtn = makeBtn('#7f1d1d', '#b91c1c');
      delBtn.textContent = t('deleteNode');
      delBtn.onclick = () => {
        callbacks.onDeleteNode(selectedNode);
        selectedNode = nodes[1] ?? nodes[0];
        renderTree();
        refreshInspector();
        renderBlocks();
      };
      nodeSec.appendChild(delBtn);
    }

    if (selectedNode instanceof Character) {
      const character = selectedNode;
      const mindSec = section('Mente');
      const mindSelect = document.createElement('select');
      mindSelect.style.cssText = 'width:100%;background:#0e1219;color:#f8fafc;border:1px solid #354054;border-radius:5px;padding:6px;';
      const mindOptions: Array<[string, string]> = [
        ['none', 'Nenhuma'],
        ['player', 'Jogador'],
        ['police', 'Policial'],
        ['civilian', 'Civil'],
        ['spider_bot', 'Vigilante / Patrulha'],
        ['custom_blocks', 'Personalizada (Scripts)'],
      ];
      for (const [value, label] of mindOptions) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        mindSelect.appendChild(option);
      }
      mindSelect.value = character.aiMode;
      mindSelect.onchange = () => {
        character.aiMode = mindSelect.value as AIMode;
        renderTree();
      };
      mindSec.appendChild(mindSelect);

      const bodySec = section('Corpo');
      const bodyInfo = document.createElement('div');
      bodyInfo.style.cssText = 'font-size:11px;color:#cbd5e1;';
      bodyInfo.textContent = character instanceof Person
        ? 'Corpo humano: Cabeça, Braços, Pernas e acessórios. As partes podem ser selecionadas separadamente na hierarquia.'
        : 'Corpo modular: selecione as partes do robô individualmente na hierarquia.';
      bodySec.appendChild(bodyInfo);

      const skinSec = section('Skin');
      const skinSelect = document.createElement('select');
      skinSelect.style.cssText = 'width:100%;background:#0e1219;color:#f8fafc;border:1px solid #354054;border-radius:5px;padding:6px;';
      const skinOptions: Array<[string, string]> = character instanceof Person
        ? SKIN_CATALOG.map((s) => [s.id, `${s.emoji} ${s.nome}`])
        : [['#ffffff', 'Padrão'], ['#b52b32', 'Bot vermelho'], ['#2878c7', 'Bot azul'], ['#303642', 'Bot preto']];
      for (const [value, label] of skinOptions) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        skinSelect.appendChild(option);
      }
      skinSelect.value = character instanceof Person
        ? character.skinId
        : (character.skinPreset.startsWith('#') ? character.skinPreset : '#ffffff');
      skinSelect.onchange = () => {
        if (character instanceof Person) {
          character.setSkinId(skinSelect.value as SkinId);
        } else {
          character.skinPreset = skinSelect.value;
          character.root.traverse((part) => {
            if (part instanceof THREE.Mesh) {
              const materials = Array.isArray(part.material) ? part.material : [part.material];
              for (const material of materials) {
                if ('color' in material && material.color instanceof THREE.Color) material.color.set(skinSelect.value);
              }
            }
          });
        }
      };
      skinSec.appendChild(skinSelect);
    }

    // Transform
    const trSec = section(t('propTransform'));
    const addVec3 = (label: string, getV: () => [number, number, number], setAxis: (i: 0 | 1 | 2, v: number) => void, step = 0.2) => {
      const lbl = document.createElement('div');
      lbl.style.cssText = 'font-size:11px;color:#94a3b8;';
      lbl.textContent = label;
      const row = document.createElement('div');
      row.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;';
      const vals = getV();
      (['X', 'Y', 'Z'] as const).forEach((axis, idx) => {
        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex;align-items:center;background:#0e1219;border:1px solid #354054;border-radius:3px;padding:0 3px;';
        const tag = document.createElement('span');
        tag.textContent = axis;
        tag.style.cssText = `font-size:10px;font-weight:700;margin-right:3px;color:${idx === 0 ? '#f87171' : idx === 1 ? '#4ade80' : '#60a5fa'};`;
        const inp = document.createElement('input');
        inp.type = 'number';
        inp.step = String(step);
        inp.value = vals[idx].toFixed(2);
        inp.style.cssText = 'width:100%;background:transparent;border:none;color:#f8fafc;font-size:11px;padding:3px 0;outline:none;';
        inp.onchange = () => setAxis(idx as 0 | 1 | 2, Number(inp.value) || 0);
        wrap.append(tag, inp);
        row.appendChild(wrap);
      });
      trSec.append(lbl, row);
    };

    addVec3(
      t('propPosition'),
      () => [obj.position.x, obj.position.y, obj.position.z],
      (i, v) => {
        if (i === 0) obj.position.x = v;
        if (i === 1) obj.position.y = v;
        if (i === 2) obj.position.z = v;
      },
      0.25,
    );
    addVec3(
      t('propRotation'),
      () => [
        THREE.MathUtils.radToDeg(obj.rotation.x),
        THREE.MathUtils.radToDeg(obj.rotation.y),
        THREE.MathUtils.radToDeg(obj.rotation.z),
      ],
      (i, v) => {
        const rad = THREE.MathUtils.degToRad(v);
        if (i === 0) obj.rotation.x = rad;
        if (i === 1) obj.rotation.y = rad;
        if (i === 2) obj.rotation.z = rad;
      },
      5,
    );
    addVec3(
      t('propScale'),
      () => [obj.scale.x, obj.scale.y, obj.scale.z],
      (i, v) => {
        const safe = Math.max(0.05, v);
        if (i === 0) obj.scale.x = safe;
        if (i === 1) obj.scale.y = safe;
        if (i === 2) obj.scale.z = safe;
      },
      0.1,
    );

    const visLabel = document.createElement('label');
    visLabel.style.cssText = 'display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;';
    const visCb = document.createElement('input');
    visCb.type = 'checkbox';
    visCb.checked = obj.visible;
    visCb.onchange = () => {
      obj.visible = visCb.checked;
      renderTree();
    };
    visLabel.append(visCb, document.createTextNode(t('propVisible')));
    trSec.appendChild(visLabel);

    // Collision
    if (selectedNode.nodeType !== 'World' && selectedNode.nodeType !== 'Camera3D') {
      const colSec = section(t('propCollision'));
      const cState = selectedNode.collider;

      const makeCheck = (lblText: string, val: boolean, onChange: (b: boolean) => void) => {
        const l = document.createElement('label');
        l.style.cssText = 'display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = val;
        cb.onchange = () => onChange(cb.checked);
        l.append(cb, document.createTextNode(lblText));
        colSec.appendChild(l);
      };
      makeCheck(t('propCollisionEnabled'), cState.enabled, (b) => { cState.enabled = b; });
      makeCheck(t('propClimbable'), cState.climbable, (b) => { cState.climbable = b; });

      const blkRow = document.createElement('div');
      blkRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;font-size:11px;';
      const blkInp = document.createElement('input');
      blkInp.type = 'number';
      blkInp.min = '1';
      blkInp.max = '6';
      blkInp.value = String(cState.blocks);
      blkInp.style.cssText = 'width:60px;background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:2px 4px;';
      blkInp.onchange = () => { cState.blocks = Math.max(1, Number(blkInp.value) || 1); };
      blkRow.append(document.createTextNode(t('propHeightBlocks')), blkInp);
      colSec.appendChild(blkRow);
    }

    // Character / Accessories / AI / HP (Uniform for ALL Person / Bot / Player!)
    if (selectedNode instanceof Character || selectedNode.onColorChange) {
      const entSec = section(t('propCharacter'));

      if (selectedNode instanceof Person) {
        const person = selectedNode;
        const mkChk = (lbl: string, checked: boolean, fn: (v: boolean) => void) => {
          const l = document.createElement('label');
          l.style.cssText = 'display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;';
          const c = document.createElement('input');
          c.type = 'checkbox';
          c.checked = checked;
          c.onchange = () => fn(c.checked);
          l.append(c, document.createTextNode(lbl));
          entSec.appendChild(l);
        };
        mkChk(t('propJacket'), person.hasJacket, (v) => person.setJacket(v));
        mkChk(t('propHat'), person.hasHat, (v) => person.setHat(v));

        const mkSelect = (
          lbl: string,
          opts: Array<[string, string]>,
          val: string,
          onChange: (v: string) => void,
        ) => {
          const r = document.createElement('div');
          r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;';
          const s = document.createElement('select');
          s.style.cssText = 'background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;max-width:145px;';
          for (const [v, txt] of opts) {
            const o = document.createElement('option');
            o.value = v;
            o.textContent = txt;
            s.appendChild(o);
          }
          s.value = val;
          s.onchange = () => onChange(s.value);
          r.append(document.createTextNode(lbl), s);
          entSec.appendChild(r);
        };

        mkSelect('Mente', MIND_CATALOG.map((m) => [m.id, `${m.emoji} ${m.nome}`]), person.mindId, (v) => person.setMindId(v as MindId));
        mkSelect('Jaqueta', JACKET_CATALOG.map((j) => [j.id, `${j.emoji} ${j.nome}`]), person.jacketId, (v) => person.setJacketStyle(v as JacketId));
        mkSelect('Chapéu', HAT_CATALOG.map((h) => [h.id, `${h.emoji} ${h.nome}`]), person.hatId, (v) => person.setHatStyle(v as HatId));
        mkSelect('Cabelo', HAIR_CATALOG.map((h) => [h.id, `${h.emoji} ${h.nome}`]), person.hairId, (v) => person.setHairStyle(v as HairId));
        mkSelect('Cor Cabelo', HAIR_COLORS.map((c) => [c.hex, c.nome]), person.hairColor, (v) => person.setHairColor(v));

        const wRow = document.createElement('div');
        wRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;';
        const wSel = document.createElement('select');
        wSel.style.cssText = 'background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;';
        (['none', 'pistol', 'emp_carbine', 'pulse_shotgun'] as WeaponSlotId[]).forEach((wid) => {
          const o = document.createElement('option');
          o.value = wid;
          o.textContent = wid === 'none' ? 'Sem Arma (Soco)' : wid;
          wSel.appendChild(o);
        });
        wSel.value = person.weapon;
        wSel.onchange = () => person.setWeapon(wSel.value as WeaponSlotId);
        wRow.append(document.createTextNode(t('propWeapon')), wSel);
        entSec.appendChild(wRow);

        const expRow = document.createElement('div');
        expRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;';
        const expSel = document.createElement('select');
        expSel.style.cssText = 'background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;';
        (['normal', 'happy', 'angry', 'surprised', 'wink'] as FaceExpression[]).forEach((ex) => {
          const o = document.createElement('option');
          o.value = ex;
          o.textContent = ex;
          expSel.appendChild(o);
        });
        expSel.value = person.expression;
        expSel.onchange = () => person.setExpression(expSel.value as FaceExpression);
        expRow.append(document.createTextNode('Expressão'), expSel);
        entSec.appendChild(expRow);

        const eyeRow = document.createElement('div');
        eyeRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;font-size:11px;';
        const eyeInp = document.createElement('input');
        eyeInp.type = 'color';
        eyeInp.value = person.eyeColor;
        eyeInp.oninput = () => person.setEyeColor(eyeInp.value);
        eyeRow.append(document.createTextNode('Cor dos Olhos'), eyeInp);
        entSec.appendChild(eyeRow);
      }

      if (selectedNode instanceof Character) {
        const ch = selectedNode;
        const aiRow = document.createElement('div');
        aiRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;';
        const aiSel = document.createElement('select');
        aiSel.style.cssText = 'background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;';
        (['player', 'police', 'civilian', 'spider_bot', 'custom_blocks', 'none'] as AIMode[]).forEach((ai) => {
          const o = document.createElement('option');
          o.value = ai;
          o.textContent = ai;
          aiSel.appendChild(o);
        });
        aiSel.value = ch.aiMode;
        aiSel.onchange = () => {
          const next = aiSel.value as AIMode;
          if (next === 'player' && callbacks.onAssignPlayerAI) {
            callbacks.onAssignPlayerAI(ch);
          } else {
            ch.aiMode = next;
          }
          renderTree();
          refreshInspector();
        };
        aiRow.append(document.createTextNode(t('propAiBehavior')), aiSel);
        entSec.appendChild(aiRow);

        const hpRow = document.createElement('div');
        hpRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;font-size:11px;';
        const hpInp = document.createElement('input');
        hpInp.type = 'number';
        hpInp.value = String(Math.round(ch.hp));
        hpInp.style.cssText = 'width:68px;background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:2px 5px;';
        hpInp.onchange = () => ch.setHp(Number(hpInp.value) || 0);
        hpRow.append(document.createTextNode(t('propHp')), hpInp);
        entSec.appendChild(hpRow);
      }

      if (selectedNode.onColorChange) {
        const cRow = document.createElement('div');
        cRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;font-size:11px;';
        const cInp = document.createElement('input');
        cInp.type = 'color';
        cInp.value = selectedNode.colorHex;
        cInp.oninput = () => {
          selectedNode.colorHex = cInp.value;
          selectedNode.onColorChange?.(cInp.value);
        };
        cRow.append(document.createTextNode(t('propColor')), cInp);
        entSec.appendChild(cRow);
      }
    }
  }

  async function refreshFileList(): Promise<void> {
    fsList.innerHTML = '';
    if (activeProject?.dirHandle) {
      const files: string[] = [];
      try {
        for await (const entry of (activeProject.dirHandle as unknown as AsyncIterable<[string, FileSystemHandle]>)) {
          files.push(entry[0]);
        }
        projectFiles = files.sort();
      } catch {
        projectFiles = activeProject.localFiles ?? [];
      }
    } else {
      try {
        const res = await fetch('/engine-api/files');
        if (res.ok) {
          const data = (await res.json()) as { files: string[] };
          projectFiles = data.files;
        } else {
          projectFiles = ['src/main.ts', 'src/core/GameObjects.ts', 'src/engine/generatedSceneData.ts'];
        }
      } catch {
        projectFiles = ['src/main.ts', 'src/core/GameObjects.ts', 'src/engine/generatedSceneData.ts'];
      }
    }

    for (const f of projectFiles) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = f === activeFilePath;
      const parts = f.split('/');
      const fileName = parts.pop() || f;
      const dirPath = parts.join('/');
      btn.innerHTML = `<div style="font-weight:700;font-size:12px;color:${active ? '#fff' : '#e2e8f0'};">${fileName}</div>${dirPath ? `<div style="font-size:10px;color:${active ? '#dbeafe' : '#94a3b8'};margin-top:1px;">${dirPath}/</div>` : ''}`;
      btn.style.cssText = `
        text-align:left;padding:6px 9px;border:none;border-radius:6px;cursor:pointer;
        background:${active ? '#2d6da3' : '#1b202b'};
        width:100%;white-space:normal;word-break:break-word;line-height:1.3;
      `;
      btn.onclick = () => {
        void loadFileIntoSourceEditor(f);
        setActiveWorkspace('source');
      };
      fsList.appendChild(btn);
    }
  }

  function sourceDraftStorageKey(relPath: string): string {
    const projectId = activeProject?.id ?? 'default';
    return `otv_source_draft_${encodeURIComponent(projectId)}_${encodeURIComponent(relPath)}`;
  }

  async function loadFileIntoSourceEditor(relPath: string): Promise<void> {
    activeFilePath = relPath;
    sourcePathLabel.textContent = relPath;
    void refreshFileList();

    if (activeProject?.dirHandle && !relPath.includes('/')) {
      try {
        const fh = await activeProject.dirHandle.getFileHandle(relPath);
        const file = await fh.getFile();
        sourceTextarea.value = await file.text();
        return;
      } catch {
        // Continue with the portable local draft and development-server fallbacks.
      }
    }

    try {
      const draft = localStorage.getItem(sourceDraftStorageKey(relPath));
      if (draft !== null) {
        sourceTextarea.value = draft;
        return;
      }
    } catch {
      // Storage may be unavailable in private browsing or under quota restrictions.
    }

    try {
      const res = await fetch(`/engine-api/read?path=${encodeURIComponent(relPath)}`);
      if (res.ok) {
        const data = (await res.json()) as { content: string };
        sourceTextarea.value = data.content;
      } else {
        sourceTextarea.value = `// Arquivo indisponível nesta instalação: ${relPath}\n// Abra uma pasta de projeto ou execute o servidor de desenvolvimento para acessar arquivos reais.\n`;
      }
    } catch {
      sourceTextarea.value = `// Arquivo não disponível localmente: ${relPath}\n// Você pode criar e salvar um rascunho neste dispositivo.\n`;
    }
  }

  async function saveCurrentSourceFile(relPath: string, content: string): Promise<void> {
    let saved = false;
    let savedAsDraft = false;

    if (activeProject?.dirHandle && !relPath.includes('/')) {
      try {
        const fh = await activeProject.dirHandle.getFileHandle(relPath, { create: true });
        const writable = await fh.createWritable();
        await writable.write(content);
        await writable.close();
        saved = true;
      } catch {
        saved = false;
      }
    }

    if (!saved) {
      try {
        const res = await fetch('/engine-api/write', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: relPath, content }),
        });
        saved = res.ok;
      } catch {
        saved = false;
      }
    }

    if (!saved) {
      try {
        localStorage.setItem(sourceDraftStorageKey(relPath), content);
        saved = true;
        savedAsDraft = true;
      } catch {
        saved = false;
      }
    }

    if (savedAsDraft) {
      logOutput(`Rascunho salvo neste dispositivo: ${relPath}. Use uma pasta de projeto para gravar o arquivo físico.`);
    } else if (saved) {
      logOutput(`${t('savedDiskNotice')} ${relPath}`);
    } else {
      logOutput(`Não foi possível salvar ${relPath}. Verifique as permissões e o espaço disponível.`);
    }
  }

  function selectObjectById(id: string): void {
    const found = nodes.find((n) => n.id === id);
    if (!found) return;
    selectedNode = found;
    callbacks.onSelectNode(found);
    renderTree();
    refreshInspector();
    renderBlocks();
  }

  function setActiveWorkspace(ws: '3d' | 'blocks' | 'source'): void {
    activeWorkspace = ws;
    const styleWs = (b: HTMLButtonElement, on: boolean) => {
      b.style.background = on ? '#2d6da3' : 'transparent';
      b.style.borderColor = on ? '#478cbf' : 'transparent';
      b.style.color = on ? '#ffffff' : '#94a3b8';
    };
    styleWs(btnWs3D, ws === '3d');
    styleWs(btnWsBlocks, ws === 'blocks');
    styleWs(btnWsSource, ws === 'source');

    if (ws === '3d') {
      viewportToolbar.style.display = 'flex';
      centerWorkspaceOverlay.style.display = 'none';
      bottomContent.insertBefore(blocksWorkspaceMount, outputLogBox);
      blocksWorkspaceMount.style.display = bottomTab === 'blocks' ? 'flex' : 'none';
    } else if (ws === 'blocks') {
      viewportToolbar.style.display = 'none';
      centerWorkspaceOverlay.style.display = 'flex';
      sourceHeader.style.display = 'none';
      sourceTextarea.style.display = 'none';
      fullBlocksHost.style.display = 'flex';
      fullBlocksHost.appendChild(blocksWorkspaceMount);
      blocksWorkspaceMount.style.display = 'flex';
    } else {
      viewportToolbar.style.display = 'none';
      centerWorkspaceOverlay.style.display = 'flex';
      sourceHeader.style.display = 'flex';
      sourceTextarea.style.display = 'block';
      fullBlocksHost.style.display = 'none';
      void loadFileIntoSourceEditor(activeFilePath);
    }
  }

  function syncToolbarStyles(): void {
    const setToolStyle = (b: HTMLButtonElement, tool: GizmoTool) => {
      const on = activeTool === tool;
      b.style.background = on ? '#2d6da3' : '#232934';
      b.style.borderColor = on ? '#60a5fa' : '#3a4354';
    };
    setToolStyle(btnSelectTool, 'select');
    setToolStyle(btnMoveTool, 'move');
    setToolStyle(btnRotateTool, 'rotate');
    setToolStyle(btnScaleTool, 'scale');
    btnSnapTool.style.background = snapEnabled ? '#1e40af' : '#232934';
  }

  const pickTool = (tool: GizmoTool) => {
    activeTool = tool;
    syncToolbarStyles();
    callbacks.onToolChange(activeTool, snapEnabled);
  };
  btnSelectTool.onclick = () => pickTool('select');
  btnMoveTool.onclick = () => pickTool('move');
  btnRotateTool.onclick = () => pickTool('rotate');
  btnScaleTool.onclick = () => pickTool('scale');
  btnSnapTool.onclick = () => {
    snapEnabled = !snapEnabled;
    syncToolbarStyles();
    callbacks.onToolChange(activeTool, snapEnabled);
  };
  btnAddNode.onclick = () => { addNodeModal.style.display = 'flex'; };
  btnTreePlus.onclick = () => { addNodeModal.style.display = 'flex'; };
  btnFsRefresh.onclick = () => { void refreshFileList(); };

  btnWs3D.onclick = () => setActiveWorkspace('3d');
  btnWsBlocks.onclick = () => setActiveWorkspace('blocks');
  btnWsSource.onclick = () => setActiveWorkspace('source');

  btnTabBlocks.onclick = () => {
    bottomTab = 'blocks';
    blocksWorkspaceMount.style.display = 'flex';
    outputLogBox.style.display = 'none';
    if (activeWorkspace === 'blocks') setActiveWorkspace('3d');
  };
  btnTabOutput.onclick = () => {
    bottomTab = 'output';
    blocksWorkspaceMount.style.display = 'none';
    outputLogBox.style.display = 'flex';
  };

  btnPM.onclick = () => callbacks.onBackToProjectManager();
  btnRun.onclick = () => callbacks.onPlayProject();
  btnPause.onclick = () => callbacks.onPausePlay();
  btnStop.onclick = () => callbacks.onStopPlay();
  btnReset.onclick = () => {
    callbacks.onResetScene();
    refreshInspector();
    logOutput('Cena resetada para transformações iniciais.');
  };

  btnReloadFile.onclick = () => { void loadFileIntoSourceEditor(activeFilePath); };
  btnSaveFile.onclick = () => { void saveCurrentSourceFile(activeFilePath, sourceTextarea.value); };

  btnApplySource.onclick = async () => {
    const projectName = activeProject?.name ?? 'Otv IA Arena 3D';
    const payload = nodes.map((n) => ({
      id: n.id,
      name: n.name,
      position: [
        Number(n.root.position.x.toFixed(3)),
        Number(n.root.position.y.toFixed(3)),
        Number(n.root.position.z.toFixed(3)),
      ] as [number, number, number],
      scale: [
        Number(n.root.scale.x.toFixed(3)),
        Number(n.root.scale.y.toFixed(3)),
        Number(n.root.scale.z.toFixed(3)),
      ] as [number, number, number],
      blocks: n.blocks,
    }));
    const fullTs = compileProjectToTypeScript(projectName, payload);
    localStorage.setItem(`otv_scene_backup_${activeProject?.id ?? 'default'}`, JSON.stringify(payload));
    await saveCurrentSourceFile('src/engine/generatedSceneData.ts', fullTs);
    if (activeWorkspace === 'source' && activeFilePath === 'src/engine/generatedSceneData.ts') {
      sourceTextarea.value = fullTs;
    }
    logOutput(t('appliedNotice'));
  };

  function applyTranslations(): void {
    btnPM.textContent = `← ${t('backToPM')}`;
    btnWs3D.textContent = t('ws3d');
    btnWsBlocks.textContent = t('wsScripts');
    btnWsSource.textContent = t('wsSource');
    btnRun.textContent = t('runProject');
    btnPause.textContent = t('pauseScene');
    btnStop.textContent = t('stopProject');
    btnReset.textContent = t('resetScene');
    btnApplySource.textContent = t('applyToSource');
    btnSelectTool.textContent = t('toolSelect');
    btnMoveTool.textContent = t('toolMove');
    btnRotateTool.textContent = t('toolRotate');
    btnScaleTool.textContent = t('toolScale');
    btnSnapTool.textContent = `# ${t('toolSnap')}`;
    btnAddNode.textContent = t('addNodeBtn');
    sceneTitle.textContent = t('sceneTree');
    fsTitle.textContent = t('fileSystem');
    inspHead.textContent = t('inspector');
    btnTabBlocks.textContent = t('blocksTitle');
    btnTabOutput.textContent = t('outputConsole');
    btnSaveFile.textContent = t('saveFileDisk');
    btnReloadFile.textContent = t('reloadFile');
    addNodeTitle.textContent = t('modalAddNodeTitle');
    btnCancelAdd.textContent = t('pmCancel');
    renderPalette();
    refreshInspector();
    renderBlocks();
    syncEditorGraphicsUI();
  }

  onLanguageChange(applyTranslations);
  applyTranslations();
  syncToolbarStyles();
  setActiveWorkspace('3d');

  return {
    root,
    show: (project: EngineProject) => {
      activeProject = project;
      projBadge.textContent = project.name;
      root.style.display = 'block';
      renderTree();
      refreshInspector();
      renderBlocks();
      void refreshFileList();
      callbacks.onSelectNode(selectedNode);
      logOutput(`Projeto aberto na Engine: ${project.name} (${project.path})`);
    },
    hide: () => {
      root.style.display = 'none';
    },
    refreshInspector,
    refreshTree: renderTree,
    selectObjectById,
    setActiveWorkspace,
    logOutput,
    setPlayState: (running: boolean) => {
      isPlayingPreview = running;
      btnRun.style.opacity = isPlayingPreview ? '0.6' : '1';
      btnStop.style.opacity = isPlayingPreview ? '1' : '0.6';
    },
  };
}
