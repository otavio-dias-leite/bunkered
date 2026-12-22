import './style.css';
import {
  BUNKER_PRESETS,
  NPCS,
  defaultAppearanceForNpc,
  getNpcById,
  getRoomById,
  type BunkerBiome,
  type BunkerConfig,
} from './game/bunkeredData';
import {
  BORDER_RADIUS,
  FLOOR_HEIGHT,
  evaluatePerimeterBorder,
  type BunkerCell,
  type CellCoord,
  type CellKind,
} from './game/bunkerGrid';
import { initBunkeredUI } from './game/bunkeredUI';
import {
  buildBunkerWorld,
  buildDestroyedWorld,
  type BunkerWorldHandle,
  type DestroyedWorldHandle,
} from './game/bunkeredWorld';
import { getMindOption, type CharacterAppearance } from './entities/characterCatalog';
import * as THREE from 'three';
import { CameraController } from './camera/cameraController';
import { HDGameRenderer } from './engine/pixelRenderer';
import { createChibiCharacter, type ChibiCharacter } from './entities/createChibiCharacter';
import { ProjectileSystem, type HitTarget } from './entities/projectileSystem';
import { WEAPON_SPECS, type WeaponId } from './entities/weapons';
import { TouchControls } from './input/touchControls';
import { MultiplayerClient, type PlayerNetState } from './net/multiplayerClient';
import {
  BLOCK_HEIGHT,
  MAX_CLIMB_BLOCKS,
  resolvePlayerCollisions,
  type ColliderBody,
} from './physics/collision';
import { stepDynamicBody, type BodyState } from './physics/objectPhysics';
import { createWorld } from './world/createWorld';
import { nearestWrappedCoord, wrapCoord } from './world/wrapWorld';
import {
  Character,
  CivilianPerson,
  GameObject,
  Person,
  PlayerPerson,
  PolicePerson,
  PropObject,
  SpiderBot,
  UIObject,
  type AIMode,
} from './core/GameObjects';
import { createEngineEditorUI, type SpawnableObjectTemplate } from './engine/editorUI';
import { createBlock, executeNodeBlocks } from './engine/blockProgramming';
import { createProjectManagerUI, type EngineProject } from './engine/projectManager';
import { EditorViewportController } from './engine/viewportControls';
import {
  addSmoothCartoonOutline,
  loadArtTexture,
  setGlobalCartoonOutlinesEnabled,
  setGlobalTextureAnisotropy,
} from './render/textureAtlas';
import { onLanguageChange, t } from './engine/i18n';
import {
  getActiveQualityPreset,
  getGraphicsSettings,
  onGraphicsSettingsChange,
  updateGraphicsSettings,
  type GraphicsSettings,
  type QualityPreset,
  type WorldQualityLevel,
} from './engine/graphicsSettings';

// --- DOM HUD ---
const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const hud = document.getElementById('hud') as HTMLDivElement;
const hudTitle = hud.querySelector('.hud-title') as HTMLDivElement;
const btnCamera = document.getElementById('btn-camera') as HTMLButtonElement;
const btnSwitchCharacter = document.getElementById('btn-switch-character') as HTMLButtonElement;
const btnOptions = document.getElementById('btn-options') as HTMLButtonElement;
const btnMenu = document.getElementById('btn-menu') as HTMLButtonElement;
const fpsBadge = document.getElementById('fps-badge') as HTMLDivElement;
const onlineBadge = document.getElementById('online-badge') as HTMLDivElement;
const optionsModal = document.getElementById('options-modal') as HTMLDivElement;
const btnOptionsClose = document.getElementById('btn-options-close') as HTMLButtonElement;
const selWorldQuality = document.getElementById('sel-world-quality') as HTMLSelectElement;
const chkRealisticLighting = document.getElementById('chk-realistic-lighting') as HTMLInputElement;
const optTitle = document.getElementById('opt-title') as HTMLSpanElement;
const optQualityLbl = document.getElementById('opt-quality-lbl') as HTMLSpanElement;
const optLightingLbl = document.getElementById('opt-lighting-lbl') as HTMLSpanElement;
const crosshair = document.getElementById('crosshair') as HTMLDivElement;
const hpFill = document.getElementById('hp-fill') as HTMLDivElement;
const hpText = document.getElementById('hp-text') as HTMLSpanElement;
const staminaFill = document.getElementById('stamina-fill') as HTMLDivElement;
const staminaText = document.getElementById('stamina-text') as HTMLSpanElement;
const btnInventory = document.getElementById('btn-inventory') as HTMLButtonElement;
const inventoryModal = document.getElementById('inventory-modal') as HTMLDivElement;
const btnInventoryClose = document.getElementById('btn-inventory-close') as HTMLButtonElement;
const inventoryGrid = document.getElementById('inventory-grid') as HTMLDivElement;
const inventoryJacket = document.getElementById('inventory-jacket') as HTMLButtonElement;
const inventoryHat = document.getElementById('inventory-hat') as HTMLButtonElement;
const inventoryJacketState = document.getElementById('inventory-jacket-state') as HTMLElement;
const inventoryHatState = document.getElementById('inventory-hat-state') as HTMLElement;

// --- Cena, Câmera, Mundo e Projéteis ---
const gameRenderer = new HDGameRenderer(canvas);
const scene = new THREE.Scene();
const cameraController = new CameraController(56, 'emp_carbine');

const world = createWorld(scene);
const projectileSystem = new ProjectileSystem(scene);
const viewportControls = new EditorViewportController(scene);

let activePreset = getActiveQualityPreset();
let activeRenderDistSq = activePreset.renderDistance * activePreset.renderDistance;

function syncHudOptionsLabels(settings: GraphicsSettings): void {
  optTitle.textContent = t('options').toUpperCase();
  optQualityLbl.textContent = `${t('graphicsQuality')}:`;
  optLightingLbl.textContent = `${t('realisticLighting')}:`;
  const qMap: Record<WorldQualityLevel, string> = {
    ultra_low: 'qualUltraLow',
    low: 'qualLow',
    medium: 'qualMedium',
    high: 'qualHigh',
    ultra_high: 'qualUltraHigh',
  };
  Array.from(selWorldQuality.options).forEach((o) => {
    o.textContent = t(qMap[o.value as WorldQualityLevel]);
  });
  selWorldQuality.value = settings.quality;
  chkRealisticLighting.checked = settings.realisticLighting;
}

function applyGraphicsPipeline(settings: GraphicsSettings, preset: QualityPreset): void {
  activePreset = preset;
  activeRenderDistSq = preset.renderDistance * preset.renderDistance;
  gameRenderer.applySettings(settings, preset);
  world.applySettings(settings, preset);
  cameraController.setRenderDistance(preset.renderDistance);
  viewportControls.camera.far = Math.max(28, preset.renderDistance + 12);
  viewportControls.camera.updateProjectionMatrix();
  setGlobalCartoonOutlinesEnabled(preset.outlinesEnabled);
  setGlobalTextureAnisotropy(preset.maxAnisotropy);
  syncHudOptionsLabels(settings);
}

applyGraphicsPipeline(getGraphicsSettings(), activePreset);
onGraphicsSettingsChange(applyGraphicsPipeline);

selWorldQuality.addEventListener('change', () => {
  updateGraphicsSettings({ quality: selWorldQuality.value as WorldQualityLevel });
});
chkRealisticLighting.addEventListener('change', () => {
  updateGraphicsSettings({ realisticLighting: chkRealisticLighting.checked });
});

function toggleOptionsModal(force?: boolean): void {
  const isOpen = !optionsModal.classList.contains('hidden');
  const next = force ?? !isOpen;
  optionsModal.classList.toggle('hidden', !next);
  if (next) {
    isFiring = false;
    setAimingState(false);
    syncHudOptionsLabels(getGraphicsSettings());
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  } else if (isPlaying) {
    canvas.requestPointerLock?.();
  }
}

btnOptions.addEventListener('click', () => toggleOptionsModal());
btnOptionsClose.addEventListener('click', () => toggleOptionsModal(false));

// --- Hierarquia OOP (Objeto -> Personagem -> Pessoa / Bot) ---
const worldObj = new GameObject('world', 'World', 'World', scene);
const playerNode = new PlayerPerson('player', 'Player', 'emp_carbine');
playerNode.root.position.set(0, 0, 4);
playerNode.homePos.set(0, 0, 4);
playerNode.blocks = [createBlock('on_process')];

const policeNode = new PolicePerson('police', 'Policial', 'pistol');
policeNode.root.position.set(-2.5, 0, -3.5);
policeNode.homePos.set(-2.5, 0, -3.5);
policeNode.blocks = [
  createBlock('on_process'),
  createBlock('if_distance', 'spider_robot', '18'),
  createBlock('look_at', 'spider_robot'),
  createBlock('shoot', 'spider_robot', '7'),
];

const civilianNode = new CivilianPerson('civilian', 'Civil', 'none');
civilianNode.root.position.set(2.5, 0, -3.0);
civilianNode.homePos.set(2.5, 0, -3.0);
civilianNode.blocks = [createBlock('on_ready'), createBlock('look_at', 'player')];

const spiderNode = new SpiderBot('spider_robot', 'SpiderBot');
spiderNode.root.position.set(5.5, 0, -5.5);
spiderNode.blocks = [
  createBlock('on_process'),
  createBlock('move_toward', 'player', '3.0'),
  createBlock('shoot', 'player', '6'),
];

const cameraNode = new GameObject('camera', 'Camera3D', 'Camera3D', cameraController.camera);
const hudNode = new UIObject('hud_ui', 'HUD (UI)', hud);

// Camera3D e HUD são objetos filhos dentro do Player
playerNode.addChild(cameraNode);
playerNode.addChild(hudNode);

// A Camera3D pertence fisicamente ao Personagem ativo, não fica solta na Cena.
function attachCameraToPerson(person: Person): void {
  const camera = cameraController.camera;
  if (camera.parent === person.root) return;

  camera.updateWorldMatrix(true, false);
  const worldPosition = camera.getWorldPosition(new THREE.Vector3());
  const worldQuaternion = camera.getWorldQuaternion(new THREE.Quaternion());

  camera.removeFromParent();
  person.root.add(camera);
  person.root.updateWorldMatrix(true, false);
  camera.position.copy(person.root.worldToLocal(worldPosition));

  const parentWorldQuaternion = person.root.getWorldQuaternion(new THREE.Quaternion());
  camera.quaternion.copy(parentWorldQuaternion.invert().multiply(worldQuaternion));
  camera.updateMatrixWorld(true);

  if (cameraNode.parent && cameraNode.parent !== person) {
    cameraNode.parent.removeChild(cameraNode);
  }
  if (cameraNode.parent !== person) person.addChild(cameraNode);
}

attachCameraToPerson(playerNode);

// Cena inicial vazia: personagens e bots só são adicionados quando o usuário os cria.

function collectHierarchy(node: GameObject, out: GameObject[] = []): GameObject[] {
  out.push(node);
  for (const ch of node.children) {
    collectHierarchy(ch, out);
  }
  return out;
}

const engineNodes: GameObject[] = [worldObj];

// Helper: retorna o Personagem controlado atualmente pelo jogador (IA === 'player')
function getControlledPerson(): Person {
  const found = engineNodes.find(
    (n): n is Person => n instanceof Person && n.aiMode === 'player',
  );
  return found ?? playerNode;
}

function getControlledSpiderBot(): SpiderBot | null {
  return engineNodes.find((node): node is SpiderBot => node instanceof SpiderBot && node.aiMode === 'player' && node.root.visible) ?? null;
}

function moveAICharacter(person: Person, dx: number, dz: number, speed: number, dt: number): void {
  const distance = Math.hypot(dx, dz);
  if (distance < 0.001) return;
  const dirX = dx / distance, dirZ = dz / distance;
  if (person.isGrounded) {
    const floorY = world.getGroundHeightAt(person.root.position.x, person.root.position.z);
    const aheadX = person.root.position.x + dirX * 0.82;
    const aheadZ = person.root.position.z + dirZ * 0.82;
    const aheadFloor = world.getGroundHeightAt(aheadX, aheadZ);
    let shouldJump = aheadFloor > floorY + 0.22 && aheadFloor - floorY <= 1.8;
    if (!shouldJump) {
      for (const obstacle of engineNodes) {
        if (obstacle === person || !obstacle.collider.enabled || !obstacle.collider.climbable || !obstacle.root.visible) continue;
        const ox = obstacle.root.position.x - aheadX, oz = obstacle.root.position.z - aheadZ;
        const topY = obstacle.root.position.y + obstacle.collider.blocks * BLOCK_HEIGHT;
        const rise = topY - person.root.position.y;
        if (Math.hypot(ox, oz) < obstacle.collider.radius + 0.42 && rise > 0.22 && rise <= 1.8) { shouldJump = true; break; }
      }
    }
    if (shouldJump) { person.vy = 8.0; person.isGrounded = false; }
  }
  person.root.position.x += dirX * speed * dt;
  person.root.position.z += dirZ * speed * dt;
}

function getSwitchablePersons(active: Person): Person[] {
  if (bunker) {
    // Rodízio: começa no membro seguinte ao ativo
    const i = bunker.crew.indexOf(active);
    return [...bunker.crew.slice(i + 1), ...bunker.crew.slice(0, i)];
  }
  return engineNodes.filter(
    (node): node is Person => node instanceof Person && node !== active && node.root.visible &&
      (node === playerNode || node.aiMode === 'companion' || node.aiMode === 'civilian'),
  );
}

let _hudHp = -1;
let _hudStamina = -1;

function syncCharacterHud(person: Person): void {
  syncInventoryEquipment(person);
  syncInventorySlots(person);
  if (person.weapon !== 'none') cameraController.setWeapon(person.weapon);
  const hpNow = Math.round(person.hp), stNow = Math.round(person.stamina);
  _hudHp = hpNow; _hudStamina = stNow;
  hpFill.style.width = `${hpNow}%`; hpText.textContent = String(hpNow);
  staminaFill.style.width = `${stNow}%`; staminaText.textContent = String(stNow);
}

function switchControlledPerson(target?: Person): void {
  if (!isPlaying) return;
  const current = getControlledPerson();
  const activeSpider = getControlledSpiderBot();
  const next = target ?? getSwitchablePersons(current)[0];
  if (!next) return;
  if (activeSpider) activeSpider.aiMode = 'spider_bot';
  // No bunker cada um fica onde está e ninguém ganha arma
  current.aiMode = bunker ? 'civilian' : 'companion';
  current.rig.setAiming(false);
  current.rig.setBodyVisible(true);
  if (!bunker && !current.hasEquippedWeapon()) current.setWeapon('emp_carbine');
  next.aiMode = 'player';
  attachCameraToPerson(next);
  next.rig.setAiming(false);
  next.rig.setBodyVisible(cameraController.mode === 'third_person');
  next.targetYaw = next.root.rotation.y;
  cameraController.yaw = next.root.rotation.y - Math.PI;
  cameraController.setAiming(false);
  isAiming = false; isFiring = false;
  crosshair.classList.remove('aiming');
  syncCharacterHud(next);
  if (bunker) {
    bunkeredUI.setActiveCrew(next.id.slice('bk_'.length));
  }
  btnSwitchCharacter.textContent = `TROCAR: ${next.name.toUpperCase()}`;
  if (!bunker && document.pointerLockElement !== canvas) canvas.requestPointerLock?.();
}

// --- Estado global de execução / simulação ---
let appMode: 'project_manager' | 'editor' | 'play' = 'project_manager';
let launchedFromEditor = false;
let currentProject: EngineProject | null = null;
let isPlaying = false;
let isFiring = false;
let isAiming = false;
let staminaRegenDelay = 0;
let attachedCollider: ColliderBody | null = null;
let carriedObject: { obj: GameObject; baseY: number } | null = null;
let attachOffsetX = 0;
let attachOffsetZ = 0;
let customNodeSeq = 1;

