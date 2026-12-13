"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import { Flame, Gauge, Play, RotateCcw, Timer } from "lucide-react";
import { f1Audio } from "@/lib/audio";

interface PitWallSectionProps {
  speedKmh: number;
  onReplayIntro: () => void;
}

type ReactionState =
  | "idle"
  | "arming"
  | "holding"
  | "go"
  | "result"
  | "jump-start";

const LIVERIES = [
  {
    id: "crimson",
    name: "Scuderia Carbon",
    accent: "#FF1801",
    filter: "contrast(1.06) saturate(1.12)",
    spec: "SPEC-R // HIGH DOWNFORCE",
  },
  {
    id: "silver",
    name: "Titanium Arrows",
    accent: "#F5F5F5",
    filter: "grayscale(0.75) brightness(1.12) contrast(1.1)",
    spec: "SPEC-T // LOW DRAG MONZA",
  },
  {
    id: "emerald",
    name: "Telemetry Neon",
    accent: "#00E676",
    filter: "hue-rotate(128deg) saturate(1.15) contrast(1.05)",
    spec: "SPEC-E // NIGHT CIRCUIT",
  },
] as const;

export function PitWallSection({ speedKmh, onReplayIntro }: PitWallSectionProps) {
  const [state, setState] = useState<ReactionState>("idle");
  const [litLights, setLitLights] = useState(0);
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const [liveryIndex, setLiveryIndex] = useState(0);

  const goTimestampRef = useRef<number>(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const startChallenge = () => {
    clearTimers();
    setState("arming");
    setLitLights(0);
    setReactionMs(null);

    for (let i = 1; i <= 5; i++) {
      timersRef.current.push(
        setTimeout(() => {
          setLitLights(i);
          f1Audio.playStartBeep(i);
          if (i === 5) {
            setState("holding");
            const randomHold = 950 + Math.random() * 2100;
            timersRef.current.push(
              setTimeout(() => {
                setLitLights(0);
                setState("go");
                goTimestampRef.current = performance.now();
                f1Audio.playLightsOutLaunch();
              }, randomHold)
            );
          }
        }, i * 380)
      );
    }
  };

  const handleTrigger = () => {
    if (state === "idle" || state === "result" || state === "jump-start") {
      startChallenge();
      return;
    }

    if (state === "arming" || state === "holding") {
      clearTimers();
      setLitLights(0);
      setState("jump-start");
      return;
    }

    if (state === "go") {
      const elapsed = Math.round(performance.now() - goTimestampRef.current);
      setReactionMs(elapsed);
      setBestMs((prev) => (prev === null ? elapsed : Math.min(prev, elapsed)));
      setState("result");
    }
  };

  const activeLivery = LIVERIES[liveryIndex];
  const speedPct = Math.min(1, speedKmh / 340);
  const arcRadius = 58;
  const arcCircumference = Math.PI * arcRadius;
  const arcOffset = arcCircumference * (1 - speedPct);

  return (
    <section
      id="pit-wall"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      <div className="bg-telemetry-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              INTERACTIVE MINI-SIM // OPTIONAL PLAYGROUND
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              F1 PIT WALL SIMULATOR
            </h2>
          </div>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 border border-white/20 bg-[#141519] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#FF1801]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#FF1801]" />
            <span>Replay Race Start Lights</span>
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interaction 1: F1 Starting Lights Reaction Challenge */}
          <div className="clip-chamfer-md relative min-w-0 overflow-hidden border border-white/15 bg-[#141519] p-6 sm:p-8 lg:col-span-6">
            <Image
              src={`${BASE_PATH}/images/cockpit-wheel.webp`}
              alt="Formula 1 carbon steering wheel cockpit"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center opacity-15"
            />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF1801]">
                    <Timer className="h-4 w-4" />
                    REACTION-TIME CHALLENGE
                  </span>
                  {bestMs !== null && (
                    <span className="border border-[#00E676]/40 bg-[#00E676]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#00E676]">
                      BEST: {bestMs} MS
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-3xl font-black uppercase text-[#F5F5F5]">
                  LIGHTS OUT LAUNCH TEST
                </h3>
                <p className="mt-1 text-sm text-[#92949C]">
                  Wait for all 5 red lights to illuminate, then tap the throttle
                  button the instant they extinguish. F1 driver average: ~200 ms.
                </p>

                {/* 5-Pod Gantry */}
                <div className="mt-6 grid grid-cols-5 gap-2.5 border border-white/10 bg-[#08090B]/95 p-4">
                  {[1, 2, 3, 4, 5].map((pod) => {
                    const isLit = litLights >= pod;
                    return (
                      <div
                        key={pod}
                        className="flex flex-col items-center gap-2 border border-white/10 bg-[#141519] py-3"
                      >
                        <div
                          className={`h-8 w-8 rounded-full border transition-all duration-75 sm:h-10 sm:w-10 ${
                            isLit
                              ? "border-[#FF7364] bg-[#FF1801] shadow-[0_0_24px_#FF1801]"
                              : "border-white/10 bg-[#1F2128]"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Result Readout */}
                <div className="mt-5 flex min-h-[76px] items-center justify-between border border-white/10 bg-[#08090B]/90 px-4 py-3">
                  {state === "idle" && (
                    <span className="font-mono text-xs uppercase tracking-wider text-[#92949C]">
                      READY ON GRID // PRESS ARM LIGHTS TO BEGIN
                    </span>
                  )}
                  {(state === "arming" || state === "holding") && (
                    <span className="font-mono text-xs uppercase tracking-wider text-[#FF1801]">
                      HOLD CLUTCH... WAIT FOR LIGHTS OUT!
                    </span>
                  )}
                  {state === "go" && (
                    <span className="font-display text-2xl font-black italic uppercase tracking-wider text-[#00E676]">
                      LIGHTS OUT! LAUNCH NOW!
                    </span>
                  )}
                  {state === "jump-start" && (
                    <div>
                      <p className="font-display text-xl font-black uppercase text-[#FF1801]">
                        JUMP START — PENALTY!
                      </p>
                      <p className="font-mono text-[11px] text-[#92949C]">
                        You launched before the lights went out. Try again.
                      </p>
                    </div>
                  )}
                  {state === "result" && reactionMs !== null && (
                    <div className="flex w-full items-center justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#92949C]">
                          REACTION TELEMETRY
                        </p>
                        <p className="font-display text-3xl font-black italic text-[#00E676]">
                          {(reactionMs / 1000).toFixed(3)}s{" "}
                          <span className="font-mono text-sm not-italic text-[#F5F5F5]">
                            ({reactionMs} ms)
                          </span>
                        </p>
                      </div>
                      <span className="border border-white/15 bg-[#141519] px-3 py-1 font-mono text-[11px] uppercase text-[#F5F5F5]">
                        {reactionMs < 220
                          ? "F1 POLE REFLEX"
                          : reactionMs < 320
                            ? "PRO GRID PACE"
                            : "CLEAN GETAWAY"}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleTrigger}
                className={`clip-chamfer-sm mt-6 flex w-full items-center justify-center gap-2 py-4 font-hud text-sm font-bold uppercase tracking-[0.2em] transition-colors ${
                  state === "go"
                    ? "bg-[#00E676] text-[#08090B]"
                    : "bg-[#FF1801] text-white hover:bg-[#e11500]"
                }`}
              >
                <Play className="h-4 w-4" />
                <span>
                  {state === "idle" || state === "result" || state === "jump-start"
                    ? state === "idle"
                      ? "Arm Starting Lights"
                      : "Run Another Start"
                    : state === "go"
                      ? "LAUNCH NOW!"
                      : "WAIT FOR LIGHTS OUT... (TAP TO LAUNCH)"}
                </span>
              </button>
            </div>
          </div>

          {/* Interaction 2: Livery Customizer & Live Scroll Speedometer */}
          <div className="clip-chamfer-md flex min-w-0 flex-col justify-between border border-white/15 bg-[#141519] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF1801]">
                  <Flame className="h-4 w-4" />
                  CHASSIS LIVERY &amp; SCROLL SPEEDOMETER
                </span>
                <span className="font-mono text-[11px] text-[#00E676]">
                  {activeLivery.spec}
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-black uppercase text-[#F5F5F5]">
                GS-46 LIVERY BAY
              </h3>

              {/* Livery Selector Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {LIVERIES.map((liv, idx) => (
                  <button
                    key={liv.id}
                    type="button"
                    onClick={() => {
                      f1Audio.playTelemetryClick();
                      setLiveryIndex(idx);
                    }}
                    className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                      liveryIndex === idx
                        ? "border-white bg-white/10 text-[#F5F5F5]"
                        : "border-white/15 bg-[#08090B] text-[#92949C] hover:text-[#F5F5F5]"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: liv.accent }}
                    />
                    <span>{liv.name}</span>
                  </button>
                ))}
              </div>

              {/* Dynamic Car Preview */}
              <div className="relative mt-5 aspect-[16/8] w-full overflow-hidden border border-white/10 bg-[#08090B]">
                <Image
                  src={`${BASE_PATH}/images/car-side-profile.webp`}
                  alt={`Formula 1 car in ${activeLivery.name} livery`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-all duration-500"
                  style={{ filter: activeLivery.filter }}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 transition-colors duration-300"
                  style={{ backgroundColor: activeLivery.accent }}
                />
              </div>
            </div>

            {/* Scroll-Driven Animated Speedometer Arc */}
            <div className="mt-6 flex items-center justify-between border border-white/10 bg-[#08090B] p-4">
              <div className="flex items-center gap-4">
                <svg
                  width="140"
                  height="80"
                  viewBox="0 0 140 80"
                  aria-label="Scroll-driven speedometer"
                >
                  <path
                    d="M 12 70 A 58 58 0 0 1 128 70"
                    fill="none"
                    stroke="#25272C"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 12 70 A 58 58 0 0 1 128 70"
                    fill="none"
                    stroke={activeLivery.accent}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={arcCircumference}
                    strokeDashoffset={arcOffset}
                    className="transition-all duration-150"
                  />
                  <text
                    x="70"
                    y="62"
                    textAnchor="middle"
                    className="fill-[#F5F5F5] font-display text-2xl font-black italic"
                  >
                    {speedKmh}
                  </text>
                </svg>

                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92949C]">
                    <Gauge className="h-3.5 w-3.5 text-[#FF1801]" />
                    SCROLL VELOCITY TELEMETRY
                  </p>
                  <p className="mt-1 font-hud text-sm font-bold text-[#F5F5F5]">
                    {speedKmh > 220
                      ? "DRS OPEN // FULL THROTTLE"
                      : speedKmh > 60
                        ? "CRUISING SECTOR PACE"
                        : "IDLE IN PIT LANE — SCROLL TO ACCELERATE"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
