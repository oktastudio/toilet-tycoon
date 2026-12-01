/** Konstanta dasar game. Nilai ekonomi dan balancing dipisah ke game/config pada tahap berikutnya. */

export const GAME_PARENT_ID = "game-container";

export const SCENE_KEYS = {
  BOOT: "BootScene",
  PRELOAD: "PreloadScene",
  STATION: "StationScene",
} as const;

export const TEXTURE_KEYS = {
  TILESET: "placeholder-tileset",
  PLAYER: "placeholder-player",
} as const;

export const COLORS = {
  ASPAL: 0x1d2227,
  BETON: 0xc9c6bb,
  SINYAL: 0xf2b705,
  KERAMIK: 0x5f9ea0,
} as const;

export const TILE_SIZE = 32;

export const PLAYER = {
  /** Kecepatan jalan (piksel per detik). */
  SPEED: 120,
  /** Ukuran kotak tabrakan pemain (piksel). */
  BODY_SIZE: 14,
  /** Ukuran tekstur placeholder pemain (piksel). */
  TEXTURE_SIZE: 24,
} as const;

export const CAMERA = {
  /** Jumlah tile yang ingin terlihat pada sisi layar terpendek (menentukan zoom). */
  TARGET_TILES: 10,
  /** Kehalusan kamera mengikuti pemain (0-1, makin besar makin cepat). */
  FOLLOW_LERP: 0.15,
} as const;

export const INPUT = {
  /** Jari-jari joystick virtual (piksel layar). */
  JOYSTICK_RADIUS: 56,
  /** Gerakan di bawah nilai ini (0-1) dianggap diam. */
  DEADZONE: 0.15,
} as const;
