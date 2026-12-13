"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import { PODIUM_TROPHIES, TrophyItem } from "@/data/portfolio";

function TrophyCard({ item }: { item: TrophyItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.08s linear",
      }}
      className="clip-chamfer-md group relative flex flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-b from-[#1A1C22] via-[#141519] to-[#0B0C10] p-6"
    >
      {/* Subtle metallic highlight sweep */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

      <div>
        {/* Studio Image Header */}
        <div className="relative mb-5 h-36 w-full overflow-hidden border border-white/10 bg-[#08090B]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover object-center opacity-60 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141519] via-transparent to-transparent" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="bg-[#FF1801] px-2.5 py-0.5 font-display text-sm font-black italic text-white">
              {item.position}
            </span>
          </div>
          <span className="absolute bottom-2.5 right-3 border border-white/15 bg-[#08090B]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00E676]">
            {item.metric}
          </span>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF1801]">
          {item.category}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#F5F5F5]">
          {item.title}
        </h3>
        <p className="mt-1 font-hud text-xs font-semibold text-[#92949C]">
          {item.issuer} · {item.period}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-[#92949C] sm:text-sm">
          {item.detail}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
        <span className="flex items-center gap-1.5 text-[#F5F5F5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00E676]" />
          VERIFIED RECORD
        </span>
        <Award className="h-3.5 w-3.5 text-[#FF1801]" />
      </div>
    </div>
  );
}

export function PodiumSection() {
  return (
    <section
      id="podium"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      <div className="bg-carbon-weave pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              HIGHLIGHTS &amp; CREDENTIALS // TROPHY PODIUM
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              ACHIEVEMENTS &amp; MILESTONES
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#92949C]">
            Verified academic standings, industry deployment experience, and
            open-source engineering milestones—zero fabricated awards.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PODIUM_TROPHIES.map((trophy) => (
            <TrophyCard key={trophy.id} item={trophy} />
          ))}
        </div>
      </div>
    </section>
  );
}
