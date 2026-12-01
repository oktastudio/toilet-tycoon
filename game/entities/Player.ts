import { Physics } from "phaser";
import type { Scene } from "phaser";
import type { MoveVector } from "../bridge/eventBus";
import { PLAYER, TEXTURE_KEYS } from "../config/constants";

/** Penjaga toilet. Bergerak dengan Arcade Physics sehingga bisa bertabrakan dengan tile solid. */
export class Player extends Physics.Arcade.Sprite {
  constructor(scene: Scene, x: number, y: number) {
    super(scene, x, y, TEXTURE_KEYS.PLAYER);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(10);
    this.setCollideWorldBounds(true);

    const body = this.body as Physics.Arcade.Body;
    body.setSize(PLAYER.BODY_SIZE, PLAYER.BODY_SIZE, true);
  }

  /** Vektor gerak dengan panjang maksimal 1. */
  setMoveVector(v: MoveVector): void {
    this.setVelocity(v.x * PLAYER.SPEED, v.y * PLAYER.SPEED);
  }
}
