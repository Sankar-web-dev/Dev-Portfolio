"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Cpu,
  Wind,
  Zap,
  Database,
  Activity,
  Wrench,
  ChevronRight,
} from "lucide-react";
import { GARAGE_SYSTEMS, SkillCategory } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

const SYSTEM_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  engine: Cpu,
  aerodynamics: Wind,
  powertrain: Zap,
  fuel: Database,
  telemetry: Activity,
  pitcrew: Wrench,
};

export function GarageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(GARAGE_SYSTEMS[0].id);

  const activeSystem: SkillCategory =
    GARAGE_SYSTEMS.find((s) => s.id === activeId) ?? GARAGE_SYSTEMS[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".garage-reveal", {
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (id: string) => {
    if (id !== activeId) {
      f1Audio.playTelemetryClick();
      setActiveId(id);
    }
  };

  return (
    <section
      id="garage"
      ref={sectionRef}
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      {/* Background Dark Pit Garage Texture */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={`${BASE_PATH}/images/dark-garage.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-15"
        />
        <div className="bg-telemetry-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B] via-[#08090B]/70 to-[#08090B]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="garage-reveal mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              TECHNICAL SKILLS // THE ENGINEERING GARAGE
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              TECHNICAL STACK &amp; SYSTEMS
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#92949C]">
            Select any subsystem on the chassis blueprint or inspection bay below to
            inspect the full engineering stack.
          </p>
        </div>

        {/* Accessible Subsystem Selector Tabs (Works seamlessly on Mobile & Keyboard) */}
        <div
          role="tablist"
          aria-label="Vehicle engineering subsystems"
          className="garage-reveal mb-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {GARAGE_SYSTEMS.map((sys) => {
            const Icon = SYSTEM_ICONS[sys.id] ?? Cpu;
            const isSelected = sys.id === activeId;
            return (
              <button
                key={sys.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => handleSelect(sys.id)}
                className={`clip-chamfer-sm flex flex-col items-start border p-3 text-left transition-all ${
                  isSelected
                    ? "border-[#FF1801] bg-[#FF1801]/15 text-[#F5F5F5]"
                    : "border-white/10 bg-[#141519]/90 text-[#92949C] hover:border-white/30 hover:text-[#F5F5F5]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#FF1801]">
                    {sys.code}
                  </span>
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-[#FF1801]" : "text-[#92949C]"
                    }`}
                  />
                </div>
                <span className="mt-1.5 font-display text-base font-extrabold uppercase tracking-wider">
                  {sys.systemName}
                </span>
                <span className="text-[11px] text-[#92949C]">{sys.domain}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Car Blueprint + Subsystem Telemetry Panel */}
        <div className="garage-reveal grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive F1 Side-Profile Blueprint */}
          <div className="clip-chamfer-md relative min-w-0 overflow-hidden border border-white/15 bg-[#0C0D11] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#92949C]">
              <span>CHASSIS BLUEPRINT // GS-46 SPEC</span>
              <span className="text-[#00E676]">ACTIVE: {activeSystem.systemName}</span>
            </div>

            <div className="bg-micro-grid relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#08090B]">
              {/* Side-Profile F1 Studio Render */}
              <Image
                src={`${BASE_PATH}/images/car-side-profile.webp`}
                alt="Formula 1 car side profile engineering blueprint"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />

              {/* Subtle Blueprint Scanlines & Measurement Axis */}
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-between border-t border-white/15 pt-1.5 font-mono text-[9px] text-white/50">
                <span>FRONT WING // 0.0M</span>
                <span>MONOCOQUE // 2.8M</span>
                <span>REAR DIFFUSER // 5.6M</span>
              </div>

              {/* Interactive Subsystem Hotspots */}
              {GARAGE_SYSTEMS.map((sys) => {
                const isSelected = sys.id === activeId;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onMouseEnter={() => handleSelect(sys.id)}
                    onClick={() => handleSelect(sys.id)}
                    aria-label={`Inspect ${sys.systemName}: ${sys.domain}`}
                    style={{
                      left: `${sys.hotspot.x}%`,
                      top: `${sys.hotspot.y}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    {/* Pulse Ring */}
                    <span
                      className={`absolute inset-0 -m-2 rounded-full border transition-all ${
                        isSelected
                          ? "animate-ping border-[#FF1801]/80"
                          : "border-transparent"
                      }`}
                    />
                    {/* Hotspot Core */}
                    <span
                      className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all sm:h-8 sm:w-8 ${
                        isSelected
                          ? "scale-110 border-white bg-[#FF1801] text-white shadow-[0_0_20px_rgba(255,24,1,0.9)]"
                          : "border-white/60 bg-[#08090B]/90 text-[#F5F5F5] hover:border-[#FF1801] hover:bg-[#FF1801]"
                      }`}
                    >
                      {sys.code.split("-")[1]}
                    </span>
                    {/* Floating Callout Label (Desktop) */}
                    <span
                      className={`pointer-events-none absolute left-1/2 -top-8 hidden -translate-x-1/2 whitespace-nowrap border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-opacity sm:block ${
                        isSelected
                          ? "border-[#FF1801] bg-[#08090B]/95 text-[#F5F5F5] opacity-100"
                          : "border-white/15 bg-[#08090B]/90 text-[#92949C] opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {sys.systemName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Engineering Quick Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#92949C]">
              <span className="font-mono text-[11px] uppercase tracking-wider">
                HOVER OR CLICK NODES 01–06 TO INSPECT COMPONENTS
              </span>
              <span className="font-mono text-[11px] text-[#F5F5F5]">
                {activeSystem.skills.length} VERIFIED MODULES LOADED
              </span>
            </div>
          </div>

          {/* Right: Active System Detail & Skills Bay */}
          <div className="clip-chamfer-md flex min-w-0 flex-col justify-between border border-white/15 bg-[#141519] p-5 sm:p-6 lg:col-span-5">
            <div>
              {/* Macro Component Photo Header */}
              <div className="relative mb-5 aspect-[16/8] w-full overflow-hidden border border-white/10 bg-[#08090B]">
                <Image
                  src={activeSystem.image}
                  alt={`${activeSystem.systemName} — ${activeSystem.domain}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141519] via-[#141519]/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF1801]">
                      {`${activeSystem.code} // ${activeSystem.domain}`}
                    </span>
                    <h3 className="font-display text-3xl font-black italic uppercase tracking-wide text-[#F5F5F5]">
                      {activeSystem.systemName}
                    </h3>
                  </div>
                  <span className="border border-white/15 bg-[#08090B]/85 px-2.5 py-1 font-mono text-[10px] text-[#00E676]">
                    SPEC READY
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#92949C]">
                {activeSystem.description}
              </p>

              {/* Skills List (No Arbitrary Percentages!) */}
              <div className="mt-5 space-y-2.5">
                {activeSystem.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between border border-white/10 bg-[#08090B]/90 px-3.5 py-2.5 transition-colors hover:border-[#FF1801]/60"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#FF1801]/50 bg-[#FF1801]/10 font-mono text-[11px] font-bold text-[#FF1801]">
                        {skill.short}
                      </span>
                      <div>
                        <p className="font-hud text-sm font-bold text-[#F5F5F5]">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[#92949C]">{skill.role}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-white/25" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#92949C]">
              {activeSystem.telemetrySpec}
            </div>
          </div>
        </div>

        {/* Complete Skills At-A-Glance Matrix for Recruiters */}
        <div className="mt-8 border border-white/12 bg-[#141519]/90 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
              FULL TECHNICAL MATRIX AT A GLANCE
            </span>
            <span className="font-mono text-[11px] uppercase text-[#92949C]">
              CLICK ANY CATEGORY TO INSPECT IN CAR BLUEPRINT
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GARAGE_SYSTEMS.map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => handleSelect(sys.id)}
                className={`border p-4 text-left transition-colors ${
                  sys.id === activeId
                    ? "border-[#FF1801] bg-[#08090B]"
                    : "border-white/10 bg-[#08090B]/70 hover:border-white/30"
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF1801]">
                  {`${sys.domain} (${sys.systemName})`}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {sys.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="border border-white/10 bg-[#141519] px-2 py-0.5 font-mono text-[11px] text-[#F5F5F5]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
