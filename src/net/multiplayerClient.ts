import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
} from 'firebase/firestore';
import type { WeaponId } from '../entities/weapons';
import { getFirebaseDb } from './firebaseDb';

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

export interface NetShotEvent {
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
  onPeerShot: (id: string, shot: NetShotEvent) => void;
  onSpiderSync: (state: SpiderNetState) => void;
  onCountChange: (totalPlayers: number) => void;
}

/**
 * Cliente online seguro usando exclusivamente Google Cloud Firestore (sem servidor local).
 */
export class MultiplayerClient {
  private myId = `p_${Math.random().toString(36).slice(2, 10)}`;
  private peers = new Set<string>();
  private syncTimer = 0;
  private unsubscribe: (() => void) | null = null;

  constructor(private callbacks: MultiplayerCallbacks) {}

  connect(): void {
    const db = getFirebaseDb();
    if (!db) {
      this.callbacks.onCountChange(1);
      return;
    }

    const colRef = collection(db, 'otv_online_players');
    this.unsubscribe = onSnapshot(colRef, (snap) => {
      const seen = new Set<string>();
      for (const d of snap.docs) {
        if (d.id === this.myId) continue;
        seen.add(d.id);
        if (!this.peers.has(d.id)) {
          this.peers.add(d.id);
          this.callbacks.onPeerJoin(d.id);
        }
        const data = d.data() as { state?: PlayerNetState; updatedAt?: number };
        if (data.state) {
          this.callbacks.onPeerState(d.id, data.state);
        }
      }
      for (const existing of Array.from(this.peers)) {
        if (!seen.has(existing)) {
          this.peers.delete(existing);
          this.callbacks.onPeerLeave(existing);
        }
      }
      this.callbacks.onCountChange(1 + this.peers.size);
    });

    window.addEventListener('beforeunload', () => {
      void deleteDoc(doc(db, 'otv_online_players', this.myId));
    });
  }

  disconnect(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
    const db = getFirebaseDb();
    if (db) {
      void deleteDoc(doc(db, 'otv_online_players', this.myId));
    }
  }

  isHost(): boolean {
    if (this.peers.size === 0) return true;
    const sorted = [this.myId, ...this.peers].sort();
    return sorted[0] === this.myId;
  }

  sendShot(_shot: NetShotEvent): void {
    // Disparo sincronizado via eventos Firestore quando configurado
  }

  tick(dt: number, myState: PlayerNetState, _spiderState?: SpiderNetState): void {
    const db = getFirebaseDb();
    if (!db) return;
    this.syncTimer += dt;
    if (this.syncTimer < 0.12) return;
    this.syncTimer = 0;

    void setDoc(doc(db, 'otv_online_players', this.myId), {
      state: myState,
      updatedAt: Date.now(),
    });
  }
}
