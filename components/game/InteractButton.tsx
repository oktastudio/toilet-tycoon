"use client";

import { useEffect, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { eventBus } from "../../game/bridge/eventBus";
import type { InteractionTarget } from "../../game/bridge/eventBus";

/**
 * Tombol aksi di pojok kanan bawah. Aktif hanya saat ada objek dalam jangkauan,
 * dan menampilkan teks aksinya. Di desktop, tombol E atau Spasi melakukan hal yang sama.
 */
export default function InteractButton() {
  const [target, setTarget] = useState<InteractionTarget | null>(null);

  useEffect(() => {
    const off = eventBus.on("interaction:target", (t) => setTarget(t));
    return () => {
      off();
    };
  }, []);

  const handlePress = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!target) return;
    eventBus.emit("input:interact", { source: "touch" });
  };

  const active = target !== null;

  return (
    <div
      className="absolute bottom-0 right-0 z-20 flex flex-col items-end gap-2 p-5"
      style={{
        paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
        paddingRight: "max(1.25rem, env(safe-area-inset-right))",
      }}
    >
      {target && (
        <span className="pointer-events-none max-w-[12rem] rounded-lg bg-aspal/85 px-3 py-1.5 text-right text-sm text-beton">
          {target.label}
        </span>
      )}
      <button
        type="button"
        aria-label={target ? target.label : "Aksi"}
        disabled={!active}
        onPointerDown={handlePress}
        onContextMenu={(e) => e.preventDefault()}
        style={{ touchAction: "none" }}
        className={
          "h-20 w-20 select-none rounded-full text-base font-bold transition-colors " +
          (active
            ? "bg-sinyal text-aspal active:scale-95"
            : "bg-white/15 text-beton/50")
        }
      >
        Aksi
      </button>
    </div>
  );
}
