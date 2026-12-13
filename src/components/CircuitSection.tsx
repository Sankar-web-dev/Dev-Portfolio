"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap, Flag } from "lucide-react";
import { CAREER_CHECKPOINTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const CIRCUIT_PATH_D =
  "M 70 150 C 170 150, 220 55, 355 55 C 480 55, 515 150, 645 150 C 765 150, 800 68, 930 68";

const COMPACT_POINTS = [
  { x: 110, y: 148 },
  { x: 355, y: 55 },
  { x: 645, y: 148 },
  { x: 895, y: 69 },
];

export function CircuitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  // Default to the latest active milestone (Full Stack Developer Intern) so recruiters see it right away
  const [activeSector, setActiveSector] = useState(CAREER_CHECKPOINTS.length - 1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pathEl = pathRef.current;
    const carEl = carRef.current;
    if (!pathEl || !carEl) return;

    const totalLength = pathEl.getTotalLength();

    const positionCarAt = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const dist = clamped * totalLength;
      const pt = pathEl.getPointAtLength(dist);
      const nextPt = pathEl.getPointAtLength(Math.min(totalLength, dist + 2));
      const angle =
        (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;
      carEl.setAttribute(
        "transform",
        `translate(${pt.x}, ${pt.y}) rotate(${angle})`
      );
    };

    positionCarAt(1);
    if (reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 90%",
        end: "bottom 55%",
        scrub: true,
        onUpdate: (self) => {
          positionCarAt(self.progress);
          const idx = Math.min(
            CAREER_CHECKPOINTS.length - 1,
            Math.floor(self.progress * CAREER_CHECKPOINTS.length)
          );
          setActiveSector(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSectorSelect = (index: number) => {
    setActiveSector(index);
    const pathEl = pathRef.current;
    const carEl = carRef.current;
    if (!pathEl || !carEl) return;
    const totalLength = pathEl.getTotalLength();
    const frac = index / Math.max(1, CAREER_CHECKPOINTS.length - 1);
    const pt = pathEl.getPointAtLength(frac * totalLength);
    const nextPt = pathEl.getPointAtLength(
      Math.min(totalLength, frac * totalLength + 2)
    );
    const angle = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;
    carEl.setAttribute("transform", `translate(${pt.x}, ${pt.y}) rotate(${angle})`);
  };

  // Display newest-first for recruiters (Experience first, then College, HSC, SSLC)
  const recruiterOrdered = [...CAREER_CHECKPOINTS]
    .map((cp, originalIndex) => ({ cp, originalIndex }))
    .reverse();

  return (
    <section
      id="circuit"
      ref={sectionRef}
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      {/* Aerial Circuit Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={`${BASE_PATH}/images/aerial-circuit.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B] via-[#08090B]/78 to-[#08090B]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              EXPERIENCE &amp; EDUCATION // CAREER CIRCUIT
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              EXPERIENCE &amp; JOURNEY
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#92949C]">
            Work experience and academic progression from foundational schooling to
            B.E. Computer Science and industry engineering.
          </p>
        </div>

        {/* Chronological / Recruiter Cards FIRST so content is visible immediately */}
        <div className="mb-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {recruiterOrdered.map(({ cp, originalIndex }) => {
            const isActive = originalIndex === activeSector;
            const Icon = cp.category === "Experience" ? Briefcase : GraduationCap;
            return (
              <button
                key={cp.id}
                type="button"
                onClick={() => handleSectorSelect(originalIndex)}
                className={`clip-chamfer-sm flex flex-col justify-between border p-5 text-left transition-all ${
                  isActive
                    ? "border-[#FF1801] bg-[#141519] shadow-[0_12px_32px_rgba(255,24,1,0.14)]"
                    : "border-white/15 bg-[#141519]/85 hover:border-white/35"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF1801]">
                      {`${cp.category.toUpperCase()} · ${cp.year}`}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        cp.category === "Experience"
                          ? "text-[#00E676]"
                          : "text-[#92949C]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-[#F5F5F5]">
                    {cp.title}
                  </h3>
                  <p className="mt-1 font-hud text-xs font-semibold uppercase tracking-wider text-[#D0D2D9]">
                    {cp.organization}
                  </p>

                  {cp.metric && (
                    <div className="mt-3 inline-flex items-center gap-1.5 border border-[#00E676]/30 bg-[#00E676]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00E676]">
                      <Flag className="h-3 w-3" />
                      <span>{cp.metric}</span>
                    </div>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-[#92949C] sm:text-sm">
                    {cp.description}
                  </p>
                </div>

                {cp.tech && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {cp.tech.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 bg-[#08090B] px-2 py-0.5 font-mono text-[10px] text-[#F5F5F5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Interactive SVG F1 Circuit Map */}
        <div className="clip-chamfer-md border border-white/15 bg-[#111216]/95 p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#92949C]">
            <span>TIMELINE CIRCUIT // 2021 → PRESENT</span>
            <span className="text-[#00E676]">
              {`ACTIVE: ${CAREER_CHECKPOINTS[activeSector]?.title}`}
            </span>
          </div>

          <div className="bg-micro-grid relative w-full overflow-hidden border border-white/10 bg-[#08090B] py-2">
            <svg
              viewBox="0 0 1000 195"
              className="h-auto w-full"
              role="img"
              aria-label="Interactive career timeline racing circuit map"
            >
              <path
                d={CIRCUIT_PATH_D}
                fill="none"
                stroke="#25272C"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d={CIRCUIT_PATH_D}
                fill="none"
                stroke="#111216"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                d={CIRCUIT_PATH_D}
                fill="none"
                stroke="#FF1801"
                strokeWidth="2.2"
                strokeDasharray="8 6"
              />

              {CAREER_CHECKPOINTS.map((cp, idx) => {
                const pt = COMPACT_POINTS[idx];
                const isActive = idx <= activeSector;
                const isCurrent = idx === activeSector;
                return (
                  <g
                    key={cp.id}
                    className="cursor-pointer"
                    onClick={() => handleSectorSelect(idx)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isCurrent ? 16 : 11}
                      fill={isCurrent ? "rgba(255,24,1,0.25)" : "transparent"}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="7"
                      fill={isActive ? "#FF1801" : "#25272C"}
                      stroke="#F5F5F5"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={pt.y > 100 ? pt.y + 28 : pt.y - 18}
                      textAnchor="middle"
                      className="fill-[#F5F5F5] font-mono text-[12px] font-bold"
                    >
                      {cp.year}
                    </text>
                  </g>
                );
              })}

              {/* Scroll-Driven Miniature F1 Car */}
              <g ref={carRef} transform="translate(930, 68)">
                <rect x="-14" y="-6" width="4" height="12" fill="#FF1801" />
                <path
                  d="M -10 -4 L 8 -3 L 15 0 L 8 3 L -10 4 Z"
                  fill="#F5F5F5"
                />
                <circle cx="2" cy="0" r="2.2" fill="#FF1801" />
                <rect x="12" y="-6" width="3.5" height="12" fill="#FF1801" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
