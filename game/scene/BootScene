import { Scene } from "phaser";
import { SCENE_KEYS } from "../config/constants";

export class BootScene extends Scene {
  constructor() {
    super(SCENE_KEYS.BOOT);
  }

  create(): void {
    this.scene.start(SCENE_KEYS.PRELOAD);
  }
}
