import { Scene } from "phaser";
import { COLORS, SCENE_KEYS, TEXTURE_KEYS, TILE_SIZE } from "../config/constants";

/**
 * Memuat aset. Aset asli (public/assets) belum ada di Tahap 01,
 * jadi tekstur placeholder dibuat lewat kode dengan key tetap.
 * Saat aset asli siap, cukup ganti pembuatan tekstur ini dengan this.load.image(...)
 * memakai key yang sama.
 */
export class PreloadScene extends Scene {
  constructor() {
    super(SCENE_KEYS.PRELOAD);
  }

  create(): void {
    this.createFloorTile();
    this.scene.start(SCENE_KEYS.STATION);
  }

  private createFloorTile(): void {
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(COLORS.KERAMIK, 1);
    g.fillRect(0, 0, TILE_SIZE, TILE_SIZE);
    g.lineStyle(1, COLORS.BETON, 0.5);
    g.strokeRect(0, 0, TILE_SIZE, TILE_SIZE);
    g.generateTexture(TEXTURE_KEYS.TILE_FLOOR, TILE_SIZE, TILE_SIZE);
    g.destroy();
  }
}
