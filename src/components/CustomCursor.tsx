"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getCursorSupportedSnapshot = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerSnapshot = () => false;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getCursorSupportedSnapshot,
    getServerSnapshot
  );
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, select, [data-cursor]"
      ) as HTMLElement | null;

      setIsPointer(Boolean(interactive));
      const label = interactive?.getAttribute("data-cursor") || null;
      setHoverLabel(label);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Trailing telemetry reticle */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          hoverLabel
            ? "-ml-8 -mt-8 h-16 w-16 border-[#FF1801] bg-[#FF1801]/12"
            : isPointer
              ? "-ml-6 -mt-6 h-12 w-12 border-[#FF1801]/90 bg-[#FF1801]/8"
              : "border-white/25 bg-transparent"
        }`}
      >
        {hoverLabel ? (
          <span className="font-mono text-[9px] font-bold tracking-widest text-[#F5F5F5]">
            {hoverLabel}
          </span>
        ) : null}
      </div>

      {/* Center laser dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full transition-colors duration-150 ${
          isPointer ? "bg-[#FF1801]" : "bg-[#F5F5F5]"
        }`}
      />
    </div>
  );
}
