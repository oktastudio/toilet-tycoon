import type { GameObjects, Scene } from "phaser";
import { eventBus } from "../bridge/eventBus";
import { INTERACTION, TEXTURE_KEYS } from "../config/constants";
import { OBJECT_FRAMES } from "../config/objects";
import type { ObjectDefinition } from "../config/objects";
import type { Player } from "../entities/Player";
import { WorldObject } from "../entities/WorldObject";

/**
 * Membuat objek dunia dari data, memilih objek terdekat dalam jangkauan pemain,
 * menampilkan penanda di atasnya, dan menjalankan interaksi saat diminta lewat event bus.
 */
export class InteractionSystem {
  private readonly player: Player;
  private readonly objects: WorldObject[];
  private readonly prompt: GameObjects.Image;
  private readonly offInteract: () => void;
  private current: WorldObject | null = null;

  constructor(scene: Scene, player: Player, definitions: ObjectDefinition[]) {
    this.player = player;
    this.objects = definitions.map((def) => new WorldObject(scene, def));

    this.prompt = scene.add
      .image(0, 0, TEXTURE_KEYS.OBJECTS, OBJECT_FRAMES.PROMPT)
      .setDepth(20)
      .setVisible(false);
    scene.tweens.add({
      targets: this.prompt,
      alpha: { from: 0.55, to: 1 },
      duration: 500,
      yoyo: true,
      repeat: -1,
    });

    this.offInteract = eventBus.on("input:interact", () => this.interact());
  }

  /** Dipanggil tiap frame. */
  update(): void {
    let nearest: WorldObject | null = null;
    let nearestDistance = INTERACTION.RANGE;

    for (const obj of this.objects) {
      const d = obj.distanceTo(this.player.x, this.player.y);
      if (d <= nearestDistance) {
        nearest = obj;
        nearestDistance = d;
      }
    }

    if (nearest !== this.current) {
      this.current = nearest;
      this.refreshTarget();
    }
  }

  destroy(): void {
    this.offInteract();
    this.current = null;
    eventBus.emit("interaction:target", null);
  }

  private interact(): void {
    if (!this.current) return;
    const message = this.current.interact();
    eventBus.emit("interaction:performed", { id: this.current.id, message });
    this.refreshTarget();
  }

  private refreshTarget(): void {
    if (this.current) {
      this.prompt
        .setPosition(this.current.x, this.current.y - INTERACTION.PROMPT_OFFSET_Y)
        .setVisible(true);
      eventBus.emit("interaction:target", { id: this.current.id, label: this.current.getLabel() });
    } else {
      this.prompt.setVisible(false);
      eventBus.emit("interaction:target", null);
    }
  }
}
