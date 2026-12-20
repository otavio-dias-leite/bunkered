import './style.css';
import * as THREE from 'three';
import { CameraController } from './camera/cameraController';
import { HDGameRenderer } from './engine/pixelRenderer';
import { createChibiCharacter, type ChibiCharacter } from './entities/createChibiCharacter';
import { createSpiderRobot } from './entities/createSpiderRobot';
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
import { createWorld } from './world/createWorld';
import { planetCurvatureUniforms } from './world/planetCurvature';
import { nearestWrappedCoord, wrapCoord } from './world/wrapWorld';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const mainMenu = document.getElementById('main-menu') as HTMLDivElement;
const hud = document.getElementById('hud') as HTMLDivElement;
const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
const btnJacket = document.getElementById('btn-jacket') as HTMLButtonElement;
const btnHat = document.getElementById('btn-hat') as HTMLButtonElement;
const btnCamera = document.getElementById('btn-camera') as HTMLButtonElement;
const btnMenu = document.getElementById('btn-menu') as HTMLButtonElement;
const onlineBadge = document.getElementById('online-badge') as HTMLDivElement;
const crosshair = document.getElementById('crosshair') as HTMLDivElement;
const hpFill = document.getElementById('hp-fill') as HTMLDivElement;
const hpText = document.getElementById('hp-text') as HTMLSpanElement;
const staminaFill = document.getElementById('stamina-fill') as HTMLDivElement;
const staminaText = document.getElementById('stamina-text') as HTMLSpanElement;
const weaponButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.weapon-slot'));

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
        player.setBodyVisible(mode === 'third_person');
        updateCameraButtonLabel();
      }
    },
    onJump: () => {
      if (isPlaying && isGrounded && playerStamina >= 8) {
        playerVy = 7.4;
        isGrounded = false;
        playerStamina = Math.max(0, playerStamina - 12);
        staminaRegenDelay = 0.55;
      }
    },
    onCycleCamera: () => {
      if (isPlaying) toggleCameraMode();
    },
  },
);

const gameRenderer = new HDGameRenderer(canvas);
const scene = new THREE.Scene();

let activeWeapon: WeaponId = 'emp_carbine';
const cameraController = new CameraController(56, activeWeapon);
scene.add(cameraController.camera);

const world = createWorld(scene);
const projectileSystem = new ProjectileSystem(scene);

// Personagem jogável (Chibi SD + armas)
const player = createChibiCharacter({ variant: 'player', initialWeapon: activeWeapon });
player.root.position.set(0, 0, 4);
scene.add(player.root);

// 1 NPC Policial
const npc = createChibiCharacter({ variant: 'npc' });
npc.root.position.set(-2.5, 0, -3.5);
npc.root.rotation.y = 0;
scene.add(npc.root);

// 1 NPC Homem sorridente de óculos e camisa cinza
const npcMan = createChibiCharacter({ variant: 'civilian' });
npcMan.root.position.set(2.5, 0, -3.0);
npcMan.root.rotation.y = 0;
scene.add(npcMan.root);

// 1 Robô Aranha 3D
const spiderRobot = createSpiderRobot();
spiderRobot.root.position.set(5.5, 0, -5.5);
scene.add(spiderRobot.root);

// Jogadores remotos na rede local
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
    spiderRobot.root.position.set(st.x, 0, st.z);
    spiderRobot.root.rotation.y = st.rotY;
    spiderRobot.hp = st.hp;
    spiderRobot.isAlive = st.isAlive;
  },
  onCountChange: (total) => {
    onlineBadge.textContent = total === 1 ? 'ONLINE: 1 JOGADOR' : `ONLINE: ${total} JOGADORES`;
  },
});
multiplayer.connect();

let isPlaying = false;
let hasJacket = true;
let hasHat = false;
let isFiring = false;
let isAiming = false;
let playerTargetAngle = Math.PI;
let aimAlignTimer = 0;
let playerVy = 0;
let isGrounded = true;
let fireCooldown = 0;
let npcFlinchTimer = 0;
let playerHp = 100;
let playerStamina = 100;
let staminaRegenDelay = 0;
let attachedCollider: ColliderBody | null = null;
let attachOffsetX = 0;
let attachOffsetZ = 0;

