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
    this.flashMesh.position.copy(origin);
    (this.flashMesh.material as THREE.MeshBasicMaterial).color.set(colorHex);
    this.flashMesh.visible = true;
    this.flashTimer = 0.055;

    const projMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const right = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, direction).normalize();

    for (let i = 0; i < pellets; i++) {
      const mesh = new THREE.Mesh(this.projGeo, projMat);
      mesh.position.copy(origin);
      mesh.scale.set(1, 1, 2.4);

      const dir = direction.clone();
      if (spread > 0) {
        const sx = (Math.random() - 0.5) * 2 * spread;
        const sy = (Math.random() - 0.5) * 2 * spread;
        dir.addScaledVector(right, sx).addScaledVector(up, sy).normalize();
      }

      mesh.lookAt(origin.clone().add(dir));
      this.scene.add(mesh);
      this.projectiles.push({
        mesh,
        vel: dir.multiplyScalar(speed),
        damage,
        life: 1.6,
        ignoreTarget,
      });
    }
  }

  private spawnImpact(pos: THREE.Vector3, colorHex: string): void {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(this.partGeo, mat);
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

  update(dt: number, targets: HitTarget[]): void {
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) {
        this.flashMesh.visible = false;
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.mesh.position.addScaledVector(p.vel, dt);

      const hitGround = p.mesh.position.y <= 0.03;
      let hitTarget: HitTarget | null = null;
      for (const target of targets) {
        if (target === p.ignoreTarget) continue;
        if (p.mesh.position.distanceTo(target.center) <= target.radius) {
          hitTarget = target;
          break;
        }
      }

      if (hitGround || hitTarget || p.life <= 0) {
        if (hitGround || hitTarget) {
          const col = (p.mesh.material as THREE.MeshBasicMaterial).color.getStyle();
          this.spawnImpact(p.mesh.position, col);
          if (hitTarget) hitTarget.onHit(p.damage);
        }
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      pt.vel.y -= 12 * dt;
      pt.mesh.position.addScaledVector(pt.vel, dt);
      const s = Math.max(0.01, pt.life / pt.maxLife);
      pt.mesh.scale.setScalar(s);

      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        (pt.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
      }
    }
  }
}
