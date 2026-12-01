import { AUTO, Game, Scale } from "phaser";
import { BootScene } from "./scenes/BootScene";
import { PreloadScene } from "./scenes/PreloadScene";
import { StationScene } from "./scenes/StationScene";

/**
 * Pembuat instance Phaser. File ini mengimpor "phaser" secara statis, sehingga
 * HANYA boleh dimuat lewat dynamic import di sisi client (lihat GameCanvas.tsx).
 */
export function createGame(parent: HTMLElement): Game {
  return new Game({
    type: AUTO,
    parent,
    backgroundColor: "#1d2227",
    scale: {
      mode: Scale.RESIZE,
      width: parent.clientWidth || window.innerWidth,
      height: parent.clientHeight || window.innerHeight,
    },
    render: {
      pixelArt: true,
      antialias: false,
    },
    input: {
      activePointers: 3,
    },
    physics: {
      default: "arcade",
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scene: [BootScene, PreloadScene, StationScene],
  });
}
