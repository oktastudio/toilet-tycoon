/**
 * Data peta SPBU. Satu karakter = satu tile (44 x 30 tile).
 * Untuk mengubah peta, cukup edit MAP_LAYOUT di bawah (semua baris harus sama panjang).
 *
 * Legenda:
 *   .  aspal                c  beton (area pompa)     t  keramik toilet/lobi
 *   r  lantai ruang petugas g  lantai gudang          p  garis parkir
 *   W  dinding (solid)      D  pintu (bisa dilewati)  K  trotoar/pagar (solid)
 *   P  pulau pompa (solid)  I  tiang kanopi (solid)   S  rak/loker (solid)
 *   F  kloset/wastafel (solid)                        C  meja/kasir (solid)
 */

import { TILE_SIZE } from "./constants";

/** ID tile pada tileset. Index 0 sengaja tidak dipakai. */
export const TILE = {
  ASPHALT: 1,
  CONCRETE: 2,
  TILE_FLOOR: 3,
  WALL: 4,
  PUMP: 5,
  PILLAR: 6,
  DOOR: 7,
  ROOM_FLOOR: 8,
  STORAGE_FLOOR: 9,
  PARKING_LINE: 10,
  CURB: 11,
  SHELF: 12,
  FIXTURE: 13,
  COUNTER: 14,
} as const;

/** Jumlah slot pada tileset (termasuk index 0 yang tidak dipakai). */
export const TILE_COUNT = 15;

/** Tile yang menghalangi pemain. */
export const SOLID_TILE_IDS: number[] = [
  TILE.WALL,
  TILE.PUMP,
  TILE.PILLAR,
  TILE.CURB,
  TILE.SHELF,
  TILE.FIXTURE,
  TILE.COUNTER,
];

const LEGEND: Record<string, number> = {
  ".": TILE.ASPHALT,
  c: TILE.CONCRETE,
  t: TILE.TILE_FLOOR,
  W: TILE.WALL,
  P: TILE.PUMP,
  I: TILE.PILLAR,
  D: TILE.DOOR,
  r: TILE.ROOM_FLOOR,
  g: TILE.STORAGE_FLOOR,
  p: TILE.PARKING_LINE,
  K: TILE.CURB,
  S: TILE.SHELF,
  F: TILE.FIXTURE,
  C: TILE.COUNTER,
};

export const MAP_LAYOUT: string[] = [
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "KWSSSSgSSSSWrCCCrrSSSWtttttttWFtFtFtWFtFtFWK",
  "KWgggggggggWrrrrrrrrrWtttttttWttttttWtttttWK",
  "KWSSSgggSSSWrrrrrrrrrWtCCCCCtWttttttWtttttWK",
  "KWgggggggggDrrrrrrrrrDtttttttWttttttWtttttWK",
  "KWSSSgggSSgWrrrrrrrrrWtttttttWttttttWtttttWK",
  "KWgggggggggWrrrrrrrrrWtttttttWttttttWtttttWK",
  "KWWWWWDWWWWWWWWWDWWWWWWWWDWWWWWWDWWWWWWDWWWK",
  "KccccccccccccccccccccccccccccccccccccccccccK",
  "KccccccccccccccccccccccccccccccccccccccccccK",
  "KcccccccccccIcccccccccIcccccccccIccccccccccK",
  "KccccccPPccccccccPPccccccccPPccccccccPPccccK",
  "KccccccPPccccccccPPccccccccPPccccccccPPccccK",
  "KccccccPPccccccccPPccccccccPPccccccccPPccccK",
  "KccccccccccccccccccccccccccccccccccccccccccK",
  "KcccccccccccIcccccccccIcccccccccIccccccccccK",
  "KccccccccccccccccccccccccccccccccccccccccccK",
  "K..........................................K",
  "K..........................................K",
  "K.p.p.p.p.p.p.p.p.p..p...p...p...p...p...p.K",
  "K.p.p.p.p.p.p.p.p.p..p...p...p...p...p...p.K",
  "K.p.p.p.p.p.p.p.p.p..p...p...p...p...p...p.K",
  "K.p.p.p.p.p.p.p.p.p..p...p...p...p...p...p.K",
  "K.p.p.p.p.p.p.p.p.p..p...p...p...p...p...p.K",
  "K..........................................K",
  "K..........................................K",
  "K..........................................K",
  "K..........................................K",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
];

export const MAP_ROWS = MAP_LAYOUT.length;
export const MAP_COLS = MAP_LAYOUT[0].length;
export const MAP_WIDTH_PX = MAP_COLS * TILE_SIZE;
export const MAP_HEIGHT_PX = MAP_ROWS * TILE_SIZE;

export const MAP_TILES: number[][] = MAP_LAYOUT.map((row, y) =>
  row.split("").map((ch, x) => {
    const id = LEGEND[ch];
    if (id === undefined) {
      throw new Error(`Karakter peta tidak dikenal "${ch}" pada baris ${y}, kolom ${x}`);
    }
    return id;
  })
);

/** Posisi awal pemain (koordinat tile): di dalam ruang petugas. */
export const PLAYER_SPAWN_TILE = { x: 16, y: 5 };

export interface Zone {
  name: string;
  /** Koordinat dan ukuran dalam satuan tile. */
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Zona dicek berurutan; zona pertama yang cocok dipakai. */
export const ZONES: Zone[] = [
  { name: "Gudang perlengkapan", x: 1, y: 1, w: 11, h: 8 },
  { name: "Ruang petugas", x: 12, y: 1, w: 9, h: 8 },
  { name: "Lobi dan kasir", x: 21, y: 1, w: 8, h: 8 },
  { name: "Toilet pria", x: 29, y: 1, w: 7, h: 8 },
  { name: "Toilet wanita", x: 36, y: 1, w: 7, h: 8 },
  { name: "Area pompa BBM", x: 1, y: 9, w: 42, h: 9 },
  { name: "Parkir motor", x: 1, y: 18, w: 18, h: 8 },
  { name: "Parkir mobil", x: 19, y: 18, w: 24, h: 8 },
  { name: "Jalan raya", x: 1, y: 26, w: 42, h: 3 },
];

export const DEFAULT_ZONE_NAME = "Area SPBU";

export function getZoneName(tileX: number, tileY: number): string {
  for (const z of ZONES) {
    if (tileX >= z.x && tileX < z.x + z.w && tileY >= z.y && tileY < z.y + z.h) {
      return z.name;
    }
  }
  return DEFAULT_ZONE_NAME;
}
