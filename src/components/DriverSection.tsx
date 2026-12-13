"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Briefcase, Cpu, Music } from "lucide-react";
import { DRIVER_PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function DriverSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".driver-animate", {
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

  return (
    <section
      id="driver"
      ref={sectionRef}
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      {/* Subtle Helmet Studio Backdrop on Right */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-1/2">
        <Image
          src={`${BASE_PATH}/images/racing-helmet.webp`}
          alt=""
          fill
          sizes="50vw"
          className="object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B] via-[#08090B]/90 to-[#08090B]/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="driver-animate mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              ABOUT ME // DRIVER PROFILE
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              GOMATHYSANKAR R — PROFILE
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#92949C]">
            LICENSE // FULL STACK ENGINEER · #46
          </div>
        </div>

        {/* Main Driver Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Driver Portrait Column */}
          <div className="driver-animate min-w-0 lg:col-span-5">
            <div className="clip-chamfer-md relative overflow-hidden border border-white/15 bg-[#141519] p-3">
              {/* Top Racing Bar */}
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#92949C]">
                  DRIVER ID // {DRIVER_PROFILE.monogram}-046
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#00E676]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00E676]" />
                  ACTIVE ROSTER
                </span>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#08090B]">
                <Image
                  src={DRIVER_PROFILE.photo}
                  alt="Gomathy Sankar R in Formula 1 racing suit and carbon helmet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                {/* Corner Telemetry Framing */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-transparent p-5">
                  <p className="font-display text-3xl font-black italic uppercase tracking-wide text-[#F5F5F5]">
                    {DRIVER_PROFILE.name}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF1801]">
                    {DRIVER_PROFILE.secondaryRole}
                  </p>
                </div>
              </div>

              {/* Driver Strip Footer */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="border border-white/8 bg-[#08090B] px-3 py-2">
                  <span className="font-mono text-[10px] uppercase text-[#92949C]">
                    TEAM / INTERNSHIP
                  </span>
                  <p className="mt-0.5 font-hud font-semibold text-[#F5F5F5]">
                    Webzenith Solutions
                  </p>
                </div>
                <div className="border border-white/8 bg-[#08090B] px-3 py-2">
                  <span className="font-mono text-[10px] uppercase text-[#92949C]">
                    UNIVERSITY
                  </span>
                  <p className="mt-0.5 font-hud font-semibold text-[#F5F5F5]">
                    S.A Engineering College
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Driver Bio, Goals & Stats Column */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            {/* Bio Panel */}
            <div className="driver-animate clip-chamfer-tr border border-white/12 bg-[#141519]/90 p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-4 w-1 bg-[#FF1801]" />
                <h3 className="font-hud text-sm font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
                  ENGINEERING BRIEFING
                </h3>
              </div>

              <p className="text-lg leading-relaxed text-[#F5F5F5]/95 sm:text-xl">
                {DRIVER_PROFILE.aboutBio}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#92949C] sm:text-base">
                {DRIVER_PROFILE.githubBioNote}
              </p>

              {/* Career Focus & Education Breakdown */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="border border-white/10 bg-[#08090B]/80 p-4">
                  <div className="flex items-center gap-2 text-[#FF1801]">
                    <GraduationCap className="h-4 w-4" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      EDUCATION
                    </span>
                  </div>
                  <p className="mt-2 font-hud text-sm font-bold text-[#F5F5F5]">
                    B.E. Computer Science &amp; Engineering
                  </p>
                  <p className="mt-1 text-xs text-[#92949C]">
                    S.A. Engineering College · 2023 – 2027 · CGPA: 9.01
                  </p>
                </div>

                <div className="border border-white/10 bg-[#08090B]/80 p-4">
                  <div className="flex items-center gap-2 text-[#00E676]">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      EXPERIENCE
                    </span>
                  </div>
                  <p className="mt-2 font-hud text-sm font-bold text-[#F5F5F5]">
                    Full Stack Developer Intern
                  </p>
                  <p className="mt-1 text-xs text-[#92949C]">
                    Webzenith Solutions (Dec 2024 – Nov 2026) · Next.js &amp; Supabase
                  </p>
                </div>

                <div className="border border-white/10 bg-[#08090B]/80 p-4">
                  <div className="flex items-center gap-2 text-[#FF1801]">
                    <Cpu className="h-4 w-4" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      CORE SPECIALTIES
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5F5F5]/90">
                    End-to-end Next.js &amp; Node.js/NestJS apps, Supabase &amp; Firebase auth,
                    RBAC/PBAC authorization workflows, and Python/Flask AI pipelines.
                  </p>
                </div>

                <div className="border border-white/10 bg-[#08090B]/80 p-4">
                  <div className="flex items-center gap-2 text-[#F5F5F5]">
                    <Music className="h-4 w-4 text-[#FF1801]" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      MENTORSHIP &amp; OFF-TRACK
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5F5F5]/90">
                    Selected Mentor for Webzenith&apos;s 100 Days Bootcamp · 120+ LeetCode solved
                    · Off-track: playing keyboard.
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Telemetry Stats Grid */}
            <div className="driver-animate grid grid-cols-2 gap-4 sm:grid-cols-4">
              {DRIVER_PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group relative border border-white/12 bg-[#141519] p-4 transition-colors hover:border-[#FF1801]/70"
                >
                  <div className="h-0.5 w-8 bg-[#FF1801] transition-all group-hover:w-full" />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#92949C]">
                    {stat.label}
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-black italic text-[#F5F5F5] sm:text-4xl">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[10px] text-[#00E676]">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#92949C]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
