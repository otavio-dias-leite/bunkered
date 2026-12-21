import * as THREE from 'three';
import {
  addSmoothCartoonOutline,
  createMappedRoundedBox,
  loadArtTexture,
  type BoxFaceUVs,
  type UVRect,
} from '../render/textureAtlas';
import { applyPlanetCurvature } from '../world/planetCurvature';

const ATLAS_SIZE = 512;

function cell(col: number, row: number): UVRect {
  return { x: col * 128, y: row * 128, w: 128, h: 128 };
}

function uniformFaces(rect: UVRect): BoxFaceUVs {
  return { px: rect, nx: rect, py: rect, ny: rect, pz: rect, nz: rect };
}

interface SpiderLeg {
  hipPivot: THREE.Group;
  kneePivot: THREE.Group;
  baseYaw: number;
  phaseOffset: number;
}

export interface SpiderRobot {
  root: THREE.Group;
  hp: number;
  maxHp: number;
  isAlive: boolean;
  hasCollision: boolean;
  syncHpBar: () => void;
  takeDamage: (amount: number) => void;
  update: (
    dt: number,
    time: number,
    playerPos: THREE.Vector3,
    onDealDamage: (dmg: number) => void,
    onShootLaser?: (origin: THREE.Vector3, dir: THREE.Vector3) => void,
    controlled?: boolean,
    controlledMoving?: boolean,
  ) => void;
}

