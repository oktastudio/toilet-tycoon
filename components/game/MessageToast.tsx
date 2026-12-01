"use client";

import { useEffect, useRef, useState } from "react";
import { eventBus } from "../../game/bridge/eventBus";

const DURATION_MS = 2800;

/** Menampilkan pesan hasil interaksi sebentar di bagian bawah layar. */
export default function MessageToast() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const off = eventBus.on("interaction:performed", ({ message: text }) => {
      setMessage(text);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(null), DURATION_MS);
    });
    return () => {
      off();
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-x-0 z-20 flex justify-center px-4"
      style={{ bottom: "7.5rem" }}
    >
      <p className="max-w-sm rounded-xl bg-aspal/90 px-4 py-2 text-center text-sm text-beton">
        {message}
      </p>
    </div>
  );
}
