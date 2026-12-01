import type { Input, Scene, Types } from "phaser";
import { eventBus } from "../bridge/eventBus";
import type { MoveVector } from "../bridge/eventBus";

type WasdKeys = Record<"up" | "down" | "left" | "right", Input.Keyboard.Key>;

/**
 * Menggabungkan keyboard (panah dan WASD) dengan joystick virtual dari React
 * menjadi satu vektor gerak dengan panjang maksimal 1.
 */
export class InputController {
  private cursors?: Types.Input.Keyboard.CursorKeys;
  private wasd?: WasdKeys;
  private touch: MoveVector = { x: 0, y: 0 };
  private offTouch: () => void;

  constructor(scene: Scene) {
    const keyboard = scene.input.keyboard;
    if (keyboard) {
      this.cursors = keyboard.createCursorKeys();
      this.wasd = keyboard.addKeys({
        up: "W",
        down: "S",
        left: "A",
        right: "D",
      }) as WasdKeys;
    }
    this.offTouch = eventBus.on("input:move", (v) => {
      this.touch = v;
    });
  }

  getVector(): MoveVector {
    let x = this.touch.x;
    let y = this.touch.y;

    if (this.cursors) {
      if (this.cursors.left.isDown) x -= 1;
      if (this.cursors.right.isDown) x += 1;
      if (this.cursors.up.isDown) y -= 1;
      if (this.cursors.down.isDown) y += 1;
    }
    if (this.wasd) {
      if (this.wasd.left.isDown) x -= 1;
      if (this.wasd.right.isDown) x += 1;
      if (this.wasd.up.isDown) y -= 1;
      if (this.wasd.down.isDown) y += 1;
    }

    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    return { x, y };
  }

  destroy(): void {
    this.offTouch();
    this.touch = { x: 0, y: 0 };
  }
}
