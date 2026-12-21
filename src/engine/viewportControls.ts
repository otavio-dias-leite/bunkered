import * as THREE from 'three';

export type GizmoTool = 'select' | 'move' | 'rotate' | 'scale';

export class EditorViewportController {
  readonly camera: THREE.PerspectiveCamera;
  readonly selectionBox: THREE.BoxHelper;
  readonly gridHelper: THREE.GridHelper;
  readonly axisGizmo: THREE.AxesHelper;

  tool: GizmoTool = 'move';
  snapEnabled = true;
  snapStep = 0.25;

  private yaw = 0;
  private pitch = -0.35;
  private flyPos = new THREE.Vector3(0, 5.2, 11.5);
  private flyKeys = new Set<string>();
  private isRightDragging = false;
  private isMiddleDragging = false;
  private isGizmoDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private selectedObj: THREE.Object3D | null = null;
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private dragOffset = new THREE.Vector3();
  private raycaster = new THREE.Raycaster();

  constructor(scene: THREE.Scene) {
    this.camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      85,
    );
    this.camera.position.copy(this.flyPos);

    this.selectionBox = new THREE.BoxHelper(new THREE.Object3D(), '#ff9f1c');
    this.selectionBox.visible = false;
    scene.add(this.selectionBox);

    this.gridHelper = new THREE.GridHelper(64, 64, '#478cbf', '#2d3748');
    this.gridHelper.position.y = 0.012;
    this.gridHelper.visible = false;
    scene.add(this.gridHelper);

