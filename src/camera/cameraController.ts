import * as THREE from 'three';
import type { WeaponId } from '../entities/weapons';

export type CameraMode = 'third_person' | 'first_person';

export class CameraController {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'third_person';
  yaw = 0;
  pitch = 0.14;
  distance = 3.1;

  private smoothPos = new THREE.Vector3(0.68, 1.8, 7.1);
  private smoothLook = new THREE.Vector3(0.68, 1.35, -14);
  private readonly _eyePos = new THREE.Vector3();
  private readonly _lookDir = new THREE.Vector3();
  private readonly _aimTarget = new THREE.Vector3();
  private readonly _desiredPos = new THREE.Vector3();
  private readonly _euler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly _worldQuaternion = new THREE.Quaternion();
  private readonly _parentWorldQuaternion = new THREE.Quaternion();
  private recoilZ = 0;

  /** Recebe uma posição em coordenadas de mundo e converte para o espaço local do Player. */
  private setWorldPosition(position: THREE.Vector3): void {
    const parent = this.camera.parent;
    if (parent) {
      parent.updateWorldMatrix(true, false);
      this.camera.position.copy(position);
      parent.worldToLocal(this.camera.position);
    } else {
      this.camera.position.copy(position);
    }
  }

  /** Mantém a orientação calculada em mundo mesmo quando a câmera é filha do Player. */
  private setWorldQuaternion(quaternion: THREE.Quaternion): void {
    const parent = this.camera.parent;
    if (parent) {
      parent.getWorldQuaternion(this._parentWorldQuaternion);
      this.camera.quaternion.copy(this._parentWorldQuaternion.invert().multiply(quaternion));
    } else {
      this.camera.quaternion.copy(quaternion);
    }
  }
  private isAiming = false;
  private snapNextFrame = true;

  setRenderDistance(farDistance: number): void {
    const nextFar = Math.max(24, farDistance + 8);
    if (Math.abs(this.camera.far - nextFar) > 0.5) {
      this.camera.far = nextFar;
      this.camera.updateProjectionMatrix();
    }
  }

  setAiming(aiming: boolean): void {
    this.isAiming = aiming;
  }

  shiftBy(dx: number, dz: number): void {
    this.smoothPos.x += dx;
    this.smoothPos.z += dz;
    this.smoothLook.x += dx;
    this.smoothLook.z += dz;
  }