const keys = new Set<string>();
const tmpMuzzle = new THREE.Vector3();
const tmpCamDir = new THREE.Vector3();
const tmpAimPoint = new THREE.Vector3();
const tmpShotDir = new THREE.Vector3();
const tmpNpcCenter = new THREE.Vector3();
const tmpSpiderCenter = new THREE.Vector3();
const hitTargets: HitTarget[] = [
  {
    center: tmpNpcCenter,
    radius: 0.65,
    onHit: () => {
      npcFlinchTimer = 0.2;
    },
  },
  {
    center: tmpSpiderCenter,
    radius: 0.85,
    onHit: (dmg) => {
      spiderRobot.takeDamage(dmg);
    },
  },
];

function updateCameraButtonLabel(): void {
  btnCamera.textContent =
    cameraController.mode === 'first_person'
      ? 'CÂMERA: 1ª PESSOA [V]'
      : 'CÂMERA: 3ª PESSOA [V]';
}

function selectWeapon(id: WeaponId): void {
  if (activeWeapon === id) return;
  activeWeapon = id;
  player.setWeapon(id);
  cameraController.setWeapon(id);
  for (const btn of weaponButtons) {
    btn.classList.toggle('active', btn.dataset.weapon === id);
  }
}

function syncDirectionOnModeSwitch(mode: 'first_person' | 'third_person'): void {
  // Mantém cameraController.yaw/pitch intactos para que o ponto sob a mira continue exatamente no mesmo lugar
  playerTargetAngle = cameraController.yaw + Math.PI;
  player.root.rotation.y = playerTargetAngle;
  void mode;
}

function toggleJacket(): void {
  hasJacket = !hasJacket;
  player.setJacketEquipped(hasJacket);
  btnJacket.textContent = hasJacket ? 'JAQUETA: ON [J]' : 'JAQUETA: OFF [J]';
}

function toggleHat(): void {
  hasHat = !hasHat;
  player.setHatEquipped(hasHat);
  btnHat.textContent = hasHat ? 'CHAPÉU: ON [H]' : 'CHAPÉU: OFF [H]';
}

function toggleCameraMode(): void {
  const mode = cameraController.toggleMode();
  syncDirectionOnModeSwitch(mode);
  player.setBodyVisible(mode === 'third_person');
  updateCameraButtonLabel();
}

function setAimingState(aiming: boolean): void {
  isAiming = aiming;
  player.setAiming(aiming);
  cameraController.setAiming(aiming);
  crosshair.classList.toggle('aiming', aiming);
}