const keys = new Set<string>();
const tmpMuzzle = new THREE.Vector3();
const tmpCamDir = new THREE.Vector3();
const tmpAimPoint = new THREE.Vector3();
const tmpShotDir = new THREE.Vector3();
const targetCenterCache = new Map<string, THREE.Vector3>();
const hitTargetMap = new Map<string, HitTarget>();

// --- Multiplayer LAN ---
interface RemotePeer {
  character: ChibiCharacter;
  targetPos: THREE.Vector3;
  targetRotY: number;
  weapon: WeaponId;
  aiming: boolean;
  aimPitch: number;
  moving: boolean;
  sprinting: boolean;
  grounded: boolean;
}
const remotePeers = new Map<string, RemotePeer>();

const multiplayer = new MultiplayerClient({
  onPeerJoin: (id) => {
    const ch = createChibiCharacter({ variant: 'player', initialWeapon: 'emp_carbine' });
    ch.root.position.set(0, 0, 6);
    scene.add(ch.root);
    remotePeers.set(id, {
      character: ch,
      targetPos: new THREE.Vector3(0, 0, 6),
      targetRotY: Math.PI,
      weapon: 'emp_carbine',
      aiming: false,
      aimPitch: 0,
      moving: false,
      sprinting: false,
      grounded: true,
    });
  },
  onPeerLeave: (id) => {
    const peer = remotePeers.get(id);
    if (peer) {
      scene.remove(peer.character.root);
      remotePeers.delete(id);
    }
  },
  onPeerState: (id, st: PlayerNetState) => {
    const peer = remotePeers.get(id);
    if (!peer) return;
    peer.targetPos.set(st.x, st.y, st.z);
    peer.targetRotY = st.rotY;
    if (peer.weapon !== st.weapon) {
      peer.weapon = st.weapon;
      peer.character.setWeapon(st.weapon);
    }
    peer.aiming = st.aiming;
    peer.aimPitch = st.aimPitch;
    peer.moving = st.moving;
    peer.sprinting = st.sprinting;
    peer.grounded = st.grounded;
  },
  onPeerShot: (id, shot) => {
    const peer = remotePeers.get(id);
    if (peer) peer.character.triggerRecoil(0.18);
    projectileSystem.spawnShot(
      new THREE.Vector3(...shot.origin),
      new THREE.Vector3(...shot.dir),
      shot.pellets,
      shot.spread,
      shot.speed,
      shot.color,
      shot.damage,
    );
  },
  onSpiderSync: (st) => {
    if (multiplayer.isHost()) return;
    spiderNode.root.position.set(st.x, 0, st.z);
    spiderNode.root.rotation.y = st.rotY;
    spiderNode.setHp(st.hp);
    spiderNode.robot.isAlive = st.isAlive;
  },
  onCountChange: (total) => {
    onlineBadge.textContent = total === 1 ? 'ONLINE: 1 JOGADOR' : `ONLINE: ${total} JOGADORES`;
  },
});
if (window.location.port === '5173') {
  multiplayer.connect();
} else {
  onlineBadge.textContent = 'MODO LOCAL';
}

// --- Touch Controls (Mobile) ---
const touchControls = new TouchControls(
  document.getElementById('touch-layer') as HTMLElement,
  document.getElementById('joy-base') as HTMLElement,
  document.getElementById('joy-stick') as HTMLElement,
  document.getElementById('touch-look-zone') as HTMLElement,
  document.getElementById('tbtn-fire') as HTMLElement,
  document.getElementById('tbtn-aim') as HTMLElement,
  document.getElementById('tbtn-jump') as HTMLElement,
  document.getElementById('tbtn-cam') as HTMLElement,
  {
    onLookDelta: (dx, dy) => {
      if (isPlaying) cameraController.addLookDelta(dx, dy);
    },
    onZoomDelta: (deltaY) => {
      if (!isPlaying) return;
      const { modeChanged, mode } = cameraController.addZoomDelta(deltaY);
      if (modeChanged) {
        syncDirectionOnModeSwitch(mode);
        getControlledPerson().rig.setBodyVisible(mode === 'third_person');
        updateCameraButtonLabel();
      }
    },
    onJump: () => {
      const spider = getControlledSpiderBot();
      if (isPlaying && spider) {
        if (spider.isGrounded) { spider.vy = 7.4; spider.isGrounded = false; }
        return;
      }
      const active = getControlledPerson();
      if (isPlaying && active.isGrounded && active.stamina >= 8) {
        active.vy = 8.2; active.isGrounded = false;
        active.stamina = Math.max(0, active.stamina - 12); staminaRegenDelay = 0.55;
      }
    },
    onCycleCamera: () => {
      if (isPlaying) toggleCameraMode();
    },
  },
);

// --- Gerenciador de Projetos & Editor Engine ---
function applyProjectTemplate(proj: EngineProject): void {
  currentProject = proj;
  if (proj.template === 'blank' || proj.template === 'sandbox') {
    spiderNode.root.visible = false;
    spiderNode.robot.hasCollision = false;
    spiderNode.aiMode = 'none';
    policeNode.root.visible = false;
    civilianNode.root.visible = false;
  } else if (proj.template === 'combat') {
    spiderNode.root.visible = true;
    spiderNode.setHp(spiderNode.maxHp);
    spiderNode.aiMode = 'spider_bot';
    policeNode.root.visible = true;
    policeNode.aiMode = 'police';
    civilianNode.root.visible = false;
  } else {
    spiderNode.root.visible = true;
    spiderNode.setHp(spiderNode.maxHp);
    spiderNode.aiMode = 'spider_bot';
    policeNode.root.visible = true;
    policeNode.aiMode = 'police';
    civilianNode.root.visible = true;
    civilianNode.aiMode = 'civilian';
  }
}

function enterPlayMode(fromEditor: boolean): void {
  setInventoryOpen(false);
  launchedFromEditor = fromEditor;
  appMode = 'play';
  isPlaying = true;
  optionsModal.classList.add('hidden');
  viewportControls.setVisible(false);
  projectManager.hide();
  engineEditor.hide();
  engineEditor.setPlayState(true);
  hud.classList.remove('hidden');
  hudTitle.textContent = bunker ? bunker.config.name.toUpperCase() : 'OTV IA GAME ENGINE';
  btnMenu.textContent = fromEditor ? 'ENGINE' : t('hudMenu');
  const active = getControlledPerson();
  active.rig.setBodyVisible(cameraController.mode === 'third_person');
  if (!bunker) canvas.requestPointerLock?.();
}

function exitPlayMode(): void {
  setInventoryOpen(false);
  isPlaying = false;
  isFiring = false;
  setAimingState(false);
  optionsModal.classList.add('hidden');
  hud.classList.add('hidden');
  hudTitle.textContent = 'OTV IA GAME ENGINE';
  engineEditor.setPlayState(false);
  for (const n of engineNodes) {
    if (n instanceof Person) n.rig.setBodyVisible(true);
    if (n.root.userData.cullHidden) {
      n.root.visible = true;
      n.root.userData.cullHidden = false;
    }
  }
  if (document.pointerLockElement === canvas) {
    document.exitPointerLock();
  }
  if (bunker) {
    bunkeredUI.saveCurrentConfig();
    stopBunker();
    appMode = 'project_manager';
    bunkeredUI.showMenu();
    startMenuShowcase();
    return;
  }
  if (launchedFromEditor && currentProject) {
    appMode = 'editor';
    viewportControls.setVisible(true);
    engineEditor.show(currentProject);
  } else {
    appMode = 'project_manager';
    viewportControls.setVisible(false);
    projectManager.show();
  }
}

const projectManager = createProjectManagerUI({
  onOpenProjectEngine: (proj) => {
    applyProjectTemplate(proj);
    appMode = 'editor';
    isPlaying = false;
    launchedFromEditor = true;
    projectManager.hide();
    hud.classList.add('hidden');
    viewportControls.setVisible(true);
    engineEditor.show(proj);
  },
  onRunProject: (proj) => {
    applyProjectTemplate(proj);
    enterPlayMode(false);
  },
});
document.body.appendChild(projectManager.root);

const engineEditor = createEngineEditorUI(engineNodes, {
  onBackToProjectManager: () => {
    appMode = 'project_manager';
    isPlaying = false;
    viewportControls.setVisible(false);
    engineEditor.hide();
    hud.classList.add('hidden');
    projectManager.show();
  },
  onPlayProject: () => enterPlayMode(true),
  onPausePlay: () => {
    isPlaying = !isPlaying;
    engineEditor.logOutput(isPlaying ? 'Simulação retomada.' : 'Simulação pausada.');
  },
  onStopPlay: () => exitPlayMode(),
  onResetScene: () => {
    for (const node of [...engineNodes]) {
      if (node !== worldObj && node.removable) {
        worldObj.removeChild(node);
        scene.remove(node.root);
        const index = engineNodes.indexOf(node);
        if (index >= 0) engineNodes.splice(index, 1);
      }
    }
    if (currentProject) applyProjectTemplate(currentProject);
  },
  onSelectNode: (node) => {
    viewportControls.setSelectedObject(node.root);
  },
  onToolChange: (tool, snap) => {
    viewportControls.tool = tool;
    viewportControls.snapEnabled = snap;
  },
  onAssignPlayerAI: (targetChar) => {
    for (const n of engineNodes) {
      if (n instanceof Character && n !== targetChar && n.aiMode === 'player') {
        n.aiMode = n instanceof Person ? 'companion' : n instanceof SpiderBot ? 'spider_bot' : 'civilian';
      }
    }
    targetChar.aiMode = 'player';
  },
  onImportModel: (name, modelRoot) => {
    const idx = customNodeSeq++;
    modelRoot.position.set(0, 0, 0);
    scene.add(modelRoot);
    const node = new PropObject(`import_${idx}`, name, 'Prop3D', modelRoot, 2, true);
    node.blocks = [createBlock('on_ready')];
    worldObj.addChild(node);
    engineNodes.push(...collectHierarchy(node));
    return node;
  },
  onSpawnObject: (tpl: SpawnableObjectTemplate, parentNode?: GameObject) => {
    const idx = customNodeSeq++;
    const targetParent = parentNode && parentNode.nodeType !== 'World' ? parentNode : worldObj;
    const attachNode = (node: GameObject): void => {
      targetParent.addChild(node);
      if (targetParent === worldObj) scene.add(node.root);
      else { targetParent.root.add(node.root); node.root.position.set(0, 0, 0); }
    };
    if (tpl.startsWith('block_')) {
      const blockKind = tpl.slice('block_'.length);
      const blockColors: Record<string, string> = {
        grass: '#6e9f45', dirt: '#8b5a36', stone: '#858b93', sand: '#d6bd78',
        snow: '#e7f2ff', wood: '#8a5835', metal: '#697887',
        leaves: '#477b3d', glass: '#9bd8df', brick: '#a6533d', gravel: '#77736b', obsidian: '#29243f',
      };
      const material = new THREE.MeshStandardMaterial({
        color: blockColors[blockKind] ?? '#8b929c',
        roughness: blockKind === 'glass' ? 0.18 : 0.88,
        metalness: blockKind === 'metal' ? 0.62 : 0,
        transparent: blockKind === 'glass',
        opacity: blockKind === 'glass' ? 0.42 : 1,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), material);
      mesh.castShadow = true; mesh.receiveShadow = true;
      const blockRoot = new THREE.Group();
      blockRoot.add(mesh);
      blockRoot.position.set((Math.random() - 0.5) * 3, 0.3, (Math.random() - 0.5) * 3);
      scene.add(blockRoot);
      const blockNode = new PropObject(`block_${idx}`, `Bloco_${blockKind}_${idx}`, 'Prop3D', blockRoot, 1, true);
      blockNode.onColorChange = (hex) => material.color.set(hex);
      attachNode(blockNode);
      engineNodes.push(...collectHierarchy(blockNode));
      return blockNode;
    }
    if (tpl.startsWith('terrain_')) {
      const rawStyle = tpl.slice('terrain_'.length);
      const style: BunkerBiome =
        rawStyle === 'sand' ? 'desert' : rawStyle === 'stone' ? 'ship' : rawStyle === 'snow' ? 'snow' : 'grass';
      world.setTerrainStyle(style);
      world.setTerrainEnabled(true);
      const existingTerrain = engineNodes.find((node) => node.nodeType === 'Terrain3D');
      if (existingTerrain) {
        existingTerrain.name = `Terreno (${style})`;
        return existingTerrain;
      }
      const terrainRoot = new THREE.Group();
      const terrainNode = new GameObject(`terrain_${idx}`, `Terreno (${style})`, 'Terrain3D', terrainRoot);
      terrainNode.removable = true;
      terrainNode.collider.enabled = false;
      const layerNames = ['Fundação', 'Rocha', 'Terra', 'Superfície'];
      world.terrainInsts.forEach((layerMesh, layerIndex) => {
        terrainRoot.add(layerMesh);
        const layerNode = new GameObject(`terrain_layer_${idx}_${layerIndex}`, `Camada ${layerNames[layerIndex]}`, 'Part3D', layerMesh);
        layerNode.collider.enabled = false;
        terrainNode.addChild(layerNode);
      });
      attachNode(terrainNode);
      engineNodes.push(...collectHierarchy(terrainNode));
      return terrainNode;
    }
    if (tpl === 'box' || tpl === 'sphere' || tpl === 'cylinder') {
      const geo =
        tpl === 'box'
          ? new THREE.BoxGeometry(1.1, 1.1, 1.1)
          : tpl === 'sphere'
            ? new THREE.SphereGeometry(0.65, 24, 18)
            : new THREE.CylinderGeometry(0.55, 0.55, 1.5, 20);
      const mat = new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.55 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      addSmoothCartoonOutline(mesh, 0.02);
      const objectRoot = new THREE.Group();
      objectRoot.add(mesh);
      objectRoot.position.set(
        (Math.random() - 0.5) * 4,
        tpl === 'cylinder' ? 0.75 : 0.55,
        (Math.random() - 0.5) * 4,
      );
      scene.add(objectRoot);
      const node = new PropObject(
        `mesh_${idx}`,
        `${tpl === 'box' ? 'Box' : tpl === 'sphere' ? 'Sphere' : 'Cylinder'}_${idx}`,
        'Prop3D',
        objectRoot,
        tpl === 'cylinder' ? 3 : 2,
        true,
      );
      node.blocks = [createBlock('on_ready')];
      node.onColorChange = (hex) => { mat.color.set(hex); };
      attachNode(node);
      engineNodes.push(...collectHierarchy(node));
      return node;
    }

    if (tpl === 'light') {
      const light = new THREE.PointLight('#ffe082', 4, 18);
      light.position.set(0, 3.2, 0);
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 12, 10),
        new THREE.MeshBasicMaterial({ color: '#ffe082' }),
      );
      light.add(bulb);
      scene.add(light);
      const node = new PropObject(`light_${idx}`, `PointLight_${idx}`, 'PointLight3D', light, 1, false);
      node.colorHex = '#ffe082';
      node.onColorChange = (hex) => {
        light.color.set(hex);
        bulb.material.color.set(hex);
      };
      worldObj.addChild(node);
      engineNodes.push(node);
      return node;
    }

    if (tpl === 'npc' || tpl === 'civilian' || tpl === 'police') {
      const npcNode = tpl === 'police'
        ? new PolicePerson(`police_${idx}`, `Policial_${idx}`, 'pistol')
        : new CivilianPerson(`civilian_${idx}`, `Civil_${idx}`, 'none');
      npcNode.removable = true;
      npcNode.root.position.set((Math.random() - 0.5) * 5, 0, -2);
      npcNode.homePos.copy(npcNode.root.position);
      npcNode.blocks = [createBlock('on_process'), createBlock('look_at', 'player')];
      scene.add(npcNode.root);
      attachNode(npcNode);
      engineNodes.push(...collectHierarchy(npcNode));
      return npcNode;
    }

    if (tpl === 'spider') {
      const botNode = new SpiderBot(`spider_${idx}`, `SpiderBot_${idx}`);
      botNode.removable = true;
      botNode.root.position.set((Math.random() - 0.5) * 6, 0, -6);
      botNode.blocks = [createBlock('on_process'), createBlock('move_toward', 'player', '2.5')];
      scene.add(botNode.root);
      attachNode(botNode);
      engineNodes.push(...collectHierarchy(botNode));
      return botNode;
    }
    return null;
  },
  onDeleteNode: (node) => {
    const descendants = collectHierarchy(node);
    for (const child of descendants) {
      const childIndex = engineNodes.findIndex((n) => n.id === child.id);
      if (childIndex !== -1) engineNodes.splice(childIndex, 1);
    }
    if (node.parent) node.parent.removeChild(node);
    node.root.parent?.remove(node.root);
  },
});
document.body.appendChild(engineEditor.root);

