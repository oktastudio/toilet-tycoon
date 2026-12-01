/**
 * Data objek dunia yang bisa diajak berinteraksi. Murni data, tanpa Phaser.
 * Menambah objek baru cukup menambah satu entri di WORLD_OBJECTS.
 *
 * Posisi objek memakai koordinat tile. Objek digambar di atas tile pada posisi itu,
 * sehingga umumnya ditempatkan pada tile solid (dinding, rak, meja, kloset) yang
 * dijangkau pemain dari tile di sebelahnya.
 */

export interface Rect {
  /** Koordinat dan ukuran dalam satuan tile. */
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Nama frame pada atlas objek. Urutan menentukan posisi frame pada strip. */
export const OBJECT_FRAMES = {
  SWITCH_OFF: "switch-off",
  SWITCH_ON: "switch-on",
  TAP_OFF: "tap-off",
  TAP_ON: "tap-on",
  PROMPT: "prompt",
} as const;

export const OBJECT_FRAME_LIST: string[] = [
  OBJECT_FRAMES.SWITCH_OFF,
  OBJECT_FRAMES.SWITCH_ON,
  OBJECT_FRAMES.TAP_OFF,
  OBJECT_FRAMES.TAP_ON,
  OBJECT_FRAMES.PROMPT,
];

interface ObjectBase {
  id: string;
  tile: { x: number; y: number };
}

/** Objek yang hanya diperiksa: menampilkan pesan. */
export interface InspectObjectDef extends ObjectBase {
  kind: "inspect";
  label: string;
  message: string;
}

/** Objek dengan dua kondisi (nyala/mati) yang berganti setiap kali diajak berinteraksi. */
export interface ToggleObjectDef extends ObjectBase {
  kind: "toggle";
  initialOn: boolean;
  frames: { on: string; off: string };
  labelTurnOn: string;
  labelTurnOff: string;
  messageOn: string;
  messageOff: string;
  /** Jika ada, area ini digelapkan saat kondisi mati (misalnya lampu ruangan). */
  dimZone?: Rect;
}

export type ObjectDefinition = InspectObjectDef | ToggleObjectDef;

export const WORLD_OBJECTS: ObjectDefinition[] = [
  {
    id: "saklar-lampu-petugas",
    kind: "toggle",
    tile: { x: 16, y: 1 },
    initialOn: true,
    frames: { on: OBJECT_FRAMES.SWITCH_ON, off: OBJECT_FRAMES.SWITCH_OFF },
    labelTurnOn: "Nyalakan lampu",
    labelTurnOff: "Matikan lampu",
    messageOn: "Lampu ruang petugas menyala.",
    messageOff: "Lampu ruang petugas dimatikan.",
    dimZone: { x: 12, y: 2, w: 9, h: 6 },
  },
  {
    id: "keran-toilet-pria",
    kind: "toggle",
    tile: { x: 34, y: 2 },
    initialOn: false,
    frames: { on: OBJECT_FRAMES.TAP_ON, off: OBJECT_FRAMES.TAP_OFF },
    labelTurnOn: "Nyalakan keran",
    labelTurnOff: "Matikan keran",
    messageOn: "Keran menyala. Air mengalir.",
    messageOff: "Keran dimatikan.",
  },
  {
    id: "mesin-kasir",
    kind: "inspect",
    tile: { x: 25, y: 4 },
    label: "Periksa mesin kasir",
    message: "Mesin kasir tua. Laci uangnya masih kosong.",
  },
  {
    id: "meja-petugas",
    kind: "inspect",
    tile: { x: 14, y: 2 },
    label: "Periksa meja",
    message: "Meja petugas: buku catatan shift dan segelas kopi yang sudah dingin.",
  },
  {
    id: "loker-petugas",
    kind: "inspect",
    tile: { x: 19, y: 2 },
    label: "Buka loker",
    message: "Loker berisi seragam cadangan dan sepasang sandal.",
  },
  {
    id: "rak-gudang",
    kind: "inspect",
    tile: { x: 3, y: 2 },
    label: "Periksa rak",
    message: "Rak perlengkapan: sabun, tisu, dan kantong sampah masih tersedia.",
  },
  {
    id: "pompa-bbm",
    kind: "inspect",
    tile: { x: 7, y: 13 },
    label: "Lihat pompa",
    message: "Pompa BBM. Urusan pengisian bensin bukan tugas penjaga toilet.",
  },
];
