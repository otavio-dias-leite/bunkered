import * as THREE from 'three';

interface ActiveProjectile {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  damage: number;
  life: number;
  ignoreTarget?: HitTarget;
}

interface ImpactParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

export interface HitTarget {
  center: THREE.Vector3;
  radius: number;
  onHit: (damage: number) => void;
}

export class ProjectileSystem {
  private projectiles: ActiveProjectile[] = [];
  private particles: ImpactParticle[] = [];
  private flashMesh: THREE.Mesh;
  private flashTimer = 0;

  private readonly projGeo = new THREE.SphereGeometry(0.065, 10, 8);
  private readonly partGeo = new THREE.SphereGeometry(0.045, 8, 6);
  private readonly segment = new THREE.Vector3();
  private readonly closest = new THREE.Vector3();
  private readonly hitPoint = new THREE.Vector3();

  constructor(private scene: THREE.Scene) {
    this.flashMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 8),
      new THREE.MeshBasicMaterial({ color: '#fff3b8' }),
    );
    this.flashMesh.visible = false;
    this.scene.add(this.flashMesh);
  }

  spawnShot(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    pellets: number,
    spread: number,
    speed: number,
    colorHex: string,
    damage = 18,
    ignoreTarget?: HitTarget,
  ): void {
    if (![origin.x, origin.y, origin.z, direction.x, direction.y, direction.z, speed, damage].every(Number.isFinite)) {
      return;
    }

    const baseDirection = direction.clone();
    if (baseDirection.lengthSq() < 1e-8) baseDirection.set(0, 0, -1);
    baseDirection.normalize();

    this.flashMesh.position.copy(origin);
    (this.flashMesh.material as THREE.MeshBasicMaterial).color.set(colorHex);
    this.flashMesh.visible = true;
    this.flashTimer = 0.055;

    const right = new THREE.Vector3().crossVectors(baseDirection, new THREE.Vector3(0, 1, 0));
    if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, baseDirection).normalize();
    const pelletCount = THREE.MathUtils.clamp(Math.floor(pellets), 1, 32);

    for (let i = 0; i < pelletCount; i++) {
      const mesh = new THREE.Mesh(
        this.projGeo,
        new THREE.MeshBasicMaterial({ color: colorHex }),
      );
      mesh.position.copy(origin);
      mesh.scale.set(1, 1, 2.4);

      const dir = baseDirection.clone();
      if (spread > 0) {
        const sx = (Math.random() - 0.5) * 2 * spread;
        const sy = (Math.random() - 0.5) * 2 * spread;
        dir.addScaledVector(right, sx).addScaledVector(up, sy).normalize();
      }

      mesh.lookAt(origin.clone().add(dir));
      this.scene.add(mesh);
      this.projectiles.push({
        mesh,
        vel: dir.multiplyScalar(Math.max(0, speed)),
        damage: Math.max(0, damage),
        life: 1.6,
        ignoreTarget,
      });
    }
  }

  private spawnImpact(pos: THREE.Vector3, colorHex: string): void {
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        this.partGeo,
        new THREE.MeshBasicMaterial({ color: colorHex }),
      );
      mesh.position.copy(pos);
      this.scene.add(mesh);
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 4.5,
        1.2 + Math.random() * 3.5,
        (Math.random() - 0.5) * 4.5,
      );
      this.particles.push({ mesh, vel, life: 0.35, maxLife: 0.35 });
    }
  }

  private findSegmentHit(
    from: THREE.Vector3,
    to: THREE.Vector3,
    target: HitTarget,
    radius: number,
  ): number | null {
    this.segment.subVectors(to, from);
    const lengthSq = this.segment.lengthSq();
    const t = lengthSq > 1e-8
      ? THREE.MathUtils.clamp(
          this.closest.subVectors(target.center, from).dot(this.segment) / lengthSq,
          0,
          1,
        )
      : 0;
    this.hitPoint.copy(from).addScaledVector(this.segment, t);
    return this.hitPoint.distanceToSquared(target.center) <= (target.radius + radius) ** 2
      ? t
      : null;
  }

  update(dt: number, targets: HitTarget[]): void {
    if (!Number.isFinite(dt) || dt <= 0) return;
    const step = Math.min(dt, 0.1);

    if (this.flashTimer > 0) {
      this.flashTimer -= step;
      if (this.flashTimer <= 0) this.flashMesh.visible = false;
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const previous = p.mesh.position.clone();
      p.life -= step;
      p.mesh.position.addScaledVector(p.vel, step);
      const current = p.mesh.position;
      let hitTarget: HitTarget | null = null;
      let earliestHit = Number.POSITIVE_INFINITY;

      for (const target of targets) {
        if (target === p.ignoreTarget) continue;
        const hitT = this.findSegmentHit(previous, current, target, 0.065);
        if (hitT !== null && hitT < earliestHit) {
          earliestHit = hitT;
          hitTarget = target;
        }
      }

      const crossedGround = previous.y > 0.03 && current.y <= 0.03;
      const expired = p.life <= 0;
      if (crossedGround || hitTarget || expired) {
        if (hitTarget) {
          current.copy(previous).lerp(current, earliestHit);
        } else if (crossedGround) {
          const denom = previous.y - current.y;
          const t = denom > 1e-8 ? THREE.MathUtils.clamp((previous.y - 0.03) / denom, 0, 1) : 0;
          current.copy(previous).lerp(current, t);
          current.y = 0.03;
        }

        if (crossedGround || hitTarget) {
          const col = (p.mesh.material as THREE.MeshBasicMaterial).color.getStyle();
          this.spawnImpact(current, col);
          if (hitTarget) hitTarget.onHit(p.damage);
        }
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= step;
      pt.vel.y -= 12 * step;
      pt.mesh.position.addScaledVector(pt.vel, step);
      const scale = Math.max(0.01, pt.life / pt.maxLife);
      pt.mesh.scale.setScalar(scale);

      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        (pt.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
      }
    }
  }

  dispose(): void {
    for (const projectile of this.projectiles) {
      this.scene.remove(projectile.mesh);
      (projectile.mesh.material as THREE.Material).dispose();
    }
    for (const particle of this.particles) {
      this.scene.remove(particle.mesh);
      (particle.mesh.material as THREE.Material).dispose();
    }
    this.projectiles = [];
    this.particles = [];
    this.scene.remove(this.flashMesh);
    (this.flashMesh.geometry as THREE.BufferGeometry).dispose();
    (this.flashMesh.material as THREE.Material).dispose();
    this.projGeo.dispose();
    this.partGeo.dispose();
  }
}
