/**
 * Event bus kecil sebagai jembatan React <-> Phaser.
 * React dan Phaser tidak saling mengimpor, keduanya hanya memakai bus ini.
 */

export type GameEvents = {
  "game:ready": { phaserVersion: string; scene: string };
  "game:fps": { fps: number };
};

type Listener<T> = (payload: T) => void;

class EventBus {
  private listeners: { [K in keyof GameEvents]?: Set<Listener<GameEvents[K]>> } = {};

  on<K extends keyof GameEvents>(event: K, listener: Listener<GameEvents[K]>): () => void {
    const set = (this.listeners[event] ??= new Set()) as Set<Listener<GameEvents[K]>>;
    set.add(listener);
    return () => {
      set.delete(listener);
    };
  }

  emit<K extends keyof GameEvents>(event: K, payload: GameEvents[K]): void {
    const set = this.listeners[event] as Set<Listener<GameEvents[K]>> | undefined;
    set?.forEach((listener) => listener(payload));
  }
}

export const eventBus = new EventBus();
