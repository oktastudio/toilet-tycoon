import type { GameObjects, Scene } from "phaser";
import { TEXTURE_KEYS, TILE_SIZE } from "../config/constants";
import type { ObjectDefinition } from "../config/objects";

const DIM_ALPHA = 0.5;

/** Objek dunia yang bisa diajak berinteraksi. Menyimpan kondisi (nyala/mati) dan visualnya. */
export class WorldObject {
  readonly id: string;
  /** Pusat objek dalam piksel. */
  readonly x: number;
  readonly y: number;

  private readonly def: ObjectDefinition;
  private on: boolean;
  private image?: GameObjects.Image;
  private dim?: GameObjects.Rectangle;

  constructor(scene: Scene, def: ObjectDefinition) {
    this.def = def;
    this.id = def.id;
    this.x = (def.tile.x + 0.5) * TILE_SIZE;
    this.y = (def.tile.y + 0.5) * TILE_SIZE;
    this.on = def.kind === "toggle" ? def.initialOn : false;

    if (def.kind === "toggle") {
      this.image = scene.add
        .image(this.x, this.y, TEXTURE_KEYS.OBJECTS, this.on ? def.frames.on : def.frames.off)
        .setDepth(6);

      if (def.dimZone) {
        const z = def.dimZone;
        this.dim = scene.add
          .rectangle(z.x * TILE_SIZE, z.y * TILE_SIZE, z.w * TILE_SIZE, z.h * TILE_SIZE, 0x000000, DIM_ALPHA)
          .setOrigin(0, 0)
          .setDepth(8);
      }
      this.applyState();
    }
  }

  distanceTo(px: number, py: number): number {
    return Math.hypot(this.x - px, this.y - py);
  }

  /** Teks tombol aksi untuk kondisi saat ini. */
  getLabel(): string {
    if (this.def.kind === "toggle") {
      return this.on ? this.def.labelTurnOff : this.def.labelTurnOn;
    }
    return this.def.label;
  }

  /** Melakukan interaksi dan mengembalikan pesan untuk pemain. */
  interact(): string {
    if (this.def.kind === "toggle") {
      this.on = !this.on;
      this.applyState();
      return this.on ? this.def.messageOn : this.def.messageOff;
    }
    return this.def.message;
  }

  private applyState(): void {
    if (this.def.kind !== "toggle") return;
    this.image?.setFrame(this.on ? this.def.frames.on : this.def.frames.off);
    this.dim?.setVisible(!this.on);
  }
}
