"use client";

import { useEffect, useRef, useState } from "react";
import type { Game } from "phaser";
import { eventBus } from "../../game/bridge/eventBus";
import { GAME_PARENT_ID } from "../../game/config/constants";
import VirtualJoystick from "./VirtualJoystick";

export default function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Memuat game...");
  const [fps, setFps] = useState<number | null>(null);
  const [zone, setZone] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let game: Game | undefined;

    const offReady = eventBus.on("game:ready", ({ phaserVersion, scene }) => {
      setStatus(`Phaser ${phaserVersion} | ${scene}`);
    });
    const offFps = eventBus.on("game:fps", ({ fps }) => setFps(fps));
    const offZone = eventBus.on("game:zone", ({ name }) => setZone(name));

    import("../../game/createGame").then(({ createGame }) => {
      if (cancelled || !containerRef.current) return;
      game = createGame(containerRef.current);
    });

    return () => {
      cancelled = true;
      offReady();
      offFps();
      offZone();
      game?.destroy(true);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div id={GAME_PARENT_ID} ref={containerRef} className="h-full w-full" />
      <VirtualJoystick />
      <div
        className="pointer-events-none absolute left-0 top-0 z-20 p-3 text-xs text-beton"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <p>{status}</p>
        {fps !== null && <p>{fps} FPS</p>}
        {zone && <p className="mt-1 text-sm font-semibold text-sinyal">{zone}</p>}
      </div>
    </div>
  );
}
