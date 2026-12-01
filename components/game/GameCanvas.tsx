"use client";

import { useEffect, useRef, useState } from "react";
import type { Game } from "phaser";
import { eventBus } from "../../game/bridge/eventBus";
import { GAME_PARENT_ID } from "../../game/config/constants";

export default function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Memuat game...");
  const [fps, setFps] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let game: Game | undefined;

    const offReady = eventBus.on("game:ready", ({ phaserVersion, scene }) => {
      setStatus(`Phaser ${phaserVersion} | ${scene}`);
    });
    const offFps = eventBus.on("game:fps", ({ fps }) => setFps(fps));

    import("../../game/createGame").then(({ createGame }) => {
      if (cancelled || !containerRef.current) return;
      game = createGame(containerRef.current);
    });

    return () => {
      cancelled = true;
      offReady();
      offFps();
      game?.destroy(true);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div id={GAME_PARENT_ID} ref={containerRef} className="h-full w-full" />
      <div
        className="pointer-events-none absolute left-0 top-0 p-3 text-xs text-beton"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <p>{status}</p>
        {fps !== null && <p>{fps} FPS</p>}
      </div>
    </div>
  );
}
