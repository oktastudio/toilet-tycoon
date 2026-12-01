import { Scene, VERSION } from "phaser";
import { eventBus } from "../bridge/eventBus";
import { CAMERA, COLORS, SCENE_KEYS, TEXTURE_KEYS, TILE_SIZE } from "../config/constants";
import {
  MAP_HEIGHT_PX,
  MAP_TILES,
  MAP_WIDTH_PX,
  PLAYER_SPAWN_TILE,
  SOLID_TILE_IDS,
  getZoneName,
} from "../config/map";
import { Player } from "../entities/Player";
import { InputController } from "../systems/InputController";

/** Scene utama SPBU: peta, pemain, tabrakan, kamera, dan pelacakan zona. */
export class StationScene extends Scene {
  private player?: Player;
  private controls?: InputController;
  private currentZone = "";

  constructor() {
    super(SCENE_KEYS.STATION);
  }

  create(): void {
    this.currentZone = "";

    // Peta dari data layout + tileset placeholder.
    const map = this.make.tilemap({
      data: MAP_TILES,
      tileWidth: TILE_SIZE,
      tileHeight: TILE_SIZE,
    });
    const tileset = map.addTilesetImage("spbu", TEXTURE_KEYS.TILESET, TILE_SIZE, TILE_SIZE, 0, 0);
    if (!tileset) throw new Error("Tileset SPBU gagal dibuat");
    const layer = map.createLayer(0, tileset, 0, 0);
    if (!layer) throw new Error("Layer SPBU gagal dibuat");
    layer.setCollision(SOLID_TILE_IDS);

    // Pemain dan tabrakan.
    this.physics.world.setBounds(0, 0, MAP_WIDTH_PX, MAP_HEIGHT_PX);
    this.player = new Player(
      this,
      (PLAYER_SPAWN_TILE.x + 0.5) * TILE_SIZE,
      (PLAYER_SPAWN_TILE.y + 0.5) * TILE_SIZE
    );
    this.physics.add.collider(this.player, layer);

    // Kontrol.
    this.controls = new InputController(this);

    // Kamera.
    const cam = this.cameras.main;
    cam.setBackgroundColor(COLORS.ASPAL);
    cam.setBounds(0, 0, MAP_WIDTH_PX, MAP_HEIGHT_PX);
    cam.setRoundPixels(true);
    cam.startFollow(this.player, true, CAMERA.FOLLOW_LERP, CAMERA.FOLLOW_LERP);
    this.applyZoom(this.scale.width, this.scale.height);

    this.scale.on("resize", this.handleResize, this);
    this.events.once("shutdown", () => {
      this.scale.off("resize", this.handleResize, this);
      this.controls?.destroy();
    });

    this.time.addEvent({
      delay: 500,
      loop: true,
      callback: () => eventBus.emit("game:fps", { fps: Math.round(this.game.loop.actualFps) }),
    });

    this.updateZone();
    eventBus.emit("game:ready", { phaserVersion: VERSION, scene: SCENE_KEYS.STATION });
  }

  update(): void {
    if (!this.player || !this.controls) return;
    this.player.setMoveVector(this.controls.getVector());
    this.updateZone();
  }

  private updateZone(): void {
    if (!this.player) return;
    const zone = getZoneName(
      Math.floor(this.player.x / TILE_SIZE),
      Math.floor(this.player.y / TILE_SIZE)
    );
    if (zone !== this.currentZone) {
      this.currentZone = zone;
      eventBus.emit("game:zone", { name: zone });
    }
  }

  /** Zoom bilangan bulat supaya tile pixel art tidak muncul garis celah. */
  private applyZoom(width: number, height: number): void {
    const zoom = Math.max(
      1,
      Math.floor(Math.min(width, height) / (CAMERA.TARGET_TILES * TILE_SIZE))
    );
    this.cameras.main.setZoom(zoom);
  }

  private handleResize(gameSize: { width: number; height: number }): void {
    this.applyZoom(gameSize.width, gameSize.height);
  }
}