onLanguageChange(() => {
  syncHudOptionsLabels(getGraphicsSettings());
  if (appMode === 'play') {
    btnMenu.textContent = launchedFromEditor ? 'ENGINE' : t('hudMenu');
  }
});

// --- Bunkered: jogo completo 3D montado sobre a engine ---
// --- Bunkered: 3D Underground Bunker, Perimeter Borders, Hostiles & Destroyed World ---
interface BunkerNpcBrain {
  npcId: string;
  waypoints: THREE.Vector3[];
  state: 'walking' | 'working';
  stateTimer: number;
}

interface BunkerRuntime {
  config: BunkerConfig;
  worldHandle: BunkerWorldHandle;
  crew: Person[];
  brains: Map<string, BunkerNpcBrain>;
  hostiles: Person[];
  hostileSpawnTimer: number;
  zone: 'bunker' | 'wasteland';
  destroyedWorld: DestroyedWorldHandle | null;
  wastelandSpiders: SpiderBot[];
  resourceTimer: number;
  dayTimer: number;
  interactCooldown: number;
  exitDeclinedCooldown: number;
  lastPrompt: string | null;
  lastElevVisible: boolean;
}

interface MenuShowcaseState {
  biome: BunkerBiome;
  worldHandle: BunkerWorldHandle;
  actors: Array<{ rig: ChibiCharacter; angle: number; radius: number; speed: number; centerZ: number }>;
}

interface BuilderPreviewState {
  active: boolean;
  mode: 'wizard' | 'live' | 'off';
  level: number;
  tool: CellKind | 'erase';
  wizardWorld: BunkerWorldHandle | null;
  yaw: number;
  pitch: number;
  distance: number;
}

let bunker: BunkerRuntime | null = null;
let menuShowcase: MenuShowcaseState | null = null;
const builderPreview: BuilderPreviewState = {
  active: false,
  mode: 'off',
  level: -1,
  tool: 'dormitorio',
  wizardWorld: null,
  yaw: 0.65,
  pitch: 0.62,
  distance: 17.5,
};
let builderDragging = false;
let builderDragMoved = false;
let builderDownX = 0;
let builderDownY = 0;
const _builderRaycaster = new THREE.Raycaster();
const _builderPointer = new THREE.Vector2();

function stopMenuShowcase(): void {
  if (!menuShowcase) return;
  scene.remove(menuShowcase.worldHandle.group);
  menuShowcase.worldHandle.dispose();
  for (const actor of menuShowcase.actors) {
    scene.remove(actor.rig.root);
  }
  menuShowcase = null;
}

function clearWizardPreviewWorld(): void {
  if (!builderPreview.wizardWorld) return;
  scene.remove(builderPreview.wizardWorld.group);
  builderPreview.wizardWorld.dispose();
  builderPreview.wizardWorld = null;
}

function startMenuShowcase(showcaseBiome: BunkerBiome = 'desert'): void {
  stopMenuShowcase();
  clearWizardPreviewWorld();
  if (bunker || appMode !== 'project_manager') return;

  world.setTerrainStyle(showcaseBiome);
  world.setTerrainEnabled(true);
  world.setGroundCutaway('shaft');
  world.setFogMode('bunker');

  const demoConfig: BunkerConfig = {
    slot: 1,
    name: 'BUNKERED',
    biome: showcaseBiome,
    mode: 'local',
    crew: ['policial', 'engenheira', 'medico'],
    cells: BUNKER_PRESETS[0].cells.map((c) => ({ ...c })),
    appearances: {},
    resources: { moedas: 350, comida: 100, energia: 100, moral: 85, dia: 1 },
  };
  const worldHandle = buildBunkerWorld(demoConfig);
  scene.add(worldHandle.group);

  const sampleIds = ['policial', 'cozinheiro', 'botanico', 'engenheira'];
  const actors = sampleIds.map((id, i) => {
    const npc = getNpcById(id) ?? NPCS[i];
    const rig = createChibiCharacter({ variant: npc.visual, initialWeapon: 'none', appearance: npc.appearance });
    rig.root.position.set(0, 0.05, 5.2);
    scene.add(rig.root);
    return {
      rig,
      angle: (i / sampleIds.length) * Math.PI * 2,
      radius: 4.5 + (i % 2) * 1.4,
      speed: 0.35 + i * 0.05,
      centerZ: 1.5,
    };
  });

  menuShowcase = { biome: showcaseBiome, worldHandle, actors };
  cameraController.setMode('third_person');
  cameraController.distance = 12.5;
  cameraController.pitch = -0.32;
  document.body.dataset.state = 'menu';
  document.body.dataset.zone = 'bunker';
}

function updateMenuShowcase(time: number, dt: number): void {
  if (!menuShowcase) return;
  menuShowcase.worldHandle.update(time, dt);
  for (const actor of menuShowcase.actors) {
    actor.angle += dt * actor.speed;
    const x = Math.cos(actor.angle) * actor.radius;
    const z = actor.centerZ + Math.sin(actor.angle) * (actor.radius * 0.72);
    const dx = -Math.sin(actor.angle) * actor.radius;
    const dz = Math.cos(actor.angle) * (actor.radius * 0.72);
    actor.rig.root.position.x = x;
    actor.rig.root.position.z = z;
    actor.rig.root.rotation.y = Math.atan2(dx, dz);
    actor.rig.updateAnimation(time, 0.68, true, dt);
  }
}

function getActiveBuilderWorld(): BunkerWorldHandle | null {
  if (builderPreview.mode === 'wizard') return builderPreview.wizardWorld;
  if (builderPreview.mode === 'live' && bunker) return bunker.worldHandle;
  return null;
}

function applyBuilderViewState(state: {
  active: boolean;
  mode: 'wizard' | 'live' | 'off';
  level: number;
  tool: CellKind | 'erase';
  cells: BunkerCell[];
  biome: BunkerBiome;
}): void {
  builderPreview.active = state.active;
  builderPreview.mode = state.mode;
  builderPreview.level = state.level;
  builderPreview.tool = state.tool;

  if (!state.active) {
    clearWizardPreviewWorld();
    if (bunker) {
      bunker.worldHandle.setBuilderMode(false, -1, 'dormitorio');
      bunker.worldHandle.setHoveredCoord(null);
      world.setGroundCutaway(bunker.zone === 'wasteland' ? 'solid' : 'shaft');
      world.setFogMode(bunker.zone === 'wasteland' ? 'wasteland' : 'bunker');
      document.body.dataset.state = 'playing';
    } else {
      world.setGroundCutaway('shaft');
      world.setFogMode('bunker');
      document.body.dataset.state = 'menu';
    }
    return;
  }

  keys.clear();
  isFiring = false;
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  document.body.dataset.state = 'builder';
  world.setTerrainStyle(state.biome);
  world.setTerrainEnabled(true);
  world.setGroundCutaway('builder');
  world.setFogMode('builder');

  if (state.mode === 'wizard') {
    stopMenuShowcase();
    clearWizardPreviewWorld();
    const previewCfg: BunkerConfig = {
      slot: 1,
      name: 'BUNKER',
      biome: state.biome,
      mode: 'local',
      crew: [],
      cells: state.cells,
      appearances: {},
      resources: { moedas: 0, comida: 100, energia: 100, moral: 85, dia: 1 },
    };
    const wh = buildBunkerWorld(previewCfg);
    wh.setBuilderMode(true, state.level, state.tool);
    scene.add(wh.group);
    builderPreview.wizardWorld = wh;
  } else if (state.mode === 'live' && bunker) {
    bunker.worldHandle.setBuilderMode(true, state.level, state.tool);
  }
}

function rebuildActiveBunkerGeometry(cells: BunkerCell[]): void {
  if (!bunker) return;
  bunker.config.cells = cells.map((c) => ({ ...c }));
  scene.remove(bunker.worldHandle.group);
  bunker.worldHandle.dispose();
  const nextWorld = buildBunkerWorld(bunker.config);
  scene.add(nextWorld.group);
  bunker.worldHandle = nextWorld;
  if (builderPreview.active && builderPreview.mode === 'live') {
    bunker.worldHandle.setBuilderMode(true, builderPreview.level, builderPreview.tool);
  }
}

function pickNextBunkerDestination(person: Person, brain: BunkerNpcBrain): void {
  if (!bunker) return;
  brain.waypoints.length = 0;

  // Stay on same floor level for smooth navigation, or occasionally patrol the surface
  const curY = person.root.position.y;
  if (curY >= -0.8) {
    // Surface patrol spots (one occasionally nears outer fog border so non-controlled crew can disappear if unguarded)
    const surfaceSpots: Array<[number, number]> = [
      [-6, 6],
      [6, 6],
      [-8, -4],
      [8, -5],
      [0, 10],
      [14, 15], // outer perimeter patrol
    ];
    const [tx, tz] = surfaceSpots[Math.floor(Math.random() * surfaceSpots.length)];
    brain.waypoints.push(new THREE.Vector3(tx, 0, tz));
  } else {
    const level = Math.floor((curY + 0.55) / FLOOR_HEIGHT);
    const sameFloorSpots = bunker.worldHandle.workSpots.filter((s) => s.cell.level === level);
    if (sameFloorSpots.length > 0) {
      const spot = sameFloorSpots[Math.floor(Math.random() * sameFloorSpots.length)];
      brain.waypoints.push(new THREE.Vector3(spot.position.x, spot.position.y, spot.position.z));
    } else {
      brain.waypoints.push(new THREE.Vector3(0, level * FLOOR_HEIGHT, 0));
    }
  }
  brain.state = 'walking';
  brain.stateTimer = 7;
}

function updateBunkerNpcAI(person: Person, dt: number): number {
  if (!bunker || bunker.zone !== 'bunker') return 0;
  const brain = bunker.brains.get(person.id);
  if (!brain) return 0;

  // Defend against nearby hostiles on surface
  const hostileTarget = bunker.hostiles.find(
    (h) => h.isAlive && h.root.visible && Math.hypot(h.root.position.x - person.root.position.x, h.root.position.z - person.root.position.z) < 13 && Math.abs(h.root.position.y - person.root.position.y) < 1.5,
  );
  if (hostileTarget) {
    const dx = hostileTarget.root.position.x - person.root.position.x;
    const dz = hostileTarget.root.position.z - person.root.position.z;
    const dist = Math.hypot(dx, dz);
    person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
    if (dist > 2.2) {
      person.root.position.x += (dx / dist) * 2.6 * dt;
      person.root.position.z += (dz / dist) * 2.6 * dt;
      person.state = 'moving';
      return 0.72;
    }
    if (person.fireCooldown <= 0) {
      hostileTarget.takeDamage(14);
      person.fireCooldown = 0.75;
      person.rig.triggerPunch();
    }
    return 0;
  }

  const mind = getMindOption(person.mindId);
  if (brain.state === 'walking') {
    const wp = brain.waypoints[0];
    if (!wp) {
      brain.state = 'working';
      brain.stateTimer = 4 + Math.random() * 4;
      return 0;
    }
    const dx = wp.x - person.root.position.x;
    const dz = wp.z - person.root.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.5) {
      brain.waypoints.shift();
      return 0.15;
    }
    const walkSpeed = 2.05 * mind.speedMult;
    person.root.position.x += (dx / dist) * walkSpeed * dt;
    person.root.position.z += (dz / dist) * walkSpeed * dt;
    person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
    person.state = 'moving';
    return 0.62 * mind.speedMult;
  }

  brain.stateTimer -= dt;
  person.state = 'idle';
  if (brain.stateTimer <= 0) {
    pickNextBunkerDestination(person, brain);
  }
  return 0;
}

function spawnIncomingHostile(): void {
  if (!bunker || bunker.zone !== 'bunker' || bunker.hostiles.length >= 3) return;
  const angle = Math.random() * Math.PI * 2;
  const dist = BORDER_RADIUS + 1.5;
  const sx = Math.cos(angle) * dist;
  const sz = Math.sin(angle) * dist;

  const hostileAppearance: CharacterAppearance = {
    skinId: 'ciborgue',
    mindId: 'protetor',
    hatId: 'capacete_bunker',
    hairId: 'moicano',
    hairColor: '#1c1f26',
    jacketId: 'couro_motociclista',
    expression: 'angry',
    eyeColor: '#be123c',
  };
  const idx = customNodeSeq++;
  const raider = new Person(`hostile_${idx}`, 'Hostil', 'Person', 'npc', 'civilian', 'pistol', hostileAppearance);
  raider.root.userData.isHostile = true;
  raider.root.position.set(sx, 0.08, sz);
  raider.homePos.set(sx, 0.08, sz);
  raider.setHp(65);
  worldObj.addChild(raider);
  scene.add(raider.root);
  engineNodes.push(...collectHierarchy(raider));
  bunker.hostiles.push(raider);
  bunkeredUI.showToast('HOSTIL DETECTADO');
}

function updateBunkerHostiles(dt: number, targets: HitTarget[]): void {
  if (!bunker || bunker.zone !== 'bunker') return;
  const active = getControlledPerson();

  for (let i = bunker.hostiles.length - 1; i >= 0; i--) {
    const raider = bunker.hostiles[i];
    if (!raider.isAlive || !engineNodes.includes(raider)) {
      bunker.hostiles.splice(i, 1);
      if (bunker) {
        bunker.config.resources.moedas += 35;
        bunkeredUI.updateResources(bunker.config.resources);
      }
      continue;
    }

    const targetPos = active.root.position.y > -1.0 ? active.root.position : bunker.worldHandle.surfaceEntrancePoint;
    const dx = targetPos.x - raider.root.position.x;
    const dz = targetPos.z - raider.root.position.z;
    const dist = Math.hypot(dx, dz);
    raider.root.rotation.y = lerpAngle(raider.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-7 * dt));

    if (dist > 6.5) {
      raider.root.position.x += (dx / dist) * 2.55 * dt;
      raider.root.position.z += (dz / dist) * 2.55 * dt;
      raider.state = 'moving';
      raider.rig.updateAnimation(elapsed + i, 0.78, true, dt);
    } else {
      raider.state = 'attacking';
      raider.rig.setAiming(true);
      raider.rig.updateAnimation(elapsed + i, 0, true, dt);
      if (raider.fireCooldown <= 0 && active.root.position.y > -1.0 && dist < 12) {
        _aimSpotVec.set(active.root.position.x, active.root.position.y + 0.8, active.root.position.z);
        performPersonAttack(raider, targets, _aimSpotVec);
        raider.fireCooldown = 1.45;
      }
    }
    raider.root.position.y = 0;
  }
}

