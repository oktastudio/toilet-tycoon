/** Konstanta dasar game. Nilai ekonomi dan balancing dipisah ke game/config pada tahap berikutnya. */

export const GAME_PARENT_ID = "game-container";

export const SCENE_KEYS = {
  BOOT: "BootScene",
  PRELOAD: "PreloadScene",
  STATION: "StationScene",
} as const;

export const TEXTURE_KEYS = {
  TILE_FLOOR: "placeholder-tile-floor",
} as const;

export const COLORS = {
  ASPAL: 0x1d2227,
  BETON: 0xc9c6bb,
  SINYAL: 0xf2b705,
  KERAMIK: 0x5f9ea0,
} as const;

export const TILE_SIZE = 32;