function setMenuOpen(open: boolean): void {
  isPlaying = !open;
  isFiring = false;
  setAimingState(false);
  mainMenu.classList.toggle('hidden', !open);
  hud.classList.toggle('hidden', open);
  if (open && document.pointerLockElement === canvas) {
    document.exitPointerLock();
  }
}

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function fireWeapon(): void {
  const spec = WEAPON_SPECS[activeWeapon];
  fireCooldown = spec.cooldown;
  aimAlignTimer = Math.max(0.65, spec.cooldown + 0.25);

  // Ponto de tiro sincronizado entre 1ª e 3ª pessoa: raio exato do centro da câmera
  cameraController.camera.getWorldDirection(tmpCamDir);
  const camPos = cameraController.camera.position;
  let aimDist = 48;

  if (tmpCamDir.y < -0.001) {
    const tGround = -camPos.y / tmpCamDir.y;
    if (tGround > 1.0 && tGround < aimDist) {
      aimDist = tGround;
    }
  }

  // Verifica interseção com alvos (Robô Aranha e NPC) para sincronizar o ponto exato
  for (const target of hitTargets) {
    const toTargetX = target.center.x - camPos.x;
    const toTargetY = target.center.y - camPos.y;
    const toTargetZ = target.center.z - camPos.z;
    const proj = toTargetX * tmpCamDir.x + toTargetY * tmpCamDir.y + toTargetZ * tmpCamDir.z;
    if (proj > 0.8 && proj < aimDist) {
      const perpSq =
        toTargetX * toTargetX + toTargetY * toTargetY + toTargetZ * toTargetZ - proj * proj;
      if (perpSq <= target.radius * target.radius) {
        aimDist = proj;
      }
    }
  }

  tmpAimPoint.copy(camPos).addScaledVector(tmpCamDir, aimDist);

  if (cameraController.mode === 'first_person') {
    cameraController.getFirstPersonMuzzleWorldPosition(tmpMuzzle);
    cameraController.triggerRecoil(spec.recoilKick);
  } else {
    player.root.rotation.y = cameraController.yaw + Math.PI;
    playerTargetAngle = player.root.rotation.y;
    player.getMuzzleWorldPosition(tmpMuzzle);
    player.triggerRecoil(spec.recoilKick);
  }
  tmpShotDir.copy(tmpAimPoint).sub(tmpMuzzle).normalize();

  const shotDmg = activeWeapon === 'emp_carbine' ? 25 : activeWeapon === 'pistol' ? 18 : 14;
  projectileSystem.spawnShot(
    tmpMuzzle,
    tmpShotDir,
    spec.pellets,
    spec.spread,
    spec.projectileSpeed,
    spec.projectileColor,
    shotDmg,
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
}

btnPlay.addEventListener('click', () => {
  setMenuOpen(false);
  canvas.requestPointerLock?.();
});

btnCamera.addEventListener('click', () => {
  toggleCameraMode();
});

btnJacket.addEventListener('click', () => {
  toggleJacket();
});

btnHat.addEventListener('click', () => {
  toggleHat();
});

btnMenu.addEventListener('click', () => {
  setMenuOpen(true);
});

for (const btn of weaponButtons) {
  const select = (): void => {
    const id = btn.dataset.weapon as WeaponId | undefined;
    if (id) selectWeapon(id);
  };
  btn.addEventListener('click', select);
  btn.addEventListener(
    'touchstart',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      select();
    },
    { passive: false },
  );
}

canvas.addEventListener('mousedown', (e) => {
  if (!isPlaying) return;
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
  if (e.button === 0) isFiring = false;
  if (e.button === 2) setAimingState(false);
});