function enterDestroyedWorld(): void {
  if (!bunker || bunker.zone === 'wasteland') return;
  bunker.zone = 'wasteland';
  document.body.dataset.zone = 'wasteland';

  // Hide bunker structure, crew, and bunker hostiles
  bunker.worldHandle.group.visible = false;
  const active = getControlledPerson();
  for (const member of bunker.crew) {
    if (member !== active) member.root.visible = false;
  }
  for (const h of bunker.hostiles) {
    h.root.visible = false;
  }

  // Build Destroyed World & switch ground/fog
  const dw = buildDestroyedWorld();
  scene.add(dw.group);
  bunker.destroyedWorld = dw;

  world.setTerrainStyle('wasteland');
  world.setGroundCutaway('solid');
  world.setFogMode('wasteland');

  // Teleport controlled player & equip EMP carbine for SpiderBot combat
  active.root.position.set(0, 0.1, 6.0);
  active.root.rotation.y = Math.PI;
  active.targetYaw = Math.PI;
  active.homePos.set(0, 0.1, 6.0);
  active.setHp(active.maxHp);
  active.setWeapon('emp_carbine');
  cameraController.yaw = 0;

  // Spawn hostile SpiderBots in the Destroyed World
  bunker.wastelandSpiders = [];
  for (let i = 0; i < dw.spiderSpawns.length; i++) {
    const sp = dw.spiderSpawns[i];
    const bot = new SpiderBot(`waste_spider_${customNodeSeq++}`, `SpiderBot_${i + 1}`);
    bot.aiMode = 'spider_bot';
    bot.root.position.copy(sp);
    worldObj.addChild(bot);
    scene.add(bot.root);
    engineNodes.push(...collectHierarchy(bot));
    bunker.wastelandSpiders.push(bot);
  }

  bunkeredUI.setWorldZone('wasteland');
  bunkeredUI.setElevatorPrompt(false);
  bunkeredUI.setRoomPrompt(null);
  bunkeredUI.showToast('MUNDO DESTRUÍDO');
}

function returnToBunkerFromWasteland(): void {
  if (!bunker || bunker.zone !== 'wasteland') return;
  bunker.zone = 'bunker';
  document.body.dataset.zone = 'bunker';

  // Remove Destroyed World & wasteland SpiderBots
  if (bunker.destroyedWorld) {
    scene.remove(bunker.destroyedWorld.group);
    bunker.destroyedWorld.dispose();
    bunker.destroyedWorld = null;
  }
  for (const bot of bunker.wastelandSpiders) {
    removeDeadObject(bot);
  }
  bunker.wastelandSpiders = [];

  // Restore Bunker world, crew, and biome ground/fog
  bunker.worldHandle.group.visible = true;
  for (const member of bunker.crew) {
    member.root.visible = true;
  }
  for (const h of bunker.hostiles) {
    h.root.visible = true;
  }

  world.setTerrainStyle(bunker.config.biome);
  world.setGroundCutaway('shaft');
  world.setFogMode('bunker');

  const active = getControlledPerson();
  active.root.position.copy(bunker.worldHandle.surfaceEntrancePoint);
  active.homePos.copy(bunker.worldHandle.surfaceEntrancePoint);
  active.vy = 0;
  active.isGrounded = true;
  bunker.exitDeclinedCooldown = 2.0;

  bunkeredUI.setWorldZone('bunker');
  bunkeredUI.showToast(bunker.config.name);
}

function tickBunkerGameplay(dt: number, targets: HitTarget[]): void {
  if (!bunker || !isPlaying) return;
  bunker.interactCooldown = Math.max(0, bunker.interactCooldown - dt);
  bunker.exitDeclinedCooldown = Math.max(0, bunker.exitDeclinedCooldown - dt);

  const active = getControlledPerson();

  if (bunker.zone === 'wasteland') {
    bunker.destroyedWorld?.update(elapsed, dt);
    // Check if near return beacon
    if (bunker.destroyedWorld) {
      const dPortal = Math.hypot(
        active.root.position.x - bunker.destroyedWorld.returnPortalPos.x,
        active.root.position.z - bunker.destroyedWorld.returnPortalPos.z,
      );
      const nextPrompt = dPortal < 2.6 ? 'Voltar ao Bunker' : null;
      if (nextPrompt !== bunker.lastPrompt) {
        bunker.lastPrompt = nextPrompt;
        bunkeredUI.setRoomPrompt(nextPrompt);
      }
    }
    return;
  }

  // Bunker mode: check perimeter borders for controlled player & non-controlled playable crew
  if (!bunkeredUI.isBuilderOpen()) {
    const playerBorder = evaluatePerimeterBorder(
      active.root.position.x,
      active.root.position.y,
      active.root.position.z,
      true,
    );
    if (playerBorder === 'prompt_exit' && bunker.exitDeclinedCooldown <= 0 && !bunkeredUI.isExitPromptOpen()) {
      keys.clear();
      isFiring = false;
      if (document.pointerLockElement === canvas) document.exitPointerLock();
      bunkeredUI.showExitPrompt();
    }

    // Non-controlled playable crew members vanish if they reach the outer border!
    for (let i = bunker.crew.length - 1; i >= 0; i--) {
      const member = bunker.crew[i];
      if (member === active) continue;
      const borderAction = evaluatePerimeterBorder(
        member.root.position.x,
        member.root.position.y,
        member.root.position.z,
        false,
      );
      if (borderAction === 'disappear') {
        const vanishedName = member.name;
        const vanishedId = member.id.slice('bk_'.length);
        bunker.crew.splice(i, 1);
        bunker.brains.delete(member.id);
        removeDeadObject(member);
        bunker.config.crew = bunker.config.crew.filter((id) => id !== vanishedId);
        bunkeredUI.setCrewList(bunker.config.crew);
        bunkeredUI.showToast(`${vanishedName} SUMIU`);
      }
    }

    // Spawn incoming hostiles from outside the fog periodically
    bunker.hostileSpawnTimer += dt;
    if (bunker.hostileSpawnTimer >= 18) {
      bunker.hostileSpawnTimer = 0;
      spawnIncomingHostile();
    }
    updateBunkerHostiles(dt, targets);
  }

  // Check elevator presence
  const elev = bunker.worldHandle.findElevatorAt(active.root.position.x, active.root.position.z);
  const elevVisible = Boolean(elev);
  if (elevVisible !== bunker.lastElevVisible) {
    bunker.lastElevVisible = elevVisible;
    const lv = Math.round(active.root.position.y / FLOOR_HEIGHT);
    const label = lv >= 0 ? 'Superfície' : `Subsolo ${Math.abs(lv)}`;
    bunkeredUI.setElevatorPrompt(elevVisible, label);
  }

  // Check nearby workable room on same floor
  let nearSpot = null;
  for (const spot of bunker.worldHandle.workSpots) {
    if (Math.abs(spot.position.y - active.root.position.y) < 1.2) {
      if (Math.hypot(spot.position.x - active.root.position.x, spot.position.z - active.root.position.z) < 2.2) {
        nearSpot = spot;
        break;
      }
    }
  }
  const nextPrompt = nearSpot ? nearSpot.acaoLabel : null;
  if (nextPrompt !== bunker.lastPrompt) {
    bunker.lastPrompt = nextPrompt;
    bunkeredUI.setRoomPrompt(nextPrompt);
  }

  // Economy tick every 5s
  bunker.resourceTimer += dt;
  bunker.dayTimer += dt;
  if (bunker.resourceTimer >= 5.0) {
    bunker.resourceTimer = 0;
    const res = bunker.config.resources;
    let dMoedas = 5;
    let dComida = 0;
    let dEnergia = 0;
    let dMoral = 0;
    for (const spot of bunker.worldHandle.workSpots) {
      const room = getRoomById(spot.roomId);
      if (!room) continue;
      if (room.producao.moedas) dMoedas += room.producao.moedas * 0.45;
      if (room.producao.comida) dComida += room.producao.comida * 0.45;
      if (room.producao.energia) dEnergia += room.producao.energia * 0.45;
      if (room.producao.moral) dMoral += room.producao.moral * 0.2;
      if (room.producao.cura) {
        for (const m of bunker.crew) m.setHp(Math.min(m.maxHp, m.hp + room.producao.cura * 0.25));
      }
    }
    res.moedas = Math.max(0, res.moedas + dMoedas);
    res.comida = THREE.MathUtils.clamp(res.comida + dComida - bunker.crew.length * 0.6, 0, 999);
    res.energia = THREE.MathUtils.clamp(res.energia + dEnergia - bunker.worldHandle.workSpots.length * 0.3, 0, 999);
    res.moral = THREE.MathUtils.clamp(res.moral + dMoral, 15, 100);
    bunkeredUI.updateResources(res);
  }

  if (bunker.dayTimer >= 45) {
    bunker.dayTimer = 0;
    bunker.config.resources.dia += 1;
    bunkeredUI.updateResources(bunker.config.resources);
    bunkeredUI.saveCurrentConfig();
    bunkeredUI.showToast(`DIA ${bunker.config.resources.dia}`);
  }
}

function handleBunkerInteract(): void {
  if (!bunker || !isPlaying) return;
  const active = getControlledPerson();

  if (bunker.zone === 'wasteland' && bunker.destroyedWorld) {
    const dPortal = Math.hypot(
      active.root.position.x - bunker.destroyedWorld.returnPortalPos.x,
      active.root.position.z - bunker.destroyedWorld.returnPortalPos.z,
    );
    if (dPortal < 2.8) {
      returnToBunkerFromWasteland();
    }
    return;
  }

  if (bunker.interactCooldown > 0) return;
  const spot = bunker.worldHandle.workSpots.find(
    (s) =>
      Math.abs(s.position.y - active.root.position.y) < 1.2 &&
      Math.hypot(s.position.x - active.root.position.x, s.position.z - active.root.position.z) < 2.3,
  );
  if (!spot) return;

  bunker.interactCooldown = 3.5;
  const res = bunker.config.resources;
  if (spot.roomId === 'cozinha') res.comida = Math.min(999, res.comida + 18);
  else if (spot.roomId === 'horta') res.comida = Math.min(999, res.comida + 22);
  else if (spot.roomId === 'tesouraria') res.moedas += 45;
  else if (spot.roomId === 'gerador') res.energia = Math.min(999, res.energia + 25);
  else if (spot.roomId === 'laboratorio') {
    res.moedas += 35;
    res.energia = Math.min(999, res.energia + 10);
  } else if (spot.roomId === 'enfermaria') {
    active.setHp(active.maxHp);
    res.moral = Math.min(100, res.moral + 5);
  } else if (spot.roomId === 'dormitorio') {
    active.stamina = 100;
    res.moral = Math.min(100, res.moral + 6);
  } else if (spot.roomId === 'seguranca') {
    res.moedas += 20;
    res.moral = Math.min(100, res.moral + 5);
  }
  bunkeredUI.updateResources(res);
  bunkeredUI.saveCurrentConfig();
  bunkeredUI.showToast(spot.nome.toUpperCase());
}

function handleElevatorMove(dir: 1 | -1): void {
  if (!bunker || bunker.zone !== 'bunker') return;
  const active = getControlledPerson();
  const elev = bunker.worldHandle.findElevatorAt(active.root.position.x, active.root.position.z);
  if (!elev) return;
  const nextLv = bunker.worldHandle.moveElevator(elev, dir);
  if (nextLv !== null) {
    const label = nextLv >= 0 ? 'SUPERFÍCIE' : `SUBSOLO ${Math.abs(nextLv)}`;
    bunkeredUI.setElevatorPrompt(true, label);
    bunkeredUI.showToast(label);
  }
}

function handleLiveAppearanceUpdate(npcId: string, appearance: CharacterAppearance): void {
  if (!bunker) return;
  const person = bunker.crew.find((p) => p.id === `bk_${npcId}`);
  if (!person) return;
  person.applyAppearance(appearance);
  bunker.config.appearances[npcId] = { ...appearance };
  bunkeredUI.saveCurrentConfig();
}

function startBunker(config: BunkerConfig): void {
  stopMenuShowcase();
  clearWizardPreviewWorld();
  stopBunker();

  world.setTerrainStyle(config.biome);
  world.setTerrainEnabled(true);
  world.setGroundCutaway('shaft');
  world.setFogMode('bunker');

  const worldHandle = buildBunkerWorld(config);
  scene.add(worldHandle.group);

  const brains = new Map<string, BunkerNpcBrain>();
  const crew = config.crew.flatMap((id, index) => {
    const npc = getNpcById(id);
    if (!npc) return [];
    const app = config.appearances[id] ?? defaultAppearanceForNpc(id);
    const initialWpn = id === 'policial' || index === 0 ? 'pistol' : 'none';
    const person = new Person(`bk_${id}`, npc.nome, 'Person', npc.visual, 'civilian', initialWpn, app);

    if (index === 0) {
      person.root.position.copy(worldHandle.surfaceEntrancePoint);
      person.root.rotation.y = Math.PI;
    } else {
      const spot = worldHandle.workSpots[(index - 1) % Math.max(1, worldHandle.workSpots.length)];
      if (spot && index % 2 === 1) {
        person.root.position.set(spot.position.x, spot.position.y + 0.05, spot.position.z);
      } else {
        const angle = index * 1.6;
        person.root.position.set(Math.cos(angle) * 5.2, 0.05, 4.0 + Math.sin(angle) * 2.5);
      }
    }

    person.homePos.copy(person.root.position);
    worldObj.addChild(person);
    scene.add(person.root);
    engineNodes.push(...collectHierarchy(person));

    brains.set(person.id, {
      npcId: id,
      waypoints: [],
      state: 'working',
      stateTimer: 1.5 + index * 1.2,
    });
    return [person];
  });

  bunker = {
    config,
    worldHandle,
    crew,
    brains,
    hostiles: [],
    hostileSpawnTimer: 6,
    zone: 'bunker',
    destroyedWorld: null,
    wastelandSpiders: [],
    resourceTimer: 0,
    dayTimer: 0,
    interactCooldown: 0,
    exitDeclinedCooldown: 0,
    lastPrompt: null,
    lastElevVisible: false,
  };

  if (crew[0]) {
    crew[0].aiMode = 'player';
    crew[0].targetYaw = Math.PI;
    attachCameraToPerson(crew[0]);
    syncCharacterHud(crew[0]);
  }
  for (let i = 1; i < crew.length; i++) {
    const b = brains.get(crew[i].id);
    if (b) pickNextBunkerDestination(crew[i], b);
  }

  cameraController.yaw = 0;
  cameraController.setMode('third_person');
  cameraController.distance = 8.2;
  cameraController.pitch = -0.32;
  updateCameraButtonLabel();
  keys.clear();
  document.body.dataset.state = 'playing';
  document.body.dataset.zone = 'bunker';
  enterPlayMode(false);
}

function stopBunker(): void {
  if (!bunker) return;
  attachCameraToPerson(playerNode);
  if (bunker.destroyedWorld) {
    scene.remove(bunker.destroyedWorld.group);
    bunker.destroyedWorld.dispose();
  }
  for (const bot of bunker.wastelandSpiders) {
    removeDeadObject(bot);
  }
  for (const h of bunker.hostiles) {
    removeDeadObject(h);
  }
  for (const person of bunker.crew) {
    removeDeadObject(person);
  }
  scene.remove(bunker.worldHandle.group);
  bunker.worldHandle.dispose();
  bunker = null;
  keys.clear();
  document.body.classList.remove('bunkered-play');
}

const bunkeredUI = initBunkeredUI({
  onStartBunker: startBunker,
  onSelectCharacter: (npcId) => {
    const person = bunker?.crew.find((p) => p.id === `bk_${npcId}`);
    if (person && person !== getControlledPerson()) {
      switchControlledPerson(person);
    }
  },
  onUpdateBunkerCells: (cells) => {
    rebuildActiveBunkerGeometry(cells);
  },
  onUpdateAppearance: handleLiveAppearanceUpdate,
  onPreviewBiome: (b) => {
    if (!bunker && appMode === 'project_manager') {
      startMenuShowcase(b);
    }
  },
  onBuilderViewChange: applyBuilderViewState,
  onTriggerRoomAction: handleBunkerInteract,
  onElevatorMove: handleElevatorMove,
  onConfirmExitToWasteland: () => {
    enterDestroyedWorld();
  },
  onCancelExitPrompt: () => {
    if (!bunker) return;
    const active = getControlledPerson();
    const d = Math.hypot(active.root.position.x, active.root.position.z);
    if (d > 0.1) {
      const targetR = Math.max(4, BORDER_RADIUS - 3);
      active.root.position.x = (active.root.position.x / d) * targetR;
      active.root.position.z = (active.root.position.z / d) * targetR;
    }
    bunker.exitDeclinedCooldown = 2.0;
  },
  onReturnToBunker: () => {
    returnToBunkerFromWasteland();
  },
  onReturnToMenu: () => {
    stopBunker();
    appMode = 'project_manager';
    isPlaying = false;
    hud.classList.add('hidden');
    startMenuShowcase('desert');
  },
});

