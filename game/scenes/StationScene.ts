import { Scene, VERSION } from "phaser";
import type { GameObjects } from "phaser";
import { eventBus } from "../bridge/eventBus";
import { COLORS, SCENE_KEYS, TEXTURE_KEYS } from "../config/constants";

/** Scene utama SPBU. Di Tahap 01 hanya lantai uji dan label untuk memastikan engine berjalan. */
export class StationScene extends Scene {
  private floor?: GameObjects.TileSprite;
  private label?: GameObjects.Text;

  constructor() {
    super(SCENE_KEYS.STATION);
  }

  create(): void {
    const { width, height } = this.scale;

    this.floor = this.add.tileSprite(0, 0, width, height, TEXTURE_KEYS.TILE_FLOOR).setOrigin(0, 0);

    this.label = this.add
      .text(width / 2, height / 2, "Fondasi OK", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#1d2227",
        backgroundColor: "#f2b705",
        padding: { x: 16, y: 10 },
      })
      .setOrigin(0.5);

    this.scale.on("resize", this.handleResize, this);
    this.events.once("shutdown", () => {
      this.scale.off("resize", this.handleResize, this);
    });

    this.time.addEvent({
      delay: 500,
      loop: true,
      callback: () => eventBus.emit("game:fps", { fps: Math.round(this.game.loop.actualFps) }),
    });

    this.cameras.main.setBackgroundColor(COLORS.ASPAL);
    eventBus.emit("game:ready", { phaserVersion: VERSION, scene: SCENE_KEYS.STATION });
  }

  private handleResize(gameSize: { width: number; height: number }): void {
    this.floor?.setSize(gameSize.width, gameSize.height);
    this.label?.setPosition(gameSize.width / 2, gameSize.height / 2);
  }
}
