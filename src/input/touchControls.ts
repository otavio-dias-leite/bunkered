export interface TouchInputState {
  moveX: number;
  moveZ: number;
  isFiring: boolean;
  isAiming: boolean;
}

export interface TouchCallbacks {
  onLookDelta: (dx: number, dy: number) => void;
  onZoomDelta: (deltaY: number) => void;
  onJump: () => void;
  onCycleCamera: () => void;
}

export class TouchControls {
  readonly state: TouchInputState = {
    moveX: 0,
    moveZ: 0,
    isFiring: false,
    isAiming: false,
  };

  private joyTouchId: number | null = null;
  private lookTouchId: number | null = null;
  private lastLookX = 0;
  private lastLookY = 0;
  private pinchDist: number | null = null;

  constructor(
    container: HTMLElement,
    joyBase: HTMLElement,
    joyStick: HTMLElement,
    lookZone: HTMLElement,
    btnFire: HTMLElement,
    btnAim: HTMLElement,
    btnJump: HTMLElement,
    btnCam: HTMLElement,
    callbacks: TouchCallbacks,
  ) {
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    container.classList.toggle('touch-enabled', isTouch);

    const maxRadius = 42;

    const updateJoystick = (clientX: number, clientY: number): void => {
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
      this.state.moveX = dx / maxRadius;
      this.state.moveZ = dy / maxRadius;
    };

    const resetJoystick = (): void => {
      this.joyTouchId = null;
      joyStick.style.transform = 'translate(0px, 0px)';
      this.state.moveX = 0;
      this.state.moveZ = 0;
    };

    joyBase.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        if (!t) return;
        this.joyTouchId = t.identifier;
        updateJoystick(t.clientX, t.clientY);
      },
      { passive: false },
    );

    joyBase.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        for (const t of Array.from(e.changedTouches)) {
          if (t.identifier === this.joyTouchId) {
            updateJoystick(t.clientX, t.clientY);
          }
        }
      },
      { passive: false },
    );

    joyBase.addEventListener('touchend', resetJoystick);
    joyBase.addEventListener('touchcancel', resetJoystick);

    // Área de olhar + pinch-to-zoom com 2 dedos
    lookZone.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        if (e.touches.length === 2) {
          const a = e.touches[0];
          const b = e.touches[1];
          this.pinchDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          this.lookTouchId = null;
          return;
        }
        const t = e.changedTouches[0];
        if (!t) return;
        this.lookTouchId = t.identifier;
        this.lastLookX = t.clientX;
        this.lastLookY = t.clientY;
      },
      { passive: false },
    );

    lookZone.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        if (e.touches.length === 2 && this.pinchDist !== null) {
          const a = e.touches[0];
          const b = e.touches[1];
          const nextDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          const diff = this.pinchDist - nextDist;
          this.pinchDist = nextDist;
          callbacks.onZoomDelta(diff * 4.5);
          return;
        }
        for (const t of Array.from(e.changedTouches)) {
          if (t.identifier === this.lookTouchId) {
            const dx = t.clientX - this.lastLookX;
            const dy = t.clientY - this.lastLookY;
            this.lastLookX = t.clientX;
            this.lastLookY = t.clientY;
            callbacks.onLookDelta(dx * 1.4, dy * 1.4);
          }
        }
      },
      { passive: false },
    );

    const endLook = (e: TouchEvent): void => {
      if (e.touches.length < 2) this.pinchDist = null;
      for (const t of Array.from(e.changedTouches)) {
        if (t.identifier === this.lookTouchId) {
          this.lookTouchId = null;
        }
      }
    };
    lookZone.addEventListener('touchend', endLook);
    lookZone.addEventListener('touchcancel', endLook);

    // Botões de ação
    btnFire.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        this.state.isFiring = true;
      },
      { passive: false },
    );
    btnFire.addEventListener('touchend', () => {
      this.state.isFiring = false;
    });
    btnFire.addEventListener('touchcancel', () => {
      this.state.isFiring = false;
    });

    btnAim.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        this.state.isAiming = !this.state.isAiming;
        btnAim.classList.toggle('active', this.state.isAiming);
      },
      { passive: false },
    );

    btnJump.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        callbacks.onJump();
      },
      { passive: false },
    );

    btnCam.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        callbacks.onCycleCamera();
      },
      { passive: false },
    );
  }
}