projectManager.hide();
startMenuShowcase('desert');

// Deterministic test/verification hooks & ?autostart=1 support
(window as unknown as Record<string, unknown>).__BUNKERED_DEBUG__ = {
  getState: () => ({
    state: document.body.dataset.state ?? 'menu',
    zone: bunker?.zone ?? 'bunker',
    crewCount: bunker?.crew.length ?? 0,
    crewIds: bunker?.crew.map((c) => c.id.slice('bk_'.length)) ?? [],
    hostileCount: bunker?.hostiles.length ?? 0,
    wastelandSpiderCount: bunker?.wastelandSpiders.filter((s) => s.isAlive).length ?? 0,
    cellCount: bunkeredUI.isBuilderOpen()
      ? bunkeredUI.getDraftCells().length
      : (bunker?.config.cells.length ?? 0),
    playerPos: (() => {
      const p = getControlledPerson();
      return { x: +p.root.position.x.toFixed(2), y: +p.root.position.y.toFixed(2), z: +p.root.position.z.toFixed(2) };
    })(),
    exitPromptOpen: bunkeredUI.isExitPromptOpen(),
    builderOpen: bunkeredUI.isBuilderOpen(),
  }),
  teleportPlayer: (x: number, y: number, z: number) => {
    const p = getControlledPerson();
    p.root.position.set(x, y, z);
    p.vy = 0;
  },
  teleportCrew: (idx: number, x: number, y: number, z: number) => {
    const m = bunker?.crew[idx];
    if (m) {
      m.root.position.set(x, y, z);
      m.vy = 0;
    }
  },
  spawnHostileNow: () => spawnIncomingHostile(),
  openBuilder: () => bunkeredUI.toggleLiveBuilder(true),
  closeBuilder: () => bunkeredUI.toggleLiveBuilder(false),
  clickBuilderCell: (gx: number, level: number, gz: number) => bunkeredUI.handleBuilderCellClick(gx, level, gz),
  moveElevator: (dir: 1 | -1) => handleElevatorMove(dir),
};

if (new URLSearchParams(window.location.search).get('autostart') === '1') {
  queueMicrotask(() => bunkeredUI.quickStartDefault());
}

// --- Ações de Câmera, Acessórios, Armas & Ataque Unificado ---
function updateCameraButtonLabel(): void {
  btnCamera.textContent =
    cameraController.mode === 'first_person'
      ? 'CÂMERA: 1ª PESSOA'
      : 'CÂMERA: 3ª PESSOA';
}

function syncInventoryEquipment(person: Person = getControlledPerson()): void {
  inventoryJacket.classList.toggle('equipped', person.hasJacket);
  inventoryHat.classList.toggle('equipped', person.hasHat);
  inventoryJacketState.textContent = person.hasJacket ? 'EQUIPADA' : 'GUARDADA';
  inventoryHatState.textContent = person.hasHat ? 'EQUIPADO' : 'GUARDADO';
}

function syncInventorySlots(person: Person = getControlledPerson()): void {
  inventoryGrid.querySelectorAll<HTMLButtonElement>('.inventory-slot[data-weapon]').forEach((slot) => {
    slot.classList.toggle('selected', slot.dataset.weapon === person.weapon);
  });
}

function setInventoryOpen(open: boolean): void {
  const wasOpen = !inventoryModal.classList.contains('hidden');
  if (open && !isPlaying) return;
  inventoryModal.classList.toggle('hidden', !open);
  inventoryModal.setAttribute('aria-hidden', String(!open));
  if (open) {
    isFiring = false;
    setAimingState(false);
    syncInventoryEquipment();
    syncInventorySlots();
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  } else if (wasOpen && isPlaying && optionsModal.classList.contains('hidden')) {
    canvas.requestPointerLock?.();
  }
}

function selectWeapon(id: WeaponId | 'none'): void {
  const active = getControlledPerson();
  active.setWeapon(id);
  if (id !== 'none') {
    cameraController.setWeapon(id);
  } else {
    setAimingState(false);
  }
  syncInventorySlots(active);
}

function syncDirectionOnModeSwitch(mode: 'first_person' | 'third_person'): void {
  const active = getControlledPerson();
  active.targetYaw = cameraController.yaw + Math.PI;
  active.root.rotation.y = active.targetYaw;
  void mode;
}

function toggleJacket(): void {
  const active = getControlledPerson();
  const next = !active.hasJacket;
  active.setJacket(next);
  syncInventoryEquipment(active);
}

function toggleHat(): void {
  const active = getControlledPerson();
  const next = !active.hasHat;
  active.setHat(next);
  syncInventoryEquipment(active);
}

function toggleCameraMode(): void {
  const mode = cameraController.toggleMode();
  syncDirectionOnModeSwitch(mode);
  getControlledPerson().rig.setBodyVisible(mode === 'third_person');
  updateCameraButtonLabel();
}

function setAimingState(aiming: boolean): void {
  const active = getControlledPerson();
  const canAim = aiming && active.hasEquippedWeapon();
  isAiming = canAim;
  active.rig.setAiming(canAim);
  cameraController.setAiming(canAim);
  crosshair.classList.toggle('aiming', canAim);
}

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

const _aimRay = new THREE.Raycaster();
const _screenCenter = new THREE.Vector2(0, 0);
const _tmpHitNormal = new THREE.Vector3();
const _tmpTargetPt = new THREE.Vector3();
const _tmpHitWorldPos = new THREE.Vector3();
let _sharedVoxelGeo: THREE.BoxGeometry | null = null;
const _voxelMatCache = new Map<'grass' | 'dirt' | 'stone', THREE.MeshStandardMaterial>();

function getSharedVoxelGeo(): THREE.BoxGeometry {
  if (!_sharedVoxelGeo) {
    _sharedVoxelGeo = new THREE.BoxGeometry(BLOCK_HEIGHT, BLOCK_HEIGHT, BLOCK_HEIGHT);
  }
  return _sharedVoxelGeo;
}

function getVoxelMaterial(kind: 'grass' | 'dirt' | 'stone'): THREE.MeshStandardMaterial {
  let mat = _voxelMatCache.get(kind);
  if (!mat) {
    const texUrl =
      kind === 'grass'
        ? '/textures/block_grass.png'
        : kind === 'dirt'
          ? '/textures/block_dirt.jpg'
          : '/textures/block_stone.jpg';
    mat = new THREE.MeshStandardMaterial({
      map: loadArtTexture(texUrl, { repeatX: 1, repeatY: 1 }),
      roughness: kind === 'grass' ? 0.85 : kind === 'stone' ? 0.9 : 0.92,
      metalness: 0.0,
    });
    _voxelMatCache.set(kind, mat);
  }
  return mat;
}

function isSolidMeshHit(hit: THREE.Intersection): boolean {
  const mat = (hit.object as THREE.Mesh).material;
  return !(mat instanceof THREE.ShaderMaterial && mat.side === THREE.BackSide);
}

function removeDeadObject(node: GameObject): void {
  const idx = engineNodes.indexOf(node);
  if (idx !== -1) engineNodes.splice(idx, 1);
  worldObj.removeChild(node);
  scene.remove(node.root);
  hitTargetMap.delete(node.id);
  targetCenterCache.delete(node.id);
  if (carriedObject?.obj === node) carriedObject = null;
  engineEditor.refreshTree();
}

// Pools reutilizáveis para zero alocações de colliders e vetores no loop
const _collidersScratch: ColliderBody[] = [];
const _colliderBodyPool: ColliderBody[] = [];
const _aimSpotVec = new THREE.Vector3();
const _vsOriginVec = new THREE.Vector3();
const _vsDirVec = new THREE.Vector3();
let _fpsAccum = 0;
let _fpsFrames = 0;
let _frameTick = 0;
// _hudHp and _hudStamina are declared near syncCharacterHud above.

// --- Física compartilhada por TODOS os objetos dinâmicos (props, NPCs, bots) ---
const _physOthers: ColliderBody[] = [];
const _physPool: ColliderBody[] = [];
let _physOthersFrame = -1;
let _physSlotSeq = 0;

/** Colisores de todos os objetos sólidos (apenas apoio vertical), montados uma vez por frame. */
function getPhysicsOthers(): ColliderBody[] {
  if (_physOthersFrame === _frameTick) return _physOthers;
  _physOthersFrame = _frameTick;
  _physOthers.length = 0;
  let i = 0;
  for (const node of engineNodes) {
    if (!node.collider.enabled || !node.root.visible) continue;
    if (carriedObject?.obj === node) continue;
    if (node instanceof SpiderBot && !node.robot.hasCollision) continue;
    let item = _physPool[i];
    if (!item) {
      item = { position: node.root.position, radius: node.collider.radius, blocks: node.collider.blocks, mesh: node.root };
      _physPool[i] = item;
    } else {
      item.position = node.root.position;
      item.radius = node.collider.radius;
      item.blocks = node.collider.blocks;
      item.mesh = node.root;
    }
    i++;
    _physOthers.push(item);
  }
  return _physOthers;
}

/**
 * Gravidade + terreno + apoio em outros objetos para qualquer corpo.
 * Corpos já apoiados e parados "dormem": só são reavaliados a cada 8 frames (ou ao se mexerem),
 * então um mundo cheio de objetos em repouso quase não custa CPU.
 */
function runBodyPhysics(
  node: GameObject,
  state: BodyState,
  gravity: number,
  radius: number,
  restOffset: number,
  dt: number,
): void {
  const pos = node.root.position;
  const ud = node.root.userData;
  if (ud.phSlot === undefined) ud.phSlot = _physSlotSeq++;
  const moved = ud.phX !== pos.x || ud.phY !== pos.y || ud.phZ !== pos.z;
  if (state.isGrounded && state.vy === 0 && !moved && ((_frameTick + ud.phSlot) & 7) !== 0) return;

  const floorY =
    bunker && bunker.zone === 'bunker'
      ? bunker.worldHandle.getFloorHeightAt(pos.x, pos.y, pos.z)
      : world.getGroundHeightAt(pos.x, pos.z);

  stepDynamicBody(
    pos,
    state,
    { gravity, radius, restOffset },
    dt,
    floorY,
    world.getNearbyTerrainColliders(pos.x, pos.z, pos.y - restOffset),
    getPhysicsOthers(),
    _frameTick,
  );
  ud.phX = pos.x;
  ud.phY = pos.y;
  ud.phZ = pos.z;
}

const _hitTargetsScratch: HitTarget[] = [];

function buildHitTargets(): HitTarget[] {
  // Array reaproveitado entre frames (ninguém o guarda): evita alocar uma lista nova a cada frame
  const targets = _hitTargetsScratch;
  targets.length = 0;
  for (const node of engineNodes) {
    if (!(node instanceof Character) || !node.root.visible) continue;
    if (node instanceof SpiderBot && !node.robot.hasCollision) continue;

    let center = targetCenterCache.get(node.id);
    if (!center) {
      center = new THREE.Vector3();
      targetCenterCache.set(node.id, center);
    }
    const offsetY = node instanceof SpiderBot ? 0.62 : 0.85;
    center.set(node.root.position.x, node.root.position.y + offsetY, node.root.position.z);

    let ht = hitTargetMap.get(node.id);
    if (!ht) {
      ht = {
        center,
        radius: node instanceof SpiderBot ? 0.85 : 0.62,
        onHit: (dmg) => {
          if (node instanceof SpiderBot) {
            node.takeDamage(dmg);
          } else if (node instanceof Person) {
            node.flinchTimer = 0.2;
            node.takeDamage(dmg);
            if (!node.isAlive) {
              if (node.aiMode === 'player') {
                node.setHp(node.maxHp);
                node.root.position.copy(node.homePos);
              } else {
                removeDeadObject(node);
              }
            }
          }
        },
      };
      hitTargetMap.set(node.id, ht);
    }
    targets.push(ht);
  }
  return targets;
}

/**
 * Ataque unificado para qualquer Pessoa (Player, Policial, Civil):
 * - Com arma equipada: dispara projétil alinhado ao cano da arma
 * - Sem arma equipada: NÃO pode atirar — dá soco corpo a corpo!
 */
function performPersonAttack(
  attacker: Person,
  targets: HitTarget[],
  customTargetPos?: THREE.Vector3,
): void {
  const shooterTarget = hitTargetMap.get(attacker.id);

  // Sem arma: apenas soco corpo a corpo!
  if (!attacker.hasEquippedWeapon()) {
    attacker.punchCooldown = 0.42;
    attacker.fireCooldown = 0.42;
    attacker.rig.triggerPunch();

    const forwardX = Math.sin(attacker.root.rotation.y);
    const forwardZ = Math.cos(attacker.root.rotation.y);
    for (const node of engineNodes) {
      if (!(node instanceof Character) || node === attacker || !node.root.visible) continue;
      if (node instanceof SpiderBot && !node.robot.hasCollision) continue;
      const dx = node.root.position.x - attacker.root.position.x;
      const dz = node.root.position.z - attacker.root.position.z;
      const dist = Math.hypot(dx, dz);
      const dot = dist > 0.01 ? (dx * forwardX + dz * forwardZ) / dist : 1;
      if (dist <= 2.25 && (dot > 0.2 || attacker.aiMode !== 'player')) {
        node.takeDamage(12);
        if (node instanceof Person) node.flinchTimer = 0.22;
      }
    }
    return;
  }

  // Com arma: disparo de projétil
  const weaponId = attacker.weapon as WeaponId;
  const spec = WEAPON_SPECS[weaponId];
  attacker.fireCooldown = attacker.aiMode === 'player' ? spec.cooldown : Math.max(0.45, spec.cooldown * 2.2);
  attacker.aimAlignTimer = Math.max(0.65, spec.cooldown + 0.25);

  if (attacker.aiMode === 'player') {
    cameraController.camera.getWorldDirection(tmpCamDir);
    const camPos = cameraController.camera.position;
    let aimDist = 48;

    if (tmpCamDir.y < -0.001) {
      const tGround = -camPos.y / tmpCamDir.y;
      if (tGround > 1.0 && tGround < aimDist) aimDist = tGround;
    }

    for (const target of targets) {
      if (target === shooterTarget) continue;
      const toTargetX = target.center.x - camPos.x;
      const toTargetY = target.center.y - camPos.y;
      const toTargetZ = target.center.z - camPos.z;
      const proj = toTargetX * tmpCamDir.x + toTargetY * tmpCamDir.y + toTargetZ * tmpCamDir.z;
      if (proj > 0.8 && proj < aimDist) {
        const perpSq =
          toTargetX * toTargetX + toTargetY * toTargetY + toTargetZ * toTargetZ - proj * proj;
        if (perpSq <= target.radius * target.radius) aimDist = proj;
      }
    }

    tmpAimPoint.copy(camPos).addScaledVector(tmpCamDir, aimDist);

    if (cameraController.mode === 'first_person') {
      attacker.root.rotation.y = cameraController.yaw + Math.PI;
      attacker.targetYaw = attacker.root.rotation.y;
      attacker.rig.getMuzzleWorldPosition(tmpMuzzle);
      cameraController.triggerRecoil(spec.recoilKick);
    } else {
      attacker.root.rotation.y = cameraController.yaw + Math.PI;
      attacker.targetYaw = attacker.root.rotation.y;
      attacker.rig.getMuzzleWorldPosition(tmpMuzzle);
      attacker.rig.triggerRecoil(spec.recoilKick);
    }
    tmpShotDir.copy(tmpAimPoint).sub(tmpMuzzle).normalize();

    const shotDmg = weaponId === 'emp_carbine' ? 25 : weaponId === 'pistol' ? 18 : 14;
    projectileSystem.spawnShot(
      tmpMuzzle,
      tmpShotDir,
      spec.pellets,
      spec.spread,
      spec.projectileSpeed,
      spec.projectileColor,
      shotDmg,
      shooterTarget,
    );

    multiplayer.sendShot({
      origin: [tmpMuzzle.x, tmpMuzzle.y, tmpMuzzle.z],
      dir: [tmpShotDir.x, tmpShotDir.y, tmpShotDir.z],
      pellets: spec.pellets,
      spread: spec.spread,
      speed: spec.projectileSpeed,
      color: spec.projectileColor,
      damage: shotDmg,
    });
  } else if (customTargetPos) {
    attacker.rig.triggerRecoil(spec.recoilKick * 0.75);
    attacker.rig.getMuzzleWorldPosition(tmpMuzzle);
    tmpShotDir.copy(customTargetPos).sub(tmpMuzzle).normalize();
    projectileSystem.spawnShot(
      tmpMuzzle,
      tmpShotDir,
      spec.pellets,
      spec.spread + 0.01,
      spec.projectileSpeed * 0.85,
      '#38bdf8',
      9,
      shooterTarget,
    );
  }
}

