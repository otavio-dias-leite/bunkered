import type { WeaponId } from '../entities/weapons';

export interface PlayerNetState {
  x: number;
  y: number;
  z: number;
  rotY: number;
  weapon: WeaponId;
  aiming: boolean;
  aimPitch: number;
  moving: boolean;
  sprinting: boolean;
  grounded: boolean;
}

export interface ShotNetEvent {
  origin: [number, number, number];
  dir: [number, number, number];
  pellets: number;
  spread: number;
  speed: number;
  color: string;
  damage: number;
}

export interface SpiderNetState {
  x: number;
  z: number;
  rotY: number;
  hp: number;
  isAlive: boolean;
}

export interface MultiplayerCallbacks {
  onPeerJoin: (id: string) => void;
  onPeerLeave: (id: string) => void;
  onPeerState: (id: string, state: PlayerNetState) => void;
  onPeerShot: (id: string, shot: ShotNetEvent) => void;
  onSpiderSync: (spider: SpiderNetState) => void;
  onCountChange: (totalPlayers: number) => void;
}

export class MultiplayerClient {
  private ws: WebSocket | null = null;
  private myId: string | null = null;
  private peers = new Set<string>();
  private sendTimer = 0;

  constructor(private callbacks: MultiplayerCallbacks) {}

  connect(): void {
    if (this.ws) return;
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${window.location.host}/ws`;

    try {
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.addEventListener('message', (ev) => {
        try {
          const msg = JSON.parse(String(ev.data)) as Record<string, unknown>;
          const type = msg.type;
          if (type === 'welcome') {
            this.myId = String(msg.id);
            const list = Array.isArray(msg.peers) ? (msg.peers as string[]) : [];
            for (const pid of list) {
              this.peers.add(pid);
              this.callbacks.onPeerJoin(pid);
            }
            this.callbacks.onCountChange(1 + this.peers.size);
          } else if (type === 'peer_join') {
            const pid = String(msg.id);
            if (pid !== this.myId && !this.peers.has(pid)) {
              this.peers.add(pid);
              this.callbacks.onPeerJoin(pid);
              this.callbacks.onCountChange(1 + this.peers.size);
            }
          } else if (type === 'peer_leave') {
            const pid = String(msg.id);
            if (this.peers.delete(pid)) {
              this.callbacks.onPeerLeave(pid);
              this.callbacks.onCountChange(1 + this.peers.size);
            }
          } else if (type === 'state') {
            const pid = String(msg.id);
            if (pid !== this.myId) {
              this.callbacks.onPeerState(pid, msg.state as PlayerNetState);
            }
          } else if (type === 'shot') {
            const pid = String(msg.id);
            if (pid !== this.myId) {
              this.callbacks.onPeerShot(pid, msg.shot as ShotNetEvent);
            }
          } else if (type === 'spider') {
            const pid = String(msg.id);
            if (pid !== this.myId) {
              this.callbacks.onSpiderSync(msg.spider as SpiderNetState);
            }
          }
        } catch {
          // Ignore malformed packet
        }
      });

      ws.addEventListener('close', () => {
        this.ws = null;
        for (const pid of this.peers) {
          this.callbacks.onPeerLeave(pid);
        }
        this.peers.clear();
        this.callbacks.onCountChange(1);
      });
    } catch {
      // Offline fallback
    }
  }

  isHost(): boolean {
    if (!this.myId || this.peers.size === 0) return true;
    const myNum = Number.parseInt(this.myId.replace('p', ''), 10);
    for (const pid of this.peers) {
      const n = Number.parseInt(pid.replace('p', ''), 10);
      if (n < myNum) return false;
    }
    return true;
  }

  tick(dt: number, state: PlayerNetState, spider?: SpiderNetState): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.sendTimer += dt;
    if (this.sendTimer < 0.05) return; // 20 Hz
    this.sendTimer = 0;

    this.ws.send(JSON.stringify({ type: 'state', state }));
    if (spider && this.isHost()) {
      this.ws.send(JSON.stringify({ type: 'spider', spider }));
    }
  }

  sendShot(shot: ShotNetEvent): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify({ type: 'shot', shot }));
  }
}
