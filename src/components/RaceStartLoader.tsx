"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, FastForward } from "lucide-react";
import { DRIVER_PROFILE } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";

interface RaceStartLoaderProps {
  onComplete: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export function RaceStartLoader({
  onComplete,
  soundMuted,
  onToggleSound,
}: RaceStartLoaderProps) {
  const [litCount, setLitCount] = useState(0);
  const [phase, setPhase] = useState<"lights" | "lights-out" | "exiting">("lights");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Sequential 5 red starting lights (fast recruiter-friendly sequence)
    for (let i = 1; i <= 5; i++) {
      timers.push(
        setTimeout(() => {
          setLitCount(i);
          f1Audio.playStartBeep(i);
        }, i * 190)
      );
    }

    // Brief hold, then extinguish -> LIGHTS OUT
    timers.push(
      setTimeout(() => {
        setLitCount(0);
        setPhase("lights-out");
        f1Audio.playLightsOutLaunch();
      }, 1180)
    );

    // Smooth curtain lift into hero
    timers.push(
      setTimeout(() => {
        setPhase("exiting");
      }, 1600)
    );

    timers.push(
      setTimeout(() => {
        onComplete();
      }, 2050)
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete]);

  return (
    <div
      role="dialog"
      aria-label="Formula 1 Race Start Sequence"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#08090B] px-6 py-8 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exiting"
          ? "pointer-events-none -translate-y-full"
          : "translate-y-0"
      }`}
    >
      {/* Background Carbon & Telemetry Grid */}
      <div className="bg-telemetry-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Top Gantry Bar */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#FF1801] animate-telemetry-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#92949C]">
            FIA START PROCEDURE // CAR #{DRIVER_PROFILE.carNumber}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            className="flex items-center gap-1.5 border border-white/15 bg-[#141519] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#FF1801]"
          >
            {soundMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#92949C]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#00E676]" />
            )}
            <span>{soundMuted ? "Sound Off" : "Audio Active"}</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3.5 py-1.5 font-hud text-xs font-semibold uppercase tracking-widest text-[#F5F5F5] transition-colors hover:border-[#FF1801] hover:bg-[#FF1801] hover:text-white"
          >
            <span>Skip</span>
            <FastForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Center Starting Gantry */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Carbon Gantry Truss */}
        <div className="mb-3 h-2 w-48 bg-[#25272C]" />
        <div className="clip-chamfer-md border border-white/15 bg-[#111216] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-7">
          <div className="grid grid-cols-5 gap-3 sm:gap-5">
            {[1, 2, 3, 4, 5].map((pod) => {
              const isLit = phase === "lights" && litCount >= pod;
              return (
                <div
                  key={pod}
                  className="flex flex-col items-center gap-2.5 rounded-sm border border-white/10 bg-[#08090B] p-2.5 sm:p-3.5"
                >
                  {/* Top dormant lamp */}
                  <div className="h-7 w-7 rounded-full border border-white/10 bg-[#141519] sm:h-10 sm:w-10" />
                  {/* Active FIA starting red lamp */}
                  <div
                    className={`h-8 w-8 rounded-full border transition-all duration-100 sm:h-11 sm:w-11 ${
                      isLit
                        ? "border-[#FF6B5B] bg-[#FF1801] shadow-[0_0_28px_#FF1801,0_0_60px_rgba(255,24,1,0.55)]"
                        : "border-white/10 bg-[#1B1D22]"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Readout */}
        <div className="mt-8 h-16 text-center">
          {phase === "lights" ? (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#92949C]">
                SYSTEMS CHECK // ENGAGING LAUNCH CONTROL
              </p>
              <p className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.14em] text-[#F5F5F5] sm:text-3xl">
                {litCount === 0
                  ? "FORMING STARTING GRID..."
                  : `${litCount} / 5 RED LIGHTS ARMED`}
              </p>
            </div>
          ) : (
            <div className="animate-pulse">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00E676]">
                ALL SYSTEMS GO // FULL THROTTLE
              </p>
              <p className="mt-1 font-display text-4xl font-black italic uppercase tracking-[0.12em] text-[#FF1801] sm:text-6xl">
                LIGHTS OUT!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Driver Callout */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#92949C]">
        <span>{DRIVER_PROFILE.name}</span>
        <span className="hidden sm:inline">ENGINEERED FOR PERFORMANCE</span>
        <span>PRESS ESC TO SKIP</span>
      </div>
    </div>
  );
}