// --- Botões HUD ---
btnCamera.addEventListener('click', toggleCameraMode);
btnSwitchCharacter.addEventListener('click', () => switchControlledPerson());
btnInventory.addEventListener('click', () => setInventoryOpen(inventoryModal.classList.contains('hidden')));
btnInventoryClose.addEventListener('click', () => setInventoryOpen(false));
inventoryModal.addEventListener('click', (event) => {
  if (event.target === inventoryModal) setInventoryOpen(false);
});
inventoryJacket.addEventListener('click', toggleJacket);
inventoryHat.addEventListener('click', toggleHat);
btnMenu.addEventListener('click', exitPlayMode);

const inventoryItemDefinitions: Array<{ weapon: WeaponId | 'none'; label: string; symbol: string }> = [
  { weapon: 'pistol', label: 'Pistola', symbol: 'PST' },
  { weapon: 'emp_carbine', label: 'Carabina EMP', symbol: 'EMP' },
  { weapon: 'pulse_shotgun', label: 'Escopeta', symbol: '12G' },
  { weapon: 'none', label: 'Mãos livres', symbol: 'MÃO' },
];
for (let slotIndex = 0; slotIndex < 27; slotIndex++) {
  const item = inventoryItemDefinitions[slotIndex];
  const slot = document.createElement('button');
  slot.type = 'button';
  slot.className = 'inventory-slot';
  if (item) {
    slot.classList.add('has-item');
    slot.dataset.weapon = item.weapon;
    const icon = document.createElement('span');
    icon.className = 'inventory-item-symbol';
    icon.textContent = item.symbol;
    const name = document.createElement('span');
    name.className = 'inventory-item-name';
    name.textContent = item.label;
    slot.append(icon, name);
    slot.title = item.label;
    slot.addEventListener('click', () => {
      selectWeapon(item.weapon);
      setInventoryOpen(false);
    });
  } else {
    slot.disabled = true;
    slot.classList.add('empty');
    slot.setAttribute('aria-label', 'Espaço vazio');
  }
  inventoryGrid.appendChild(slot);
}

// --- Mouse / Teclado / Scroll ---
let isDraggingLook = false;

function raycastBuilderCell(clientX: number, clientY: number): CellCoord | null {
  const bw = getActiveBuilderWorld();
  if (!bw || bw.builderPickMeshes.length === 0) return null;
  const rect = canvas.getBoundingClientRect();
  _builderPointer.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
  _builderPointer.y = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
  _builderRaycaster.setFromCamera(_builderPointer, cameraController.camera);
  const hits = _builderRaycaster.intersectObjects(bw.builderPickMeshes, false);
  const first = hits[0]?.object?.userData?.builderCell as CellCoord | undefined;
  return first ?? null;
}

canvas.addEventListener('mousedown', (e) => {
  if (appMode === 'editor') {
    viewportControls.handleMouseDown(
      e,
      canvas,
      engineNodes.map((n) => ({ id: n.id, object: n.root })),
      (id) => engineEditor.selectObjectById(id),
    );
    return;
  }
  if (builderPreview.active) {
    builderDragging = true;
    builderDragMoved = false;
    builderDownX = e.clientX;
    builderDownY = e.clientY;
    return;
  }
  if (!isPlaying || bunkeredUI.isExitPromptOpen()) return;
  if (bunker) {
    if (e.button === 2) {
      isDraggingLook = true;
      setAimingState(true);
    } else if (e.button === 0) {
      isFiring = true;
    }
    return;
  }
  if (document.pointerLockElement !== canvas) {
    canvas.requestPointerLock?.();
  }
  if (e.button === 0) {
    isFiring = true;
  } else if (e.button === 2) {
    setAimingState(true);
  }
});

window.addEventListener('mouseup', (e) => {
  isDraggingLook = false;
  if (builderPreview.active && builderDragging) {
    builderDragging = false;
    if (!builderDragMoved && e.button === 0) {
      const hit = raycastBuilderCell(e.clientX, e.clientY);
      if (hit) {
        bunkeredUI.handleBuilderCellClick(hit.gx, hit.level, hit.gz);
      }
    }
    return;
  }
  if (appMode === 'editor') {
    viewportControls.handleMouseUp();
    return;
  }
  if (e.button === 0) isFiring = false;
  if (e.button === 2) setAimingState(false);
});

window.addEventListener('contextmenu', (e) => {
  if (isPlaying || builderPreview.active || (appMode === 'editor' && e.target === canvas)) {
    e.preventDefault();
  }
});

window.addEventListener('keydown', (e) => {
  if (appMode === 'editor') {
    if (e.code === 'F5') {
      e.preventDefault();
      enterPlayMode(true);
      return;
    }
    viewportControls.onKeyDown(e.code);
    return;
  }

  // Não captura atalhos enquanto digita em inputs de texto (ex.: nome do bunker)
  const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
  if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
    return;
  }

  if (isPlaying && bunkeredUI.isExitPromptOpen()) {
    if (e.code === 'Escape') bunkeredUI.hideExitPrompt();
    return;
  }

  if (isPlaying && bunkeredUI.isBuilderOpen()) {
    if (e.code === 'Escape' || e.code === 'KeyB') bunkeredUI.toggleLiveBuilder(false);
    return;
  }

  if (isPlaying && !inventoryModal.classList.contains('hidden')) {
    if (e.code === 'Escape' || e.code === 'KeyE') setInventoryOpen(false);
    return;
  }

  const active = getControlledPerson();

  if (e.code === 'Tab' && isPlaying) {
    e.preventDefault(); switchControlledPerson(); return;
  }
  if (e.code === 'Space' && isPlaying && !e.repeat) {
    const spider = getControlledSpiderBot();
    if (spider) {
      if (spider.isGrounded) { spider.vy = 7.4; spider.isGrounded = false; }
    } else if ((active.isGrounded || attachedCollider) && active.stamina >= 8) {
      attachedCollider = null; active.vy = 8.2; active.isGrounded = false;
      active.stamina = Math.max(0, active.stamina - 12); staminaRegenDelay = 0.55;
    }
    return;
  }
  if (e.code === 'KeyC' && isPlaying && !e.repeat) {
    if (attachedCollider) {
      attachedCollider = null;
      active.isGrounded = false;
    }
  }
  if (e.code === 'KeyX' && isPlaying && !e.repeat) {
    if (carriedObject) return;
    // X: sobe/encaixa apenas no objeto que está na mira (se não tiver nada na mira, nada acontece)
    cameraController.camera.getWorldDirection(tmpCamDir);
    const camPos = cameraController.camera.position;
    let bestNode: GameObject | null = null;
    let bestProj = 18;
    for (const node of engineNodes) {
      if (node === active || !node.collider.enabled || !node.collider.climbable || !node.root.visible) continue;
      if (node.collider.blocks > MAX_CLIMB_BLOCKS) continue;
      const dx = node.root.position.x - camPos.x;
      const dy = node.root.position.y + (node instanceof SpiderBot ? 0.5 : 0.8) - camPos.y;
      const dz = node.root.position.z - camPos.z;
      const proj = dx * tmpCamDir.x + dy * tmpCamDir.y + dz * tmpCamDir.z;
      if (proj > 0.3 && proj < bestProj) {
        const perpSq = dx * dx + dy * dy + dz * dz - proj * proj;
        const hitR = node.collider.radius + 0.35;
        if (perpSq <= hitR * hitR && Math.hypot(active.root.position.x - node.root.position.x, active.root.position.z - node.root.position.z) < 3.6) {
          bestProj = proj;
          bestNode = node;
        }
      }
    }
    if (bestNode) {
      attachedCollider = {
        position: bestNode.root.position,
        radius: bestNode.collider.radius,
        blocks: bestNode.collider.blocks,
        mesh: bestNode.root,
        climbable: true,
      };
      attachOffsetX = 0;
      attachOffsetZ = 0;
      active.root.position.set(
        bestNode.root.position.x,
        bestNode.collider.blocks * BLOCK_HEIGHT,
        bestNode.root.position.z,
      );
      active.vy = 0;
      active.isGrounded = true;
    }
    return;
  }
  if (e.code === 'KeyR' && isPlaying && !e.repeat) {
    _aimRay.setFromCamera(_screenCenter, cameraController.camera);

    if (carriedObject) {
      // Coloca exatamente onde a mira bate (rente na lateral/topo de outro bloco ou dentro de buraco/chão)
      const solidRoots: THREE.Object3D[] = [...world.terrainInsts];
      for (const node of engineNodes) {
        if (node === active || node === carriedObject.obj || !node.collider.enabled || !node.root.visible) continue;
        if (node instanceof PropObject) solidRoots.push(node.root);
      }
      const hits = _aimRay.intersectObjects(solidRoots, true).filter(isSolidMeshHit);
      const hit = hits[0];
      if (!hit || Math.hypot(hit.point.x - active.root.position.x, hit.point.z - active.root.position.z) > 5.5) {
        return; // Só coloca se houver superfície válida na mira ao alcance
      }

      if (hit.face) {
        _tmpHitNormal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
      } else {
        _tmpHitNormal.set(0, 1, 0);
      }
      _tmpTargetPt.copy(hit.point).addScaledVector(_tmpHitNormal, BLOCK_HEIGHT * 0.5);
      const isVoxel = carriedObject.obj.id.startsWith('ground_blk_');
      const px = isVoxel ? Math.round(_tmpTargetPt.x / BLOCK_HEIGHT) * BLOCK_HEIGHT : _tmpTargetPt.x;
      const pz = isVoxel ? Math.round(_tmpTargetPt.z / BLOCK_HEIGHT) * BLOCK_HEIGHT : _tmpTargetPt.z;
      const isTerrainHit = world.terrainInsts.includes(hit.object as THREE.InstancedMesh);
      const isSideFace = Math.abs(_tmpHitNormal.y) < 0.5 && !isTerrainHit;
      const hitBaseY = hit.object.getWorldPosition(_tmpHitWorldPos).y;
      const py = isVoxel
        ? isSideFace
          ? Math.max(-9 * BLOCK_HEIGHT + BLOCK_HEIGHT * 0.5, hitBaseY)
          : Math.floor(_tmpTargetPt.y / BLOCK_HEIGHT) * BLOCK_HEIGHT + BLOCK_HEIGHT * 0.5
        : Math.max(carriedObject.baseY, _tmpTargetPt.y);

      carriedObject.obj.root.position.set(px, py, pz);
      carriedObject.obj.collider.enabled = true;
      carriedObject.obj.collider.isStatic = true;
      if (isVoxel) carriedObject.obj.physics.enabled = false;
      carriedObject = null;
      return;
    }

    // R: só pega o que estiver exatamente na mira (objeto ou bloco do chão)
    const pickRoots: THREE.Object3D[] = [...world.terrainInsts];
    for (const node of engineNodes) {
      if (node === active || !node.collider.enabled || !node.root.visible) continue;
      pickRoots.push(node.root);
    }
    const hits = _aimRay.intersectObjects(pickRoots, true).filter(isSolidMeshHit);
    const hit = hits[0];
    if (!hit || Math.hypot(hit.point.x - active.root.position.x, hit.point.z - active.root.position.z) > 5.0) {
      return;
    }

    if (world.terrainInsts.includes(hit.object as THREE.InstancedMesh)) {
      if (hit.face) {
        _tmpHitNormal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
      } else {
        _tmpHitNormal.set(0, 1, 0);
      }
      const brokenKind = world.removeGroundBlockAt(
        hit.point.x - _tmpHitNormal.x * 0.04,
        hit.point.z - _tmpHitNormal.z * 0.04,
      );
      if (brokenKind) {
        const idx = customNodeSeq++;
        const blockMesh = new THREE.Mesh(
          getSharedVoxelGeo(),
          getVoxelMaterial(brokenKind),
        );
        blockMesh.castShadow = true;
        blockMesh.receiveShadow = true;
        addSmoothCartoonOutline(blockMesh, 0.018);
        blockMesh.position.set(
          Math.round((hit.point.x - _tmpHitNormal.x * 0.04) / BLOCK_HEIGHT) * BLOCK_HEIGHT,
          BLOCK_HEIGHT * 0.5,
          Math.round((hit.point.z - _tmpHitNormal.z * 0.04) / BLOCK_HEIGHT) * BLOCK_HEIGHT,
        );
        scene.add(blockMesh);
        const blockObj = new PropObject(`ground_blk_${idx}`, `BlocoChao_${idx}`, 'Prop3D', blockMesh, 1, true);
        worldObj.addChild(blockObj);
        engineNodes.push(blockObj);
        carriedObject = { obj: blockObj, baseY: BLOCK_HEIGHT * 0.5 };
      }
      return;
    }

    const matched = engineNodes.find((n) => {
      if (n === active || !n.collider.enabled) return false;
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        if (cur === n.root) return true;
        cur = cur.parent;
      }
      return false;
    });
    if (matched) {
      carriedObject = { obj: matched, baseY: matched.root.position.y };
    }
    return;
  }
  if (bunker && isPlaying && !e.repeat) {
    if (e.code === 'KeyB' && bunker.zone === 'bunker') {
      bunkeredUI.toggleLiveBuilder();
      return;
    }
    if (e.code === 'KeyG' && bunker.zone === 'bunker') {
      bunkeredUI.openStyleModal(active.id.slice('bk_'.length));
      return;
    }
    if (e.code === 'KeyE') {
      handleBunkerInteract();
      return;
    }
    if (e.code === 'KeyR' && bunker.zone === 'bunker') {
      handleElevatorMove(1);
      return;
    }
    if (e.code === 'KeyF' && bunker.zone === 'bunker') {
      handleElevatorMove(-1);
      return;
    }
    if (e.code === 'Digit1') {
      selectWeapon('pistol');
      return;
    }
    if (e.code === 'Digit2') {
      selectWeapon('emp_carbine');
      return;
    }
    if (e.code === 'Digit3') {
      selectWeapon('pulse_shotgun');
      return;
    }
    if (e.code === 'Digit4') {
      selectWeapon('none');
      return;
    }
  }
  if (e.code === 'KeyV' && isPlaying && !e.repeat) {
    toggleCameraMode();
    return;
  }
  if (e.code === 'KeyO' && isPlaying && !e.repeat) {
    toggleOptionsModal();
    return;
  }
  if (e.code === 'KeyE' && isPlaying && !e.repeat && !bunker) {
    setInventoryOpen(inventoryModal.classList.contains('hidden'));
    return;
  }
  if (e.code === 'Escape' && isPlaying) {
    if (!inventoryModal.classList.contains('hidden')) {
      setInventoryOpen(false);
      return;
    }
    if (!optionsModal.classList.contains('hidden')) {
      toggleOptionsModal(false);
      return;
    }
    exitPlayMode();
    return;
  }
  keys.add(e.code);
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  viewportControls.onKeyUp(e.code);
});