export function createSpiderRobot(): SpiderRobot {
  const root = new THREE.Group();

  const tex = loadArtTexture('/textures/spider_robot.png');
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.55,
    metalness: 0.25,
  });
  applyPlanetCurvature(mat);

  const eyeGlowMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: '#ff2b24',
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  applyPlanetCurvature(eyeGlowMat);

  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.54;
  root.add(bodyGroup);

  // Chassi central arredondado (6 faces únicas)
  const chassis = new THREE.Mesh(
    createMappedRoundedBox(0.84, 0.52, 0.88, 0.085, ATLAS_SIZE, ATLAS_SIZE, {
      pz: cell(0, 0),
      nz: cell(1, 0),
      px: cell(2, 0),
      nx: cell(3, 0),
      py: cell(0, 1),
      ny: cell(1, 1),
    }),
    mat,
  );
  addSmoothCartoonOutline(chassis, 0.024);
  bodyGroup.add(chassis);

  // Olho/sensor 3D saliente arredondado na frente
  const eyePod = new THREE.Mesh(
    createMappedRoundedBox(0.24, 0.24, 0.08, 0.05, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 3))),
    eyeGlowMat,
  );
  eyePod.position.set(0, 0.04, 0.43);
  addSmoothCartoonOutline(eyePod, 0.014);
  bodyGroup.add(eyePod);

  // Módulo superior do núcleo
  const topModule = new THREE.Mesh(
    createMappedRoundedBox(0.52, 0.18, 0.52, 0.05, ATLAS_SIZE, ATLAS_SIZE, {
      px: cell(3, 1),
      nx: cell(3, 1),
      pz: cell(3, 1),
      nz: cell(3, 1),
      py: cell(2, 1),
      ny: cell(1, 1),
    }),
    mat,
  );
  topModule.position.set(0, 0.31, -0.04);
  addSmoothCartoonOutline(topModule, 0.018);
  bodyGroup.add(topModule);

  // Antena arredondada
  const antenna = new THREE.Mesh(
    createMappedRoundedBox(0.06, 0.28, 0.06, 0.025, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 2))),
    mat,
  );
  antenna.position.set(-0.18, 0.5, -0.18);
  addSmoothCartoonOutline(antenna, 0.012);
  const antennaTip = new THREE.Mesh(
    createMappedRoundedBox(0.09, 0.09, 0.09, 0.035, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 3))),
    eyeGlowMat,
  );
  antennaTip.position.set(-0.18, 0.65, -0.18);
  bodyGroup.add(antenna, antennaTip);

  // 4 Pernas articuladas simétricas em X (1 em cada diagonal: FL, FR, BL, BR)
  // Em Three.js, rotation.y = yaw aponta o eixo +Z local para (sin(yaw), 0, cos(yaw))
  const legDefs: Array<{ x: number; z: number; yaw: number; phase: number }> = [
    { x: -0.36, z: 0.36, yaw: -Math.PI * 0.25, phase: 0 },       // FL (-X, +Z)
    { x: 0.36, z: 0.36, yaw: Math.PI * 0.25, phase: Math.PI },  // FR (+X, +Z)
    { x: -0.36, z: -0.36, yaw: -Math.PI * 0.75, phase: Math.PI }, // BL (-X, -Z)
    { x: 0.36, z: -0.36, yaw: Math.PI * 0.75, phase: 0 },       // BR (+X, -Z)
  ];

  const upperGeo = createMappedRoundedBox(0.16, 0.16, 0.52, 0.045, ATLAS_SIZE, ATLAS_SIZE, {
    pz: cell(0, 2),
    nz: cell(0, 2),
    px: cell(1, 2),
    nx: cell(2, 2),
    py: cell(1, 2),
    ny: cell(3, 2),
  });
  const lowerGeo = createMappedRoundedBox(0.14, 0.62, 0.14, 0.045, ATLAS_SIZE, ATLAS_SIZE, {
    pz: cell(0, 3),
    nz: cell(0, 3),
    px: cell(1, 3),
    nx: cell(1, 3),
    py: cell(2, 3),
    ny: cell(2, 3),
  });
  const jointGeo = createMappedRoundedBox(0.19, 0.19, 0.19, 0.06, ATLAS_SIZE, ATLAS_SIZE, uniformFaces(cell(3, 2)));

  const legs: SpiderLeg[] = [];
  for (const def of legDefs) {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(def.x, -0.06, def.z);
    hipPivot.rotation.y = def.yaw;

    const hipJoint = new THREE.Mesh(jointGeo, mat);
    addSmoothCartoonOutline(hipJoint, 0.015);
    hipPivot.add(hipJoint);

    const upperLeg = new THREE.Mesh(upperGeo, mat);
    upperLeg.position.set(0, 0.1, 0.26);
    upperLeg.rotation.x = -0.38;
    addSmoothCartoonOutline(upperLeg, 0.016);
    hipPivot.add(upperLeg);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, 0.2, 0.5);
    hipPivot.add(kneePivot);

    const kneeJoint = new THREE.Mesh(jointGeo, mat);
    kneeJoint.scale.setScalar(0.88);
    addSmoothCartoonOutline(kneeJoint, 0.014);
    kneePivot.add(kneeJoint);

    const lowerLeg = new THREE.Mesh(lowerGeo, mat);
    lowerLeg.position.set(0, -0.3, 0.08);
    lowerLeg.rotation.x = -0.22;
    addSmoothCartoonOutline(lowerLeg, 0.015);
    kneePivot.add(lowerLeg);

    bodyGroup.add(hipPivot);
    legs.push({
      hipPivot,
      kneePivot,
      baseYaw: def.yaw,
      phaseOffset: def.phase,
    });
  }

  // Barra de vida flutuante discreta sobre o robô
  const hpBarGroup = new THREE.Group();
  hpBarGroup.position.set(0, 1.45, 0);
  const hpBg = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.1),
    new THREE.MeshBasicMaterial({ color: '#14181f', side: THREE.DoubleSide }),
  );
  const hpFillMat = new THREE.MeshBasicMaterial({ color: '#ff4b3e', side: THREE.DoubleSide });
  const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.06), hpFillMat);
  hpFill.position.z = 0.005;
  hpBarGroup.add(hpBg, hpFill);
  root.add(hpBarGroup);

  root.traverse((child) => {
    if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  const robot: SpiderRobot = {
    root,
    hp: 100,
    maxHp: 100,
    isAlive: true,
    hasCollision: true,
    syncHpBar: () => {},
    takeDamage: () => {},
    update: () => {},
  };

  // Laser do olho disparado como tiro de partícula (sem modelo 3D)

  let hitFlashTimer = 0;
  let attackCooldown = 0;
  let laserCooldown = 1.6;
  let laserActiveTimer = 0;
  let laserDamageTick = 0;
  let attackAnimTimer = 0;
  let attackVariant = 0;
  let deathVariant = 0;
  let deathVy = 0;
  let deathVx = 0;
  let deathVz = 0;
  let respawnTimer = 0;

  const pickNonRepeating = (prev: number, count: number): number => {
    const next = Math.floor(Math.random() * (count - 1));
    return next >= prev ? next + 1 : next;
  };
  let spawnIndex = 0;
  const spawnPoints: Array<[number, number]> = [
    [6.5, -6.5],
    [-8.5, -7.5],
    [8.0, 5.5],
  ];

  // Partículas de explosão ao sumir
  interface ExplosionParticle {
    mesh: THREE.Mesh;
    vel: THREE.Vector3;
    life: number;
    maxLife: number;
  }
  const explosionParticles: ExplosionParticle[] = [];
  const particleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  const particleColors = ['#ff5522', '#ffaa22', '#ffdd44', '#444b57', '#ff2200'];
  const _eyeWorld = new THREE.Vector3();
  const _targetWorld = new THREE.Vector3();
  const _laserDir = new THREE.Vector3();
  const _deathOrigin = new THREE.Vector3(0, 0.08, 0);
  let exploded = false;

  const spawnExplosion = (origin: THREE.Vector3): void => {
    for (let i = 0; i < 28; i++) {
      const color = particleColors[i % particleColors.length];
      const pMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(particleGeo, pMat);
      mesh.position.copy(origin);
      mesh.scale.setScalar(0.6 + Math.random() * 1.1);
      root.add(mesh);

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.65;
      const speed = 3.2 + Math.random() * 5.8;
      const vel = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 2.2,
        Math.sin(phi) * Math.sin(theta) * speed,
      );
      const maxLife = 0.55 + Math.random() * 0.5;
      explosionParticles.push({ mesh, vel, life: maxLife, maxLife });
    }
  };

  robot.syncHpBar = (): void => {
    const ratio = Math.max(0.001, robot.hp / robot.maxHp);
    hpFill.scale.x = ratio;
    hpFill.position.x = -(1 - ratio) * 0.42;
    hpBarGroup.visible = robot.isAlive;
  };

  robot.takeDamage = (amount: number): void => {
    if (!robot.isAlive) return;
    robot.hp = Math.max(0, robot.hp - amount);
    hitFlashTimer = 0.11;
    robot.syncHpBar();

    if (robot.hp <= 0) {
      robot.isAlive = false;
      exploded = false;
      deathVariant = pickNonRepeating(deathVariant, 5);
      deathVy = 2.6;
      const angle = Math.random() * Math.PI * 2;
      deathVx = Math.cos(angle) * 1.8;
      deathVz = Math.sin(angle) * 1.8;
      laserActiveTimer = 0;
      respawnTimer = 3.5;
      hpBarGroup.visible = false;
    }
  };

  robot.update = (
    dt: number,
    time: number,
    playerPos: THREE.Vector3,
    onDealDamage: (dmg: number) => void,
    onShootLaser?: (origin: THREE.Vector3, dir: THREE.Vector3) => void,
    controlled = false,
    controlledMoving = false,
  ): void => {
    attackCooldown = Math.max(0, attackCooldown - dt);
    laserCooldown = Math.max(0, laserCooldown - dt);

    // Atualiza partículas de explosão ativas
    for (let i = explosionParticles.length - 1; i >= 0; i--) {
      const p = explosionParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        root.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        explosionParticles.splice(i, 1);
        continue;
      }
      p.vel.y -= 16 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += 6 * dt;
      p.mesh.rotation.y += 5 * dt;
      const alpha = Math.max(0, p.life / p.maxLife);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = alpha;
      p.mesh.scale.setScalar(0.4 + alpha * 0.9);
    }

    if (hitFlashTimer > 0) {
      hitFlashTimer -= dt;
      mat.emissive.set('#ff6a33');
      mat.emissiveIntensity = 0.65;
    } else {
      mat.emissive.set('#000000');
      mat.emissiveIntensity = 0;
    }

    if (!robot.isAlive) {
      respawnTimer -= dt;

      // Física básica de rigidbody + pernas moles ao morrer (sem girar)
      deathVy -= 19.5 * dt;
      bodyGroup.position.y += deathVy * dt;
      root.position.x += deathVx * dt;
      root.position.z += deathVz * dt;
      deathVx *= Math.exp(-5 * dt);
      deathVz *= Math.exp(-5 * dt);

      if (bodyGroup.position.y <= 0.22) {
        bodyGroup.position.y = 0.22;
        deathVy = Math.abs(deathVy) > 0.8 ? -deathVy * 0.28 : 0;
      }

      const dZ = [0.42, -0.42, 0.12, -0.12, 0.35][deathVariant];
      const dX = [0.1, -0.1, 0.45, -0.45, 0.22][deathVariant];
      bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, dZ, 1 - Math.exp(-7 * dt));
      bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, dX, 1 - Math.exp(-7 * dt));

      // Pernas ficam moles e cedem no chão
      for (const leg of legs) {
        leg.hipPivot.rotation.x = THREE.MathUtils.lerp(leg.hipPivot.rotation.x, 0.55, 1 - Math.exp(-6 * dt));
        leg.kneePivot.rotation.x = THREE.MathUtils.lerp(leg.kneePivot.rotation.x, 0.65, 1 - Math.exp(-6 * dt));
      }

      // Explode com partículas e só então desliga a colisão e some
      if (!exploded && respawnTimer <= 1.7) {
        exploded = true;
        bodyGroup.visible = false;
        robot.hasCollision = false;
        spawnExplosion(_deathOrigin);
      }

      if (respawnTimer <= 0) {
        spawnIndex = (spawnIndex + 1) % spawnPoints.length;
        const [sx, sz] = spawnPoints[spawnIndex];
        root.position.set(sx, 0, sz);
        robot.hp = robot.maxHp;
        robot.isAlive = true;
        robot.hasCollision = true;
        exploded = false;
        bodyGroup.visible = true;
        hpFill.scale.x = 1;
        hpFill.position.x = 0;
        hpBarGroup.visible = true;
        bodyGroup.position.y = 0.54;
        bodyGroup.rotation.set(0, 0, 0);
      }
      return;
    }

    // Orientar barra de vida para a câmera/jogador sem alocar Vector3 por frame
    hpBarGroup.lookAt(playerPos.x, root.position.y + 1.45, playerPos.z);

    const dx = playerPos.x - root.position.x;
    const dz = playerPos.z - root.position.z;
    const dist = Math.hypot(dx, dz);

    let isWalking = controlled ? controlledMoving : false;
    if (!controlled && dist > 0.01) {
      const targetYaw = Math.atan2(dx, dz);
      let diff = ((targetYaw - root.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      root.rotation.y += diff * (1 - Math.exp(-6 * dt));
    }

    if (!controlled && dist > 1.05 && dist < 24) {
      isWalking = true;
      const moveSpeed = 2.65;
      root.position.x += (dx / dist) * moveSpeed * dt;
      root.position.z += (dz / dist) * moveSpeed * dt;

      // Colisão do robô com o jogador (impede o robô de atravessar o player)
      const newDx = root.position.x - playerPos.x;
      const newDz = root.position.z - playerPos.z;
      const newDist = Math.hypot(newDx, newDz);
      const minSep = 1.04;
      if (newDist < minSep && newDist > 0.001 && playerPos.y < 0.5) {
        root.position.x = playerPos.x + (newDx / newDist) * minSep;
        root.position.z = playerPos.z + (newDz / newDist) * minSep;
      }

      // Raio laser contínuo dos olhos
      if (dist > 2.4 && dist < 14 && laserCooldown <= 0 && laserActiveTimer <= 0) {
        laserCooldown = 2.8;
        laserActiveTimer = 1.05;
      }
    } else if (!controlled && dist <= 1.65 && attackCooldown <= 0) {
      const isMounted = playerPos.y > 0.35;
      attackCooldown = 1.2;
      attackAnimTimer = 0.44;
      attackVariant = isMounted ? (attackVariant === 4 ? 5 : 4) : pickNonRepeating(attackVariant % 4, 4);
      onDealDamage(isMounted ? 18 : 10);
    }

    // Atualiza feixe de laser contínuo
    if (laserActiveTimer > 0) {
      laserActiveTimer -= dt;
      laserDamageTick -= dt;
      eyePod.getWorldPosition(_eyeWorld);
      _targetWorld.set(playerPos.x, playerPos.y + 0.85, playerPos.z);
      eyeGlowMat.emissiveIntensity = 3.2;

      if (laserDamageTick <= 0 && dist < 14.5) {
        laserDamageTick = 0.22;
        onDealDamage(3);
        if (onShootLaser) {
          _laserDir.copy(_targetWorld).sub(_eyeWorld).normalize();
          onShootLaser(_eyeWorld, _laserDir);
        }
      }
    }

    // 5 animações de ataque (incluindo ataque com garras p/ cima em quem está montado nele)
    if (attackAnimTimer > 0) {
      attackAnimTimer = Math.max(0, attackAnimTimer - dt);
      const t = 1 - attackAnimTimer / 0.44;
      if (attackVariant === 4 || attackVariant === 5) {
        // Ataca algo na própria cabeça com 1 ou 2 braços dianteiros
        const both = attackVariant === 4;
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, -0.4, 0.4);
        legs[0].hipPivot.rotation.x = -1.42;
        legs[0].kneePivot.rotation.x = -0.82;
        if (both) {
          legs[1].hipPivot.rotation.x = -1.42;
          legs[1].kneePivot.rotation.x = -0.82;
        }
      } else if (t < 0.45) {
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, -0.32, 0.35);
        bodyGroup.rotation.z = THREE.MathUtils.lerp(
          bodyGroup.rotation.z,
          attackVariant === 1 ? 0.25 : attackVariant === 2 ? -0.25 : 0,
          0.35,
        );
        legs[0].hipPivot.rotation.x = attackVariant === 2 ? 0 : -0.7;
        legs[1].hipPivot.rotation.x = attackVariant === 1 ? 0 : -0.7;
      } else {
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, 0.4, 0.45);
        bodyGroup.position.z = THREE.MathUtils.lerp(bodyGroup.position.z, 0.24, 0.45);
        legs[0].hipPivot.rotation.x = 0.35;
        legs[1].hipPivot.rotation.x = 0.35;
      }
      eyeGlowMat.emissiveIntensity = 3.0;
      return;
    }

    bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, 0, 0.18);
    bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, 0, 0.18);
    bodyGroup.position.z = THREE.MathUtils.lerp(bodyGroup.position.z, 0, 0.18);
    if (laserActiveTimer <= 0) eyeGlowMat.emissiveIntensity = 1.5;

    // Animação articulada das 4 pernas tocando o chão
    if (isWalking) {
      bodyGroup.position.y = 0.54 + Math.abs(Math.sin(time * 9)) * 0.035;
      for (const leg of legs) {
        const s = Math.sin(time * 9 + leg.phaseOffset);
        const lift = Math.max(0, Math.cos(time * 9 + leg.phaseOffset));
        leg.hipPivot.rotation.y = leg.baseYaw + s * 0.26;
        leg.hipPivot.rotation.x = lift * 0.16;
        leg.kneePivot.rotation.x = -lift * 0.22;
      }
    } else {
      bodyGroup.position.y = 0.54 + Math.sin(time * 2.5) * 0.015;
      for (const leg of legs) {
        leg.hipPivot.rotation.y = THREE.MathUtils.lerp(leg.hipPivot.rotation.y, leg.baseYaw, 0.15);
        leg.hipPivot.rotation.x = THREE.MathUtils.lerp(leg.hipPivot.rotation.x, 0, 0.15);
        leg.kneePivot.rotation.x = THREE.MathUtils.lerp(leg.kneePivot.rotation.x, 0, 0.15);
      }
    }
  };

  return robot;
}