    this.axisGizmo = new THREE.AxesHelper(1.25);
    this.axisGizmo.visible = false;
    scene.add(this.axisGizmo);
  }

  setVisible(visible: boolean): void {
    this.gridHelper.visible = visible;
    this.selectionBox.visible = visible && Boolean(this.selectedObj);
    this.axisGizmo.visible = visible && Boolean(this.selectedObj);
  }

  setSelectedObject(obj: THREE.Object3D | null): void {
    this.selectedObj = obj;
    if (obj && obj.type !== 'Scene') {
      this.selectionBox.setFromObject(obj);
      this.selectionBox.visible = this.gridHelper.visible;
      this.axisGizmo.position.copy(obj.position);
      this.axisGizmo.position.y += 0.05;
      this.axisGizmo.visible = this.gridHelper.visible;
    } else {
      this.selectionBox.visible = false;
      this.axisGizmo.visible = false;
    }
  }

  onKeyDown(code: string): void {
    this.flyKeys.add(code);
  }

  onKeyUp(code: string): void {
    this.flyKeys.delete(code);
  }

  handleMouseDown(
    e: MouseEvent,
    canvas: HTMLCanvasElement,
    pickables: Array<{ id: string; object: THREE.Object3D }>,
    onSelectId: (id: string) => void,
  ): void {
    const rect = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );

    if (e.button === 2) {
      this.isRightDragging = true;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      return;
    }

    if (e.button === 1) {
      this.isMiddleDragging = true;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      return;
    }

    if (e.button === 0) {
      this.raycaster.setFromCamera(ndc, this.camera);
      const roots = pickables.map((p) => p.object).filter((o) => o.type !== 'Scene' && o.visible);
      const hits = this.raycaster.intersectObjects(roots, true);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        // Escolhe o nó mais profundo da hierarquia atingido pelo raio.
        // Assim, clicar numa peça seleciona a peça, não o objeto-pai inteiro.
        let matched: (typeof pickables)[number] | undefined;
        let matchedDepth = Number.POSITIVE_INFINITY;
        for (const candidate of pickables) {
          if (candidate.object.type === 'Scene' || !candidate.object.visible) continue;
          let cur: THREE.Object3D | null = hitObj;
          let depth = 0;
          let containsHit = false;
          while (cur) {
            if (cur === candidate.object) {
              containsHit = true;
              break;
            }
            depth++;
            cur = cur.parent;
          }
          if (containsHit && depth < matchedDepth) {
            matched = candidate;
            matchedDepth = depth;
          }
        }
        if (matched) {
          onSelectId(matched.id);
          if (this.tool !== 'select') {
            this.isGizmoDragging = true;
            this.dragStartX = e.clientX;
            this.dragStartY = e.clientY;
            this.dragPlane.setFromNormalAndCoplanarPoint(
              new THREE.Vector3(0, 1, 0),
              matched.object.position,
            );
            const pt = new THREE.Vector3();
            if (this.raycaster.ray.intersectPlane(this.dragPlane, pt)) {
              this.dragOffset.copy(matched.object.position).sub(pt);
            }
          }
        }
      }
    }
  }

  handleMouseMove(
    e: MouseEvent,
    canvas: HTMLCanvasElement,
    onTransformChanged: () => void,
  ): void {
    const dx = e.clientX - this.dragStartX;
    const dy = e.clientY - this.dragStartY;

    if (this.isRightDragging) {
      this.yaw -= dx * 0.0045;
      this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0045, -1.48, 1.48);
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      return;
    }

    if (this.isMiddleDragging) {
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      this.flyPos.addScaledVector(right, -dx * 0.025);
      this.flyPos.y += dy * 0.025;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      return;
    }

    if (this.isGizmoDragging && this.selectedObj && this.selectedObj.type !== 'Scene') {
      if (this.tool === 'move') {
        const rect = canvas.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1,
        );
        this.raycaster.setFromCamera(ndc, this.camera);
        const pt = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.dragPlane, pt)) {
          pt.add(this.dragOffset);
          if (this.snapEnabled) {
            pt.x = Math.round(pt.x / this.snapStep) * this.snapStep;
            pt.z = Math.round(pt.z / this.snapStep) * this.snapStep;
          }
          this.selectedObj.position.x = pt.x;
          this.selectedObj.position.z = pt.z;
          onTransformChanged();
        }
      } else if (this.tool === 'rotate') {
        this.selectedObj.rotation.y += dx * 0.012;
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        onTransformChanged();
      } else if (this.tool === 'scale') {
        const delta = (dx - dy) * 0.008;
        const next = Math.max(0.2, Math.min(5, this.selectedObj.scale.x + delta));
        this.selectedObj.scale.setScalar(next);
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        onTransformChanged();
      }
    }
  }

  handleMouseUp(): void {
    this.isRightDragging = false;
    this.isMiddleDragging = false;
    this.isGizmoDragging = false;
  }

  handleWheel(deltaY: number): void {
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    this.flyPos.addScaledVector(forward, -deltaY * 0.012);
    this.flyPos.y = Math.max(0.6, this.flyPos.y);
  }

  update(dt: number): void {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
    this.camera.quaternion.copy(q);

    if (this.isRightDragging) {
      const speed = (this.flyKeys.has('ShiftLeft') ? 16 : 8) * dt;
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
      if (this.flyKeys.has('KeyW')) this.flyPos.addScaledVector(forward, speed);
      if (this.flyKeys.has('KeyS')) this.flyPos.addScaledVector(forward, -speed);
      if (this.flyKeys.has('KeyD')) this.flyPos.addScaledVector(right, speed);
      if (this.flyKeys.has('KeyA')) this.flyPos.addScaledVector(right, -speed);
      if (this.flyKeys.has('KeyE')) this.flyPos.y += speed;
      if (this.flyKeys.has('KeyQ')) this.flyPos.y -= speed;
      this.flyPos.y = Math.max(0.4, this.flyPos.y);
    }

    this.camera.position.copy(this.flyPos);

    if (this.selectedObj && this.selectedObj.type !== 'Scene' && this.gridHelper.visible) {
      this.selectionBox.update();
      this.axisGizmo.position.copy(this.selectedObj.position);
      this.axisGizmo.position.y += 0.05;
    }
  }
}