window.addEventListener('mousemove', (e) => {
  if (appMode === 'editor') {
    viewportControls.handleMouseMove(e, canvas, () => engineEditor.refreshInspector());
    return;
  }
  if (builderPreview.active) {
    if (builderDragging) {
      if (Math.hypot(e.clientX - builderDownX, e.clientY - builderDownY) > 5) {
        builderDragMoved = true;
      }
      builderPreview.yaw -= e.movementX * 0.007;
      builderPreview.pitch = THREE.MathUtils.clamp(builderPreview.pitch + e.movementY * 0.006, 0.25, 1.38);
    } else {
      const bw = getActiveBuilderWorld();
      bw?.setHoveredCoord(raycastBuilderCell(e.clientX, e.clientY));
    }
    return;
  }
  if (!isPlaying || bunkeredUI.isExitPromptOpen()) return;
  if (document.pointerLockElement === canvas || isDraggingLook) {
    cameraController.addLookDelta(e.movementX, e.movementY);
  }
});

window.addEventListener(
  'wheel',
  (e) => {
    if (appMode === 'editor' && e.target === canvas) {
      viewportControls.handleWheel(e.deltaY);
      return;
    }
    if (builderPreview.active) {
      builderPreview.distance = THREE.MathUtils.clamp(builderPreview.distance + e.deltaY * 0.014, 10, 32);
      return;
    }
    if (!isPlaying) return;
    const { modeChanged, mode } = cameraController.addZoomDelta(e.deltaY);
    if (modeChanged) {
      syncDirectionOnModeSwitch(mode);
      getControlledPerson().rig.setBodyVisible(mode === 'third_person');
      updateCameraButtonLabel();
    }
  },
  { passive: true },
);

window.addEventListener('resize', () => {
  gameRenderer.resize();
});

// --- Loop Principal Unificado ---
let lastTime = performance.now();
let elapsed = 0;

function updatePersonEntity(
  person: Person,
  dt: number,
  targets: HitTarget[],
  activePlayer: Person,
): { isMoving: boolean; isSprinting: boolean } {
  person.fireCooldown = Math.max(0, person.fireCooldown - dt);
  person.punchCooldown = Math.max(0, person.punchCooldown - dt);
  person.aimAlignTimer = Math.max(0, person.aimAlignTimer - dt);
  person.flinchTimer = Math.max(0, person.flinchTimer - dt);
  person.root.rotation.x = person.flinchTimer > 0 ? Math.sin(person.flinchTimer * 40) * 0.14 : 0;

  let moveSpeedRatio = 0;
  let isMoving = false;
  let isSprinting = false;

  if (isPlaying && person.aiMode === 'player') {
    // --- IA PLAYER: controlada por teclado / mouse / touch ---
    const effectiveAiming = (isAiming || touchControls.state.isAiming) && person.hasEquippedWeapon();
    if (effectiveAiming !== isAiming && touchControls.state.isAiming) {
      person.rig.setAiming(effectiveAiming);
      cameraController.setAiming(effectiveAiming);
      crosshair.classList.toggle('aiming', effectiveAiming);
    }

    const isCrouching = keys.has('KeyC') && !attachedCollider;
    person.rig.setCrouching(isCrouching);

    let inputX = touchControls.state.moveX;
    let inputZ = touchControls.state.moveZ;
    if (keys.has('KeyW') || keys.has('ArrowUp')) inputZ -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) inputZ += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) inputX -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) inputX += 1;

    const joyMag = Math.hypot(touchControls.state.moveX, touchControls.state.moveZ);
    const wantsSprint = keys.has('ShiftLeft') || keys.has('ShiftRight') || joyMag > 0.88;

    if (inputX !== 0 || inputZ !== 0) {
      isMoving = true;
      isSprinting = wantsSprint && person.stamina > 1;
      if (isSprinting) {
        person.stamina = Math.max(0, person.stamina - 22 * dt);
        staminaRegenDelay = 0.65;
      }

      const len = Math.hypot(inputX, inputZ);
      inputX /= len;
      inputZ /= len;

      const sin = Math.sin(cameraController.yaw);
      const cos = Math.cos(cameraController.yaw);
      const moveX = inputX * cos + inputZ * sin;
      const moveZ = -inputX * sin + inputZ * cos;

      const speed = isSprinting && !effectiveAiming ? 8.4 : effectiveAiming ? 3.4 : 4.8;
      person.root.position.x += moveX * speed * dt;
      person.root.position.z += moveZ * speed * dt;

      // Sem membros (pernas ocultas/removidas): se move pulando!
      const hasLegs = person.rig.leftLeg.visible || person.rig.rightLeg.visible;
      if (!hasLegs && person.isGrounded) {
        person.vy = 5.4;
        person.isGrounded = false;
      }

      if (!bunker) {
        const prevX = person.root.position.x;
        const prevZ = person.root.position.z;
        const wrappedX = wrapCoord(prevX);
        const wrappedZ = wrapCoord(prevZ);
        if (wrappedX !== prevX || wrappedZ !== prevZ) {
          cameraController.shiftBy(wrappedX - prevX, wrappedZ - prevZ);
          person.root.position.x = wrappedX;
          person.root.position.z = wrappedZ;
        }
      }

      if (!effectiveAiming && person.aimAlignTimer <= 0) {
        person.targetYaw = Math.atan2(moveX, moveZ);
      }
    }

    if (!isSprinting && staminaRegenDelay <= 0) {
      person.stamina = Math.min(100, person.stamina + (isMoving ? 10 : 18) * dt);
    }

    // HUD: só escreve no DOM quando o valor inteiro muda (antes eram 4 escritas por frame)
    const hpNow = Math.round(person.hp);
    if (hpNow !== _hudHp) {
      _hudHp = hpNow;
      hpFill.style.width = `${hpNow}%`;
      hpText.textContent = String(hpNow);
    }
    const stNow = Math.round(person.stamina);
    if (stNow !== _hudStamina) {
      _hudStamina = stNow;
      staminaFill.style.width = `${stNow}%`;
      staminaText.textContent = String(stNow);
    }

    // Estado 'carrying' (R)
    person.state = carriedObject ? 'carrying' : !person.isGrounded ? 'jumping' : isMoving ? 'moving' : 'idle';
    person.rig.setCarrying(Boolean(carriedObject));
    if (carriedObject) {
      if (carriedObject.obj instanceof SpiderBot && !carriedObject.obj.robot.hasCollision) {
        carriedObject = null;
      } else {
        carriedObject.obj.root.position.set(
          person.root.position.x,
          person.root.position.y + 1.92,
          person.root.position.z,
        );
      }
    }

    // Colisão dinâmica alinhada 100% ao modelo 3D real + blocos sólidos do terreno ao redor (pool zero-alocação)
    const terrainCols = world.getNearbyTerrainColliders(
      person.root.position.x,
      person.root.position.z,
      person.root.position.y,
    );
    _collidersScratch.length = 0;
    for (let i = 0; i < terrainCols.length; i++) _collidersScratch.push(terrainCols[i]);

    let poolIdx = 0;
    const pushCollider = (
      position: THREE.Vector3,
      radius: number,
      blocks: number,
      mesh: THREE.Object3D,
      climbable?: boolean,
      isStatic?: boolean,
    ) => {
      let item = _colliderBodyPool[poolIdx];
      if (!item) {
        item = { position, radius, blocks, mesh, climbable, isStatic };
        _colliderBodyPool[poolIdx] = item;
      } else {
        item.position = position;
        item.radius = radius;
        item.blocks = blocks;
        item.mesh = mesh;
        item.climbable = climbable;
        item.isStatic = isStatic;
      }
      poolIdx++;
      _collidersScratch.push(item);
    };

    for (const node of engineNodes) {
      if (!node.collider.enabled || node === person || !node.root.visible) continue;
      if (carriedObject?.obj === node) continue;
      if (node instanceof SpiderBot && !node.robot.hasCollision) continue;
      pushCollider(
        node.root.position,
        node.collider.radius,
        node.collider.blocks,
        node.root,
        node.collider.climbable,
        node.collider.isStatic,
      );
    }
    if (bunker) {
      if (bunker.zone === 'bunker') {
        _collidersScratch.push(...bunker.worldHandle.colliders);
      } else if (bunker.destroyedWorld) {
        _collidersScratch.push(...bunker.destroyedWorld.colliders);
      }
    }
    for (const peer of remotePeers.values()) {
      pushCollider(peer.character.root.position, 0.42, 3, peer.character.root, undefined, true);
    }

    person.rig.getMuzzleWorldPosition(tmpMuzzle);
    const { supportY, climbToY } = resolvePlayerCollisions(
      person.root.position,
      0.22,
      person.vy,
      isMoving,
      _collidersScratch,
      person.hasEquippedWeapon() ? tmpMuzzle : undefined,
      0.14,
    );

    const terrainY =
      bunker && bunker.zone === 'bunker'
        ? bunker.worldHandle.getFloorHeightAt(person.root.position.x, person.root.position.y, person.root.position.z)
        : world.getGroundHeightAt(person.root.position.x, person.root.position.z);
    const groundFloorY = Math.max(terrainY, supportY);

    if (attachedCollider) {
      person.root.position.x = attachedCollider.position.x + attachOffsetX;
      person.root.position.z = attachedCollider.position.z + attachOffsetZ;
      person.root.position.y = attachedCollider.blocks * BLOCK_HEIGHT;
      person.rig.setClimbing(false);
      person.isGrounded = true;
    } else if (climbToY !== null) {
      person.root.position.y = THREE.MathUtils.lerp(
        person.root.position.y,
        climbToY + 0.02,
        1 - Math.exp(-16 * dt),
      );
      person.vy = Math.max(0, person.vy * 0.5);
      person.isGrounded = false;
    } else if (person.root.position.y > groundFloorY || person.vy > 0) {
      person.isGrounded = false;
      person.vy -= 24.5 * dt;
      person.root.position.y += person.vy * dt;
      if (person.root.position.y <= groundFloorY) {
        person.root.position.y = groundFloorY;
        person.vy = 0;
        person.isGrounded = true;
      }
    } else {
      person.root.position.y = groundFloorY;
      person.vy = 0;
      person.isGrounded = true;
    }
    if (person.root.position.y < -24) {
      person.root.position.copy(person.homePos);
      person.vy = 0;
      person.isGrounded = true;
    }

    // Ataque (atirar se tiver arma, ou soco sem arma; bloqueado se estiver carregando objeto)
    const wantsAttack = isFiring || touchControls.state.isFiring;
    if (wantsAttack && person.fireCooldown <= 0 && !carriedObject) {
      performPersonAttack(person, targets);
    }

    person.rig.setAimPitch(cameraController.pitch);
    if (cameraController.mode === 'third_person' && !effectiveAiming && !wantsAttack && person.aimAlignTimer <= 0) {
      let twist = ((cameraController.yaw + Math.PI - person.root.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (twist < -Math.PI) twist += Math.PI * 2;
      person.rig.setLookTwist(twist);
    } else {
      person.rig.setLookTwist(0);
    }

    if (cameraController.mode === 'first_person') {
      // Rotação instantânea na 1ª pessoa: impede o braço e tronco de atrasarem ao girar a câmera
      person.root.rotation.y = cameraController.yaw + Math.PI;
    } else if (effectiveAiming || person.aimAlignTimer > 0) {
      person.root.rotation.y = lerpAngle(
        person.root.rotation.y,
        cameraController.yaw + Math.PI,
        1 - Math.exp(-24 * dt),
      );
    } else {
      person.root.rotation.y = lerpAngle(
        person.root.rotation.y,
        person.targetYaw,
        1 - Math.exp(-14 * dt),
      );
    }

    moveSpeedRatio = !isMoving ? 0 : isSprinting ? 1.55 : 1;
  } else if (isPlaying && carriedObject?.obj !== person && person.root.visible) {
    // --- IA NPCs (mesma base Pessoa, controlada por IA) ---
    person.rig.setCarrying(false);

    if (person.aiMode === 'police') {
      const targetBot = engineNodes.find(
        (n): n is SpiderBot => n instanceof SpiderBot && n.isAlive && n.root.visible,
      );
      if (targetBot) {
        const sdx = targetBot.root.position.x - person.root.position.x;
        const sdz = targetBot.root.position.z - person.root.position.z;
        const sDist = Math.hypot(sdx, sdz);

        if (sDist < 18) {
          person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(sdx, sdz), 1 - Math.exp(-8 * dt));
          const hasWpn = person.hasEquippedWeapon();
          person.rig.setAiming(hasWpn);

          // Sem arma: precisa chegar perto para dar soco! Com arma: mantém distância de tiro.
          const engageDist = hasWpn ? 7.5 : 1.7;
          if (sDist > engageDist) {
            moveAICharacter(person, sdx, sdz, hasWpn ? 2.6 : 3.4, dt);
            moveSpeedRatio = hasWpn ? 0.65 : 0.9;
            person.state = 'moving';
          } else {
            person.state = 'attacking';
          }

          if (person.fireCooldown <= 0 && (hasWpn ? sDist < 16 : sDist <= 2.1)) {
            _aimSpotVec.set(
              targetBot.root.position.x,
              targetBot.root.position.y + 0.55,
              targetBot.root.position.z,
            );
            performPersonAttack(person, targets, _aimSpotVec);
          }
        } else {
          person.rig.setAiming(false);
          person.state = 'idle';
        }
      } else {
        person.rig.setAiming(false);
        const patrolX = person.homePos.x + Math.cos(elapsed * 0.45) * 3.0;
        const patrolZ = person.homePos.z + Math.sin(elapsed * 0.45) * 3.0;
        const pdx = patrolX - person.root.position.x;
        const pdz = patrolZ - person.root.position.z;
        const pDist = Math.hypot(pdx, pdz);
        if (pDist > 0.2) {
          person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(pdx, pdz), 1 - Math.exp(-5 * dt));
          moveAICharacter(person, pdx, pdz, 1.8, dt);
          moveSpeedRatio = 0.45;
          person.state = 'moving';
        } else {
          person.state = 'idle';
        }
      }
    } else if (person.aiMode === 'companion') {
      // IA amigável: acompanha o personagem ativo e dá cobertura contra o SpiderBot.
      const dx = activePlayer.root.position.x - person.root.position.x;
      const dz = activePlayer.root.position.z - person.root.position.z;
      const followDist = Math.hypot(dx, dz);
      const targetBot = engineNodes.find((node): node is SpiderBot => node instanceof SpiderBot && node.isAlive && node.root.visible);
      if (targetBot) {
        const bx = targetBot.root.position.x - person.root.position.x;
        const bz = targetBot.root.position.z - person.root.position.z;
        const botDist = Math.hypot(bx, bz);
        if (botDist < 15) {
          person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(bx, bz), 1 - Math.exp(-9 * dt));
          person.rig.setAiming(person.hasEquippedWeapon());
          if (botDist > 7.5) {
            moveAICharacter(person, bx, bz, 3.6, dt);
            moveSpeedRatio = 0.9; person.state = 'moving';
          } else person.state = 'attacking';
          if (person.fireCooldown <= 0 && botDist < 14 && person.hasEquippedWeapon()) {
            // Evita disparar quando o jogador ativo estiver entre o companheiro e o alvo.
            const playerX = activePlayer.root.position.x - person.root.position.x;
            const playerZ = activePlayer.root.position.z - person.root.position.z;
            const projection = (playerX * bx + playerZ * bz) / Math.max(botDist * botDist, 0.001);
            const perpendicular = Math.abs(playerX * bz - playerZ * bx) / Math.max(botDist, 0.001);
            const friendlyInLine = projection > 0 && projection < 1 && perpendicular < 0.9;
            if (!friendlyInLine) {
              _aimSpotVec.set(targetBot.root.position.x, targetBot.root.position.y + 0.55, targetBot.root.position.z);
              performPersonAttack(person, targets, _aimSpotVec);
            }
          }
        } else {
          person.rig.setAiming(false);
          if (followDist > 3.2) {
            person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-6 * dt));
            moveAICharacter(person, dx, dz, 3.0, dt);
            moveSpeedRatio = 0.8; person.state = 'moving';
          } else person.state = 'idle';
        }
      } else {
        person.rig.setAiming(false);
        if (followDist > 2.8) {
          person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-6 * dt));
          moveAICharacter(person, dx, dz, 3.0, dt);
          moveSpeedRatio = 0.8; person.state = 'moving';
        } else person.state = 'idle';
      }
    } else if (person.aiMode === 'civilian') {
      person.rig.setAiming(false);
      if (bunker && bunker.brains.has(person.id)) {
        moveSpeedRatio = updateBunkerNpcAI(person, dt);
      } else {
        const dx = activePlayer.root.position.x - person.root.position.x;
        const dz = activePlayer.root.position.z - person.root.position.z;
        if (Math.hypot(dx, dz) < 12) {
          person.root.rotation.y = lerpAngle(person.root.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-4 * dt));
        }
      }
    } else {
      person.rig.setAiming(false);
    }

    // Física / Rigidbody contínua para todos os NPCs (gravidade + pulo sem pernas)
    const hasLegs = person.rig.leftLeg.visible || person.rig.rightLeg.visible;
    if (!hasLegs && moveSpeedRatio > 0.05 && person.isGrounded) {
      person.vy = 5.2;
      person.isGrounded = false;
    }
    // Mesma física do player: terreno real, degraus e apoio sobre outros objetos (antes caía só até y = 0)
    runBodyPhysics(person, person, 24.5, 0.22, 0, dt);
    if (person.root.position.y < -24) {
      person.root.position.copy(person.homePos);
      person.vy = 0;
      person.isGrounded = true;
    }
  } else {
    person.rig.setAiming(false);
  }

  // LOD por distância + atualiza animação apenas em personagens visíveis no raio
  const lodDistSq = activePreset.lodAnimDistanceSq;
  const px = activePlayer.root.position.x;
  const pz = activePlayer.root.position.z;
  const dx = person.root.position.x - px;
  const dz = person.root.position.z - pz;
  const dSq = dx * dx + dz * dz;
  const runAnim = person === activePlayer || dSq <= lodDistSq || ((_frameTick & 1) === 0);
  if (runAnim) {
    const animDt = person === activePlayer || dSq <= lodDistSq ? dt : dt * 2;
    person.rig.updateAnimation(elapsed + (person.id === 'police' ? 1.1 : 0), moveSpeedRatio, person.isGrounded, animDt);
  }
  return { isMoving, isSprinting };
}

