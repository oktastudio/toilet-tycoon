import { Scene } from "phaser";
import type { GameObjects } from "phaser";
import { PLAYER, SCENE_KEYS, TEXTURE_KEYS, TILE_SIZE } from "../config/constants";
import { TILE, TILE_COUNT } from "../config/map";

/**
 * Memuat aset. Aset asli (public/assets) belum ada, jadi tekstur placeholder
 * dibuat lewat kode dengan key tetap. Saat aset asli siap, ganti pembuatan tekstur
 * di sini dengan this.load.image(...) / this.load.spritesheet(...) memakai key yang sama.
 */
export class PreloadScene extends Scene {
  constructor() {
    super(SCENE_KEYS.PRELOAD);
  }

  create(): void {
    this.createTileset();
    this.createPlayerTexture();
    this.scene.start(SCENE_KEYS.STATION);
  }

  /** Satu strip horizontal: tile ke-N berada di x = N * TILE_SIZE. */
  private createTileset(): void {
    const g = this.make.graphics({ x: 0, y: 0 }, false);

    // Index 0 tidak dipakai peta. Magenta menandai kalau ada tile yang salah ID.
    g.fillStyle(0xff00ff, 1);
    g.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

    for (let id = 1; id < TILE_COUNT; id++) {
      this.paintTile(g, id, id * TILE_SIZE);
    }

    g.generateTexture(TEXTURE_KEYS.TILESET, TILE_SIZE * TILE_COUNT, TILE_SIZE);
    g.destroy();
  }

  private paintTile(g: GameObjects.Graphics, id: number, x: number): void {
    const S = TILE_SIZE;
    const rect = (color: number, ox: number, oy: number, w: number, h: number): void => {
      g.fillStyle(color, 1);
      g.fillRect(x + ox, oy, w, h);
    };

    switch (id) {
      case TILE.ASPHALT:
        rect(0x3a4047, 0, 0, S, S);
        rect(0x444b53, 6, 9, 2, 2);
        rect(0x30363c, 20, 22, 3, 2);
        rect(0x444b53, 24, 5, 2, 2);
        break;
      case TILE.CONCRETE:
        rect(0x9a978c, 0, 0, S, S);
        rect(0x8b887d, 0, S - 1, S, 1);
        rect(0x8b887d, S - 1, 0, 1, S);
        break;
      case TILE.TILE_FLOOR:
        rect(0x5f9ea0, 0, 0, S, S);
        rect(0x4e8a8c, 0, 0, S, 1);
        rect(0x4e8a8c, 0, 0, 1, S);
        rect(0x4e8a8c, S / 2, 0, 1, S);
        rect(0x4e8a8c, 0, S / 2, S, 1);
        break;
      case TILE.WALL:
        rect(0x56616c, 0, 0, S, S);
        rect(0x8d99a6, 2, 2, S - 4, S - 4);
        break;
      case TILE.PUMP:
        rect(0x9a978c, 0, 0, S, S);
        rect(0x1d2227, 5, 4, 22, 24);
        rect(0xc62828, 7, 6, 18, 12);
        rect(0xf2b705, 7, 20, 18, 4);
        rect(0xe8e8e8, 10, 9, 12, 5);
        break;
      case TILE.PILLAR:
        rect(0x9a978c, 0, 0, S, S);
        rect(0x555b61, 8, 8, 16, 16);
        rect(0xf2b705, 8, 8, 16, 3);
        break;
      case TILE.DOOR:
        rect(0x8b5e3c, 0, 0, S, S);
        rect(0xc49a6c, 3, 3, S - 6, S - 6);
        break;
      case TILE.ROOM_FLOOR:
        rect(0xb08a5e, 0, 0, S, S);
        for (let i = 0; i < 4; i++) rect(0x9d7a50, 0, i * 8, S, 1);
        break;
      case TILE.STORAGE_FLOOR:
        rect(0x7d7467, 0, 0, S, S);
        rect(0x6e665a, 0, 0, S, 1);
        rect(0x6e665a, 0, 0, 1, S);
        break;
      case TILE.PARKING_LINE:
        rect(0x3a4047, 0, 0, S, S);
        rect(0xf1f1f1, 14, 0, 4, S);
        break;
      case TILE.CURB:
        rect(0xd9d4c3, 0, 0, S, S);
        rect(0xb23a3a, 0, 0, S / 2, S / 2);
        rect(0xb23a3a, S / 2, S / 2, S / 2, S / 2);
        break;
      case TILE.SHELF:
        rect(0x5a3d22, 0, 0, S, S);
        rect(0x7a5330, 2, 2, S - 4, S - 4);
        rect(0x5a3d22, 2, S / 2 - 1, S - 4, 2);
        rect(0xc9a26b, 5, 5, 8, 8);
        rect(0xd9b97f, 17, 19, 10, 8);
        break;
      case TILE.FIXTURE:
        rect(0x5f9ea0, 0, 0, S, S);
        rect(0xf2f2f2, 8, 5, 16, 22);
        rect(0xcfd8dc, 11, 9, 10, 10);
        break;
      case TILE.COUNTER:
        rect(0x8a5a33, 0, 0, S, S);
        rect(0xc9a26b, 0, 0, S, 10);
        rect(0x6b4426, 0, S - 3, S, 3);
        break;
      default:
        rect(0xff00ff, 0, 0, S, S);
        break;
    }
  }

  private createPlayerTexture(): void {
    const s = PLAYER.TEXTURE_SIZE;
    const g = this.make.graphics({ x: 0, y: 0 }, false);

    g.fillStyle(0x000000, 0.25);
    g.fillEllipse(s / 2, s / 2 + 2, s - 2, s - 8);
    g.fillStyle(0xe07b00, 1);
    g.fillEllipse(s / 2, s / 2, s - 2, s - 8);
    g.fillStyle(0xd8a77a, 1);
    g.fillCircle(s / 2, s / 2, 6);
    g.fillStyle(0x2a4d8f, 1);
    g.fillCircle(s / 2, s / 2 - 1, 4.5);

    g.generateTexture(TEXTURE_KEYS.PLAYER, s, s);
    g.destroy();
  }
}
