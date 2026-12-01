/** Definisi arah hadap dan animasi pemain. Murni data, tanpa Phaser. */

export const FACINGS = ["down", "up", "left", "right"] as const;
export type Facing = (typeof FACINGS)[number];

/** Jumlah frame per arah: 0 = diam, 1 dan 2 = langkah kiri/kanan. */
export const FRAMES_PER_FACING = 3;

/** Urutan frame animasi jalan. */
export const WALK_SEQUENCE: readonly number[] = [1, 0, 2, 0];

export function frameName(facing: Facing, index: number): string {
  return `${facing}-${index}`;
}

export function walkAnimKey(facing: Facing): string {
  return `walk-${facing}`;
}