function gameLoop(now: number): void {
  const rawDt = (now - lastTime) / 1000;
  const dt = Math.min(0.05, Math.max(0.0001, rawDt));
  lastTime = now;
  elapsed += dt;
  _frameTick++;
  staminaRegenDelay = Math.max(0, staminaRegenDelay - dt);

  _fpsAccum += rawDt;
  _fpsFrames++;
  if (_fpsAccum >= 0.4) {
    const fps = Math.round(_fpsFrames / _fpsAccum);
    fpsBadge.textContent = `${fps} ${t('fpsLabel')}`;
    _fpsAccum = 0;
    _fpsFrames = 0;
  }

  const activePlayer = getControlledPerson();
  attachCameraToPerson(activePlayer);
  if (isPlaying) {
    const canSwitch = getSwitchablePersons(activePlayer).length > 0;
    btnSwitchCharacter.disabled = !canSwitch;
    btnSwitchCharacter.textContent = canSwitch ? 'TROCAR PERSONAGEM' : 'SEM PARCEIRO';
  }
  if (!isPlaying && appMode !== 'editor' && !builderPreview.active) {
    cameraController.yaw = Math.sin(elapsed * 0.22) * 0.42;
    updateMenuShowcase(elapsed, dt);
  }
  if (builderPreview.wizardWorld) {
    builderPreview.wizardWorld.update(elapsed, dt);
  }

  const targets = buildHitTargets();

  if (bunker) {
    bunker.worldHandle.update(elapsed, dt);
    tickBunkerGameplay(dt, targets);
  }

  // Envolve entidades no mundo contínuo sem cortes (desativado no modo Bunker/Wasteland)
  if (!bunker) {
    for (const node of engineNodes) {
      if (node instanceof Character && node !== activePlayer && carriedObject?.obj !== node) {
        node.root.position.x = nearestWrappedCoord(node.root.position.x, activePlayer.root.position.x);
        node.root.position.z = nearestWrappedCoord(node.root.position.z, activePlayer.root.position.z);
      }
    }
  }

  let playerMoving = false;
  let playerSprinting = false;
  let spiderMoving = false;

  // Atualiza TODAS as Pessoas (Player + Policial + Civil + NPCs extras) pelo mesmo módulo Pessoa!
  for (const node of engineNodes) {
    if (node instanceof Person) {
      const res = updatePersonEntity(node, dt, targets, activePlayer);
      if (node === activePlayer) {
        playerMoving = res.isMoving;
        playerSprinting = res.isSprinting;
      }
    }
  }

  // Executa VisualScript (blocos) em nós customizados / modo custom_blocks
  if (isPlaying) {
    const findNodeTarget = (idOrName: string): THREE.Object3D | null => {
      const lower = idOrName.toLowerCase();
      const found = engineNodes.find(
        (n) => n.id.toLowerCase() === lower || n.name.toLowerCase() === lower,
      );
      return found ? found.root : null;
    };
    for (const node of engineNodes) {
      if (node.nodeType === 'World' || node.nodeType === 'Camera3D') continue;
      if (node instanceof Character && node.aiMode === 'player') continue;
      const runBlocks =
        node.nodeType === 'Prop3D' ||
        node.id.startsWith('npc_') ||
        node.id.startsWith('spider_') ||
        (node instanceof Character && node.aiMode === 'custom_blocks');
      if (!runBlocks) continue;

      executeNodeBlocks(node.id, node.root, node.blocks, {
        dt,
        elapsed,
        findTarget: findNodeTarget,
        shootAt: (source, target, damage) => {
          if (node instanceof Person && !node.hasEquippedWeapon()) {
            node.rig.triggerPunch();
            return;
          }
          const origin = _vsOriginVec.copy(source.position);
          origin.y += 1.0;
          const dir = _vsDirVec.copy(target.position);
          dir.y += 0.75;
          dir.sub(origin).normalize();
          projectileSystem.spawnShot(origin, dir, 1, 0.02, 28, '#f59e0b', damage, hitTargetMap.get(node.id));
        },
        setAI: (ai) => {
          if (node instanceof Character) node.aiMode = ai as AIMode;
        },
        setWeapon: (w) => {
          if (node instanceof Person) node.setWeapon(w as WeaponId | 'none');
        },
        log: (m) => engineEditor.logOutput(m),
      });
    }
  }

  // Física / Rigidbody própria de cada objeto (Props, Sub-objetos) + Culling por distância durante o Play
  if (isPlaying) {
    const apx = activePlayer.root.position.x;
    const apz = activePlayer.root.position.z;
    for (const node of engineNodes) {
      if (node instanceof PropObject && carriedObject?.obj !== node) {
        const pdx = node.root.position.x - apx;
        const pdz = node.root.position.z - apz;
        const withinDist = pdx * pdx + pdz * pdz <= activeRenderDistSq;
        if (node.root.visible && !withinDist) {
          node.root.visible = false;
          node.root.userData.cullHidden = true;
        } else if (!node.root.visible && node.root.userData.cullHidden && withinDist) {
          node.root.visible = true;
          node.root.userData.cullHidden = false;
        }
        if (node.physics.enabled && node.root.visible) {
          const isVoxelBlock = node.id.startsWith('ground_blk_');
          runBodyPhysics(
            node,
            node.physics,
            node.physics.gravity,
            isVoxelBlock ? 0.28 : Math.min(0.45, Math.max(0.2, node.collider.radius * 0.5)),
            isVoxelBlock ? BLOCK_HEIGHT * 0.5 : 0.55,
            dt,
          );
        }
      }
    }
  }

  // Atualiza todos os SpiderBots (Objeto -> Personagem -> Bot -> Spider Bot)
  for (const node of engineNodes) {
    if (!(node instanceof SpiderBot)) continue;
    const isCarried = carriedObject?.obj === node;
    if (isPlaying && !isCarried && node.root.visible && node.aiMode === 'player') {
      if (node.robot.isAlive) {
      let inputX = touchControls.state.moveX, inputZ = touchControls.state.moveZ;
      if (keys.has('KeyW') || keys.has('ArrowUp')) inputZ -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) inputZ += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) inputX -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) inputX += 1;
      const inputLen = Math.hypot(inputX, inputZ);
      spiderMoving = inputLen > 0.08;
      if (spiderMoving) {
        inputX /= inputLen; inputZ /= inputLen;
        const sin = Math.sin(cameraController.yaw), cos = Math.cos(cameraController.yaw);
        const moveX = inputX * cos + inputZ * sin;
        const moveZ = -inputX * sin + inputZ * cos;
        node.root.position.x += moveX * 4.6 * dt;
        node.root.position.z += moveZ * 4.6 * dt;
        node.root.rotation.y = Math.atan2(moveX, moveZ);
      } else {
        node.root.rotation.y = lerpAngle(node.root.rotation.y, cameraController.yaw + Math.PI, 1 - Math.exp(-12 * dt));
      }
      const prevX = node.root.position.x, prevZ = node.root.position.z;
      const wrappedX = wrapCoord(prevX), wrappedZ = wrapCoord(prevZ);
      if (wrappedX !== prevX || wrappedZ !== prevZ) {
        cameraController.shiftBy(wrappedX - prevX, wrappedZ - prevZ);
        node.root.position.x = wrappedX; node.root.position.z = wrappedZ;
      }
      if (isFiring || touchControls.state.isFiring) {
        const cooldown = Number(node.root.userData.playerAttackCooldown ?? 0);
        if (cooldown <= 0) {
          cameraController.camera.getWorldDirection(tmpShotDir);
          tmpMuzzle.set(node.root.position.x, node.root.position.y + 0.66, node.root.position.z).addScaledVector(tmpShotDir, 0.52);
          projectileSystem.spawnShot(tmpMuzzle, tmpShotDir, 1, 0.025, 28, '#ff2b24', 24, hitTargetMap.get(node.id));
          node.root.userData.playerAttackCooldown = 0.42;
        }
      }
      node.root.userData.playerAttackCooldown = Math.max(0, Number(node.root.userData.playerAttackCooldown ?? 0) - dt);
      }
      // O SpiderBot usa os mesmos colisores do mundo e dos objetos que os personagens.
      const botTerrain = world.getNearbyTerrainColliders(node.root.position.x, node.root.position.z, node.root.position.y);
      _collidersScratch.length = 0;
      for (let i = 0; i < botTerrain.length; i++) _collidersScratch.push(botTerrain[i]);
      let botColliderIndex = 0;
      for (const other of engineNodes) {
        if (other === node || !other.collider.enabled || !other.root.visible || carriedObject?.obj === other) continue;
        if (other instanceof SpiderBot && !other.robot.hasCollision) continue;
        let body = _colliderBodyPool[botColliderIndex];
        if (!body) {
          body = { position: other.root.position, radius: other.collider.radius, blocks: other.collider.blocks, mesh: other.root, climbable: other.collider.climbable, isStatic: other.collider.isStatic };
          _colliderBodyPool[botColliderIndex] = body;
        } else {
          body.position = other.root.position; body.radius = other.collider.radius; body.blocks = other.collider.blocks;
          body.mesh = other.root; body.climbable = other.collider.climbable; body.isStatic = other.collider.isStatic;
        }
        botColliderIndex++;
        _collidersScratch.push(body);
      }
      resolvePlayerCollisions(node.root.position, 0.45, node.vy, spiderMoving, _collidersScratch);
      node.robot.update(dt, elapsed, activePlayer.root.position, () => {}, undefined, true, spiderMoving);
      node.syncFromRobot();
      runBodyPhysics(node, node, node.physics.gravity, 0.45, 0, dt);
    } else if (isPlaying && !isCarried && node.aiMode === 'spider_bot' && node.root.visible) {
      const targetChar = activePlayer;
      node.robot.update(
        dt, elapsed, targetChar.root.position,
        (dmg) => {
          targetChar.takeDamage(dmg);
          if (!targetChar.isAlive) {
            targetChar.setHp(targetChar.maxHp);
            targetChar.root.position.copy(targetChar.homePos);
          }
        },
        (origin, dir) => {
          projectileSystem.spawnShot(origin, dir, 1, 0.02, 26, '#ff2b24', 6, hitTargetMap.get(node.id));
        },
      );
      node.syncFromRobot();
      runBodyPhysics(node, node, node.physics.gravity, 0.45, 0, dt);
    } else if (appMode === 'project_manager' && node.root.visible) {
      node.robot.update(dt, elapsed, policeNode.root.position, () => {});
      node.syncFromRobot();
    }
  }

  // Câmera (sem deformar ou deslocar objetos pela perspectiva/câmera)
  if (appMode === 'editor') {
    viewportControls.update(dt);
    world.update(elapsed, viewportControls.camera.position);
  } else if (builderPreview.active) {
    const focusY = builderPreview.level * FLOOR_HEIGHT + 1.2;
    const horiz = Math.cos(builderPreview.pitch) * builderPreview.distance;
    const camX = Math.sin(builderPreview.yaw) * horiz;
    const camZ = Math.cos(builderPreview.yaw) * horiz;
    const camY = focusY + Math.sin(builderPreview.pitch) * builderPreview.distance;
    cameraController.camera.position.set(camX, camY, camZ);
    cameraController.camera.lookAt(0, focusY, 0);
    world.update(elapsed, cameraController.camera.position);
  } else if (menuShowcase && !isPlaying) {
    _aimSpotVec.set(0, 1.0, 2.2);
    cameraController.update(_aimSpotVec, dt, elapsed, false);
    world.update(elapsed, cameraController.camera.position);
  } else {
    const controlledSpider = getControlledSpiderBot();
    cameraController.update(controlledSpider?.root.position ?? activePlayer.root.position, dt, elapsed, controlledSpider ? spiderMoving : playerMoving);
    world.update(elapsed, cameraController.camera.position);
  }

  // Atualiza jogadores remotos na rede local
  for (const peer of remotePeers.values()) {
    peer.character.root.position.lerp(peer.targetPos, 1 - Math.exp(-16 * dt));
    peer.character.root.rotation.y = lerpAngle(
      peer.character.root.rotation.y,
      peer.targetRotY,
      1 - Math.exp(-16 * dt),
    );
    peer.character.setAiming(peer.aiming);
    peer.character.setAimPitch(peer.aimPitch);
    const peerSpeed = !peer.moving ? 0 : peer.sprinting ? 1.55 : 1;
    peer.character.updateAnimation(elapsed, peerSpeed, peer.grounded, dt);
  }

  multiplayer.tick(
    dt,
    {
      x: activePlayer.root.position.x,
      y: activePlayer.root.position.y,
      z: activePlayer.root.position.z,
      rotY: activePlayer.root.rotation.y,
      weapon: activePlayer.weapon === 'none' ? 'pistol' : activePlayer.weapon,
      aiming: isAiming,
      aimPitch: cameraController.pitch,
      moving: playerMoving,
      sprinting: playerSprinting,
      grounded: activePlayer.isGrounded,
    },
    {
      x: spiderNode.root.position.x,
      z: spiderNode.root.position.z,
      rotY: spiderNode.root.rotation.y,
      hp: spiderNode.hp,
      isAlive: spiderNode.isAlive,
    },
  );

  projectileSystem.update(dt, targets);
  gameRenderer.render(
    scene,
    appMode === 'editor' ? viewportControls.camera : cameraController.camera,
  );
  gameRenderer.afterDraw(gameLoop);
}

gameRenderer.afterDraw(gameLoop);

if ('serviceWorker' in navigator && window.location.protocol === 'https:' && window.location.hostname !== 'localhost') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error: unknown) => {
      console.warn('Falha ao registrar o modo instalável:', error);
    });
  });
}