  constructor(fov = 56, _initialWeapon: WeaponId = 'emp_carbine') {
    this.camera = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.08,
      72,
    );
    this.camera.layers.enable(0);
    this.camera.layers.enable(1);
  }

  setWeapon(_id: WeaponId): void {
    // Sem arma imaginária na câmera: usa sempre a arma real do personagem no mundo
  }

  triggerRecoil(amount: number): void {
    this.recoilZ = Math.min(0.14, this.recoilZ + amount * 0.4);
  }

  getFirstPersonMuzzleWorldPosition(out: THREE.Vector3): THREE.Vector3 {
    this.camera.updateMatrixWorld(true);
    return this.camera.getWorldPosition(out);
  }

  toggleMode(): CameraMode {
    // Alterna entre os 3 tipos: 3P Próxima (limite sem virar 1P) -> 3P Out Zoom Máximo -> 1ª Pessoa
    if (this.mode === 'third_person') {
      if (this.distance < 8.0) {
        this.distance = 14.0;
        this.snapNextFrame = true;
        return this.mode;
      }
      return this.setMode('first_person');
    }
    this.distance = 2.05;
    return this.setMode('third_person');
  }

  setMode(next: CameraMode): CameraMode {
    if (this.mode === next) return this.mode;
    this.mode = next;
    this.snapNextFrame = true;
    if (this.mode === 'first_person') {
      this.pitch = THREE.MathUtils.clamp(this.pitch, -1.36, 1.36);
      this.camera.fov = 68;
      this.camera.layers.disable(1);
    } else {
      this.pitch = THREE.MathUtils.clamp(this.pitch, -1.52, 1.52);
      this.distance = Math.max(2.2, this.distance);
      this.camera.fov = 56;
      this.camera.layers.enable(1);
    }
    this.camera.updateProjectionMatrix();
    return this.mode;
  }

  addLookDelta(dx: number, dy: number, sensitivity = 0.0026): void {
    this.yaw -= dx * sensitivity;
    const minPitch = this.mode === 'first_person' ? -1.36 : -1.52;
    const maxPitch = this.mode === 'first_person' ? 1.36 : 1.52;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * sensitivity, minPitch, maxPitch);
  }

  addZoomDelta(wheelDeltaY: number): { modeChanged: boolean; mode: CameraMode } {
    if (this.mode === 'first_person') {
      if (wheelDeltaY > 0) {
        this.distance = 2.4;
        this.setMode('third_person');
        return { modeChanged: true, mode: this.mode };
      }
      return { modeChanged: false, mode: this.mode };
    }

    const nextDist = this.distance + wheelDeltaY * 0.0045;
    if (nextDist < 2.0 && wheelDeltaY < 0) {
      this.distance = 2.05;
      this.setMode('first_person');
      return { modeChanged: true, mode: this.mode };
    }

    this.distance = THREE.MathUtils.clamp(nextDist, 2.05, 14.0);
    return { modeChanged: false, mode: this.mode };
  }

  update(
    targetPosition: THREE.Vector3,
    dt: number,
    time: number,
    isMoving: boolean,
  ): void {
    const blend = 1 - Math.exp(-14 * dt);
    this.recoilZ = THREE.MathUtils.lerp(this.recoilZ, 0, 1 - Math.exp(-18 * dt));

    const targetFov =
      this.mode === 'first_person' ? (this.isAiming ? 50 : 68) : this.isAiming ? 42 : 56;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 1 - Math.exp(-14 * dt));
      this.camera.updateProjectionMatrix();
    }

    if (this.mode === 'first_person') {
      const bobY = isMoving ? Math.sin(time * 11) * 0.025 : Math.sin(time * 2.2) * 0.004;
      const forwardX = -Math.sin(this.yaw);
      const forwardZ = -Math.cos(this.yaw);
      // Recuo frontal constante: a inclinação vertical não altera a distância
      // da câmera em relação ao personagem.
      const forwardOffset = 0.42;

      this._eyePos.set(
        targetPosition.x + forwardX * forwardOffset,
        targetPosition.y + 1.44 + bobY,
        targetPosition.z + forwardZ * forwardOffset,
      );

      // Posição fixa sem atraso na 1ª pessoa para nunca cruzar o peito/braço durante corrida ou giro rápido
      this.smoothPos.copy(this._eyePos);
      this.snapNextFrame = false;
      this.setWorldPosition(this._eyePos);

      this._euler.set(this.pitch, this.yaw, 0);
      this._worldQuaternion.setFromEuler(this._euler);
      this.setWorldQuaternion(this._worldQuaternion);
      return;
    }

    const forwardX = -Math.sin(this.yaw);
    const forwardZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    const cosPitch = Math.cos(this.pitch);
    const sinPitch = Math.sin(this.pitch);

    this._lookDir.set(
      forwardX * cosPitch,
      sinPitch,
      forwardZ * cosPitch,
    ).normalize();

    this._eyePos.set(
      targetPosition.x,
      targetPosition.y + 1.44,
      targetPosition.z,
    );

    this._aimTarget.copy(this._eyePos).addScaledVector(this._lookDir, 28);

    const rawZoom = THREE.MathUtils.clamp((this.distance - 2.3) / (14.0 - 2.3), 0, 1);
    const centerBlend = rawZoom * rawZoom * (3 - 2 * rawZoom);
    const shoulderRight = THREE.MathUtils.lerp(0.68, 0.0, centerBlend);
    const extraHeight = THREE.MathUtils.lerp(0.12, 1.76, centerBlend);

    this._desiredPos.set(
      this._eyePos.x - forwardX * this.distance + rightX * shoulderRight,
      Math.max(0.45, this._eyePos.y - sinPitch * this.distance + extraHeight),
      this._eyePos.z - forwardZ * this.distance + rightZ * shoulderRight,
    );

    if (this.snapNextFrame) {
      this.smoothPos.copy(this._desiredPos);
      this.smoothLook.copy(this._aimTarget);
      this.snapNextFrame = false;
    } else {
      this.smoothPos.lerp(this._desiredPos, blend);
      this.smoothLook.lerp(this._aimTarget, 1 - Math.exp(-28 * dt));
    }
    this.setWorldPosition(this.smoothPos);
    this.camera.lookAt(this.smoothLook);
  }
}
