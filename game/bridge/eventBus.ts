/**
 * Event bus kecil sebagai jembatan React <-> Phaser.
 * React dan Phaser tidak saling mengimpor, keduanya hanya memakai bus ini.
 */

export type MoveVector = { x: number; y: number };

export type GameEvents = {
  "game:ready": { phaserVersion: string; scene: string };
  "game:fps": { fps: number };
  /** Pemain berpindah zona (ruang, area parkir, dan sebagainya). */
  "game:zone": { name: string };
  /** Arah gerak dari joystick virtual React. Nilai -1 sampai 1, (0,0) berarti diam. */
  "input:move": MoveVector;
};

type AnyListener = (payload: unknown) => void;

class EventBus {
  private listeners = new Map<keyof GameEvents, Set<AnyListener>>();

  on<K extends keyof GameEvents>(
    event: K,
    listener: (payload: GameEvents[K]) => void
  ): () => void {
    const fn = listener as unknown as AnyListener;
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set<AnyListener>();
      this.listeners.set(event, set);
    }
    set.add(fn);
    return () => {
      set?.delete(fn);
    };
  }

  emit<K extends keyof GameEvents>(event: K, payload: GameEvents[K]): void {
    this.listeners.get(event)?.forEach((fn) => fn(payload));
  }
}

export const eventBus = new EventBus();