window.addEventListener('contextmenu', (e) => {
  if (isPlaying) e.preventDefault();
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Digit1' && isPlaying) {
    selectWeapon('pistol');
    return;
  }
  if (e.code === 'Digit2' && isPlaying) {
    selectWeapon('emp_carbine');
    return;
  }
  if (e.code === 'Digit3' && isPlaying) {
    selectWeapon('pulse_shotgun');
    return;
  }
  if (e.code === 'Space' && isPlaying && (isGrounded || attachedCollider) && !e.repeat && playerStamina >= 8) {
    attachedCollider = null;
    playerVy = 8.2;
    isGrounded = false;
    playerStamina = Math.max(0, playerStamina - 12);
    staminaRegenDelay = 0.55;
    return;
  }
  if (e.code === 'KeyC' && isPlaying && !e.repeat) {
    if (attachedCollider) {
      // Aperta C para descer do objeto encaixado
      attachedCollider = null;
      isGrounded = false;
    }
  }
  if (e.code === 'KeyX' && isPlaying && !e.repeat) {
    // X: subir e se encaixar em cima do objeto próximo (até 3 blocos)
    const candidates: ColliderBody[] = [
      { position: npc.root.position, radius: 0.42, blocks: 3, climbable: true },
      { position: npcMan.root.position, radius: 0.42, blocks: 3, climbable: true },
      ...(spiderRobot.isAlive
        ? [{ position: spiderRobot.root.position, radius: 0.62, blocks: 1, climbable: true }]
        : []),
    ];
    for (const c of candidates) {
      if (c.blocks <= MAX_CLIMB_BLOCKS) {
        const dx = player.root.position.x - c.position.x;
        const dz = player.root.position.z - c.position.z;
        const d = Math.hypot(dx, dz);
        if (d < c.radius + 1.05) {
          attachedCollider = c;
          attachOffsetX = 0;
          attachOffsetZ = 0;
          player.root.position.set(c.position.x, c.blocks * BLOCK_HEIGHT, c.position.z);
          playerVy = 0;
          isGrounded = true;
          break;
        }
      }
    }
    return;
  }
  if (e.code === 'KeyV' && isPlaying && !e.repeat) {
    toggleCameraMode();
    return;
  }
  if (e.code === 'KeyJ' && isPlaying && !e.repeat) {
    toggleJacket();
    return;
  }
  if (e.code === 'KeyH' && isPlaying && !e.repeat) {
    toggleHat();
    return;
  }
  if (e.code === 'Escape' && isPlaying) {
    setMenuOpen(true);
    return;
  }
  keys.add(e.code);
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

window.addEventListener('mousemove', (e) => {
  if (!isPlaying) return;
  if (document.pointerLockElement === canvas) {
    cameraController.addLookDelta(e.movementX, e.movementY);
  }
});

window.addEventListener(
  'wheel',
  (e) => {
    if (!isPlaying) return;
    const { modeChanged, mode } = cameraController.addZoomDelta(e.deltaY);
    if (modeChanged) {
      syncDirectionOnModeSwitch(mode);
      player.setBodyVisible(mode === 'third_person');
      updateCameraButtonLabel();
    }
  },
  { passive: true },
);

window.addEventListener('resize', () => {
  gameRenderer.resize();
});

let lastTime = performance.now();
let elapsed = 0;

function gameLoop(now: number): void {
  requestAnimationFrame(gameLoop);

  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  let isMoving = false;
  let isSprinting = false;
  fireCooldown = Math.max(0, fireCooldown - dt);
  aimAlignTimer = Math.max(0, aimAlignTimer - dt);
  npcFlinchTimer = Math.max(0, npcFlinchTimer - dt);
  staminaRegenDelay = Math.max(0, staminaRegenDelay - dt);

  if (isPlaying) {
    if (keys.has('KeyE')) cameraController.addLookDelta(14, 0);

    const isCrouching = keys.has('KeyC') && !attachedCollider;
    player.setCrouching(isCrouching);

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
      isSprinting = wantsSprint && playerStamina > 1;
      if (isSprinting) {
        playerStamina = Math.max(0, playerStamina - 22 * dt);
        staminaRegenDelay = 0.65;
      }

      const len = Math.hypot(inputX, inputZ);
      inputX /= len;
      inputZ /= len;

      const sin = Math.sin(cameraController.yaw);
      const cos = Math.cos(cameraController.yaw);
      const moveX = inputX * cos + inputZ * sin;
      const moveZ = -inputX * sin + inputZ * cos;

      const speed = isSprinting && !isAiming ? 8.4 : isAiming ? 3.4 : 4.8;
      player.root.position.x += moveX * speed * dt;
      player.root.position.z += moveZ * speed * dt;

      // Mundo contínuo (fim = início): ao cruzar a borda, envolve suavemente sem corte na câmera
      const prevX = player.root.position.x;
      const prevZ = player.root.position.z;
      const wrappedX = wrapCoord(prevX);
      const wrappedZ = wrapCoord(prevZ);
      if (wrappedX !== prevX || wrappedZ !== prevZ) {
        const shiftX = wrappedX - prevX;
        const shiftZ = wrappedZ - prevZ;
        player.root.position.x = wrappedX;
        player.root.position.z = wrappedZ;
        cameraController.shiftBy(shiftX, shiftZ);
      }

      if (!isAiming && aimAlignTimer <= 0) {
        playerTargetAngle = Math.atan2(moveX, moveZ);
      }
    }

    if (!isSprinting && staminaRegenDelay <= 0) {
      const regenRate = isMoving ? 10 : 18;
      playerStamina = Math.min(100, playerStamina + regenRate * dt);
    }

    hpFill.style.width = `${Math.round(playerHp)}%`;
    hpText.textContent = String(Math.round(playerHp));
    staminaFill.style.width = `${Math.round(playerStamina)}%`;
    staminaText.textContent = String(Math.round(playerStamina));

    // Física do pulo + colisão + escalada em blocos (até 3 blocos = altura do player)
    const colliders: ColliderBody[] = [
      { position: npc.root.position, radius: 0.42, blocks: 3, isStatic: true },
      { position: npcMan.root.position, radius: 0.42, blocks: 3, isStatic: true },
    ];
    if (spiderRobot.isAlive) {
      colliders.push({
        position: spiderRobot.root.position,
        radius: 0.62,
        blocks: 1,
        climbable: true,
      });
    }
    for (const peer of remotePeers.values()) {
      colliders.push({ position: peer.character.root.position, radius: 0.42, blocks: 3, isStatic: true });
    }

    player.getMuzzleWorldPosition(tmpMuzzle);
    const { supportY, climbToY } = resolvePlayerCollisions(
      player.root.position,
      0.42,
      playerVy,
      isMoving,
      colliders,
      tmpMuzzle,
      0.16,
    );

    if (attachedCollider) {
      // Fixado em cima do objeto (acompanha o objeto mesmo se ele se mover)
      player.root.position.x = attachedCollider.position.x + attachOffsetX;
      player.root.position.z = attachedCollider.position.z + attachOffsetZ;
      player.root.position.y = attachedCollider.blocks * BLOCK_HEIGHT;
      player.setClimbing(false);
      isGrounded = true;
    } else if (climbToY !== null) {
      // Escalada suave até o topo do bloco
      player.root.position.y = THREE.MathUtils.lerp(
        player.root.position.y,
        climbToY + 0.02,
        1 - Math.exp(-16 * dt),
      );
      playerVy = Math.max(0, playerVy * 0.5);
      isGrounded = false;
    } else if (player.root.position.y > supportY || playerVy > 0) {
      isGrounded = false;
      playerVy -= 24.5 * dt;
      player.root.position.y += playerVy * dt;
      if (player.root.position.y <= supportY) {
        player.root.position.y = supportY;
        playerVy = 0;
        isGrounded = true;
      }
    } else {
      player.root.position.y = supportY;
      isGrounded = true;
    }

    // Disparo
    if (isFiring && fireCooldown <= 0) {
      fireWeapon();
    }

    player.setAimPitch(cameraController.pitch);
    // Torção sutil do torso e cabeça quando a câmera olha para trás em 3ª pessoa
    if (cameraController.mode === 'third_person' && !isAiming && !isFiring && aimAlignTimer <= 0) {
      let twist = ((cameraController.yaw + Math.PI - player.root.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (twist < -Math.PI) twist += Math.PI * 2;
      player.setLookTwist(twist);
    } else {
      player.setLookTwist(0);
    }

    // Só vira para o ponto de mira ao atirar ou mirar (botão direito); fora isso, câmera livre
    if (cameraController.mode === 'first_person' || isAiming || aimAlignTimer > 0) {
      player.root.rotation.y = lerpAngle(
        player.root.rotation.y,
        cameraController.yaw + Math.PI,
        1 - Math.exp(-24 * dt),
      );
    } else {
      player.root.rotation.y = lerpAngle(
        player.root.rotation.y,
        playerTargetAngle,
        1 - Math.exp(-14 * dt),
      );
    }
  } else {
    cameraController.yaw = Math.sin(elapsed * 0.25) * 0.45;
  }

  // Mantém NPC e Robô Aranha na posição mais próxima do jogador no mundo contínuo (sem teleporte visual)
  npc.root.position.x = nearestWrappedCoord(npc.root.position.x, player.root.position.x);
  npc.root.position.z = nearestWrappedCoord(npc.root.position.z, player.root.position.z);
  npcMan.root.position.x = nearestWrappedCoord(npcMan.root.position.x, player.root.position.x);
  npcMan.root.position.z = nearestWrappedCoord(npcMan.root.position.z, player.root.position.z);
  spiderRobot.root.position.x = nearestWrappedCoord(
    spiderRobot.root.position.x,
    player.root.position.x,
  );
  spiderRobot.root.position.z = nearestWrappedCoord(
    spiderRobot.root.position.z,
    player.root.position.z,
  );

  // NPC olha suavemente na direção do jogador quando próximo
  const toPlayerX = player.root.position.x - npc.root.position.x;
  const toPlayerZ = player.root.position.z - npc.root.position.z;
  const distToNpc = Math.hypot(toPlayerX, toPlayerZ);
  if (distToNpc < 14) {
    const npcTargetYaw = Math.atan2(toPlayerX, toPlayerZ);
    npc.root.rotation.y = lerpAngle(npc.root.rotation.y, npcTargetYaw, 1 - Math.exp(-5 * dt));
  }
  npc.root.rotation.x = npcFlinchTimer > 0 ? Math.sin(npcFlinchTimer * 40) * 0.14 : 0;

  const animSpeed = !isMoving ? 0 : isSprinting ? 1.55 : 1;
  player.updateAnimation(elapsed, animSpeed, isGrounded, dt);
  npc.updateAnimation(elapsed + 1.1, 0, true, dt);
  npcMan.updateAnimation(elapsed + 2.2, 0, true, dt);
  cameraController.update(player.root.position, dt, elapsed, isMoving);
  planetCurvatureUniforms.uPlanetOrigin.value.copy(player.root.position);
  world.update(elapsed, cameraController.camera.position);

  tmpNpcCenter.set(npc.root.position.x, npc.root.position.y + 0.85, npc.root.position.z);
  tmpSpiderCenter.set(
    spiderRobot.root.position.x,
    spiderRobot.root.position.y + 0.62,
    spiderRobot.root.position.z,
  );

  if (isPlaying) {
    spiderRobot.update(
      dt,
      elapsed,
      player.root.position,
      (dmg) => {
        playerHp = Math.max(0, playerHp - dmg);
        if (playerHp <= 0) {
          playerHp = 100;
          player.root.position.set(0, 0, 6);
        }
      },
      (origin, dir) => {
        projectileSystem.spawnShot(origin, dir, 1, 0.02, 26, '#ff2b24', 6, hitTargets[1]);
      },
    );
  } else {
    spiderRobot.update(dt, elapsed, npc.root.position, () => {});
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
      x: player.root.position.x,
      y: player.root.position.y,
      z: player.root.position.z,
      rotY: player.root.rotation.y,
      weapon: activeWeapon,
      aiming: isAiming,
      aimPitch: cameraController.pitch,
      moving: isMoving,
      sprinting: isSprinting,
      grounded: isGrounded,
    },
    {
      x: spiderRobot.root.position.x,
      z: spiderRobot.root.position.z,
      rotY: spiderRobot.root.rotation.y,
      hp: spiderRobot.hp,
      isAlive: spiderRobot.isAlive,
    },
  );

  projectileSystem.update(dt, hitTargets);
  gameRenderer.render(scene, cameraController.camera);
}

requestAnimationFrame(gameLoop);


// Central de instalação: PWA no navegador e links para os pacotes nativos.
const downloadModal = document.getElementById('download-modal') as HTMLElement;
const btnDownload = document.getElementById('btn-download') as HTMLButtonElement;
const btnDownloadClose = document.getElementById('btn-download-close') as HTMLButtonElement;
const btnInstallWeb = document.getElementById('btn-install-web') as HTMLButtonElement;
const installHelp = document.getElementById('install-help') as HTMLParagraphElement;
let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

btnDownload.addEventListener('click', () => downloadModal.classList.remove('hidden'));
btnDownloadClose.addEventListener('click', () => downloadModal.classList.add('hidden'));
downloadModal.addEventListener('click', (event) => {
  if (event.target === downloadModal) downloadModal.classList.add('hidden');
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event as BeforeInstallPromptEvent;
});

btnInstallWeb.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    installHelp.textContent = choice.outcome === 'accepted'
      ? 'Instalação iniciada pelo navegador.'
      : 'Instalação cancelada. Você pode tentar novamente pelo menu do navegador.';
    deferredInstallPrompt = null;
    return;
  }

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  installHelp.textContent = isIOS
    ? 'No Safari: toque em Compartilhar e depois em Adicionar à Tela de Início.'
    : 'No Chrome ou Edge: abra o menu do navegador e escolha Instalar aplicativo ou Criar atalho.';
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
      console.warn('Não foi possível registrar o modo instalável:', error);
    });
  });
}
