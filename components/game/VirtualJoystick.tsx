"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { eventBus } from "../../game/bridge/eventBus";
import { INPUT } from "../../game/config/constants";

type Point = { x: number; y: number };

/**
 * Joystick virtual mengambang untuk layar sentuh. Menempati separuh kiri layar:
 * sentuh di mana saja, lalu geser untuk berjalan. Arah dikirim ke Phaser lewat event bus.
 */
export default function VirtualJoystick() {
  const activePointer = useRef<number | null>(null);
  const originClient = useRef<Point>({ x: 0, y: 0 });
  const [origin, setOrigin] = useState<Point | null>(null);
  const [thumb, setThumb] = useState<Point>({ x: 0, y: 0 });

  const release = useCallback(() => {
    activePointer.current = null;
    setOrigin(null);
    setThumb({ x: 0, y: 0 });
    eventBus.emit("input:move", { x: 0, y: 0 });
  }, []);

  useEffect(() => {
    return () => {
      eventBus.emit("input:move", { x: 0, y: 0 });
    };
  }, []);

  const handleDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointer.current !== null) return;
    activePointer.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    originClient.current = { x: e.clientX, y: e.clientY };
    setOrigin({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== activePointer.current) return;
    const dx = e.clientX - originClient.current.x;
    const dy = e.clientY - originClient.current.y;
    const dist = Math.hypot(dx, dy);
    const r = INPUT.JOYSTICK_RADIUS;
    const clamped = Math.min(dist, r);
    const nx = dist > 0 ? (dx / dist) * clamped : 0;
    const ny = dist > 0 ? (dy / dist) * clamped : 0;
    setThumb({ x: nx, y: ny });

    let vx = nx / r;
    let vy = ny / r;
    if (Math.hypot(vx, vy) < INPUT.DEADZONE) {
      vx = 0;
      vy = 0;
    }
    eventBus.emit("input:move", { x: vx, y: vy });
  };

  const handleUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== activePointer.current) return;
    release();
  };

  const r = INPUT.JOYSTICK_RADIUS;

  return (
    <div
      className="absolute inset-y-0 left-0 z-10 w-1/2 select-none"
      style={{ touchAction: "none" }}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      {origin && (
        <>
          <div
            className="pointer-events-none absolute rounded-full border-2 border-white/40 bg-white/10"
            style={{ width: r * 2, height: r * 2, left: origin.x - r, top: origin.y - r }}
          />
          <div
            className="pointer-events-none absolute rounded-full bg-white/40"
            style={{
              width: r,
              height: r,
              left: origin.x + thumb.x - r / 2,
              top: origin.y + thumb.y - r / 2,
            }}
          />
        </>
      )}
    </div>
  );
}
