"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  FileText,
  GraduationCap,
  Mail,
} from "lucide-react";
import { DRIVER_PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const carLayerRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 55, y: 48 });

  // GSAP Entrance & Parallax ScrollTrigger
  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (carLayerRef.current) {
        gsap.to(carLayerRef.current, {
          yPercent: 12,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (numberRef.current) {
        gsap.to(numberRef.current, {
          xPercent: -6,
          opacity: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      id="starting-grid"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#08090B] pt-28 pb-16"
    >
      {/* Parallax 4K Formula 1 Studio Car Backdrop */}
      <div
        ref={carLayerRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={`${BASE_PATH}/images/hero-car.webp`}
          alt="Obsidian carbon-fiber Formula 1 race car backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70 sm:object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B] via-[#08090B]/82 to-[#08090B]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-[#08090B]/70" />
      </div>

      {/* Interactive Pointer Spotlight Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${spot.x}% ${spot.y}%, rgba(255, 24, 1, 0.12), rgba(255, 255, 255, 0.03) 38%, transparent 72%)`,
        }}
      />

      {/* Technical Grid Overlay */}
      <div className="bg-telemetry-grid pointer-events-none absolute inset-0 z-[2] opacity-35" />

      {/* Subtle Giant Racing Number */}
      <div
        ref={numberRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-12 z-[2] select-none font-display text-[10rem] font-black italic leading-none tracking-tighter text-stroke-white opacity-20 sm:right-8 sm:text-[16rem] lg:text-[21rem]"
      >
        #{DRIVER_PROFILE.carNumber}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left Developer Identity */}
          <div className="min-w-0 lg:col-span-7">
            {/* Availability & Role Badge */}
            <div className="hero-reveal mb-5 inline-flex max-w-full items-center gap-2.5 border border-white/15 bg-[#141519]/92 px-3 py-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#00E676] animate-telemetry-pulse" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F5F5] sm:text-[11px] sm:tracking-[0.18em]">
                OPEN TO SOFTWARE ENGINEERING &amp; FULL-STACK ROLES
              </span>
            </div>

            {/* Concept Tagline */}
            <p className="hero-reveal mb-2.5 font-hud text-xs font-bold uppercase tracking-[0.24em] text-[#FF1801] sm:text-sm">
              {DRIVER_PROFILE.slogan}
            </p>

            {/* Developer Name */}
            <h1 className="hero-reveal font-display text-[clamp(2.25rem,9vw,6.25rem)] font-black italic uppercase leading-[0.92] tracking-tight text-[#F5F5F5] break-words">
              {DRIVER_PROFILE.name}
            </h1>

            {/* Designation */}
            <div className="hero-reveal mt-4 flex items-center gap-3">
              <span className="h-[3px] w-10 shrink-0 bg-[#FF1801]" />
              <p className="font-hud text-base font-semibold uppercase tracking-[0.1em] text-[#F5F5F5] sm:text-xl">
                {DRIVER_PROFILE.designation}
              </p>
            </div>

            {/* Intro Copy */}
            <p className="hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-[#D0D2D9] sm:text-lg">
              {DRIVER_PROFILE.heroIntro}
            </p>

            {/* Primary Recruiter CTAs */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => onNavigate("grand-prix")}
                className="clip-chamfer-sm group inline-flex items-center gap-2.5 bg-[#FF1801] px-6 py-3.5 font-hud text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_36px_rgba(255,24,1,0.35)] transition-colors hover:bg-[#e11500]"
                ariaLabel="View Projects"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <a
                href={DRIVER_PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clip-chamfer-sm inline-flex items-center gap-2.5 border border-white/25 bg-[#141519]/92 px-6 py-3.5 font-hud text-sm font-bold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF1801] hover:bg-[#1b1d24]"
              >
                <FileText className="h-4 w-4 text-[#FF1801]" />
                <span>Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate("finish-line")}
                className="inline-flex items-center gap-2 border border-white/15 bg-[#08090B]/80 px-5 py-3.5 font-hud text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-white/40"
              >
                <Mail className="h-4 w-4 text-[#92949C]" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          {/* Right Recruiter Snapshot Card (F1 Telemetry Styled) */}
          <div className="hero-reveal min-w-0 lg:col-span-5">
            <div className="clip-chamfer-md border border-white/15 bg-[#141519]/94 p-5 sm:p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
                  CANDIDATE TELEMETRY SNAPSHOT
                </span>
                <span className="bg-[#00E676]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#00E676]">
                  AVAILABLE
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 border border-white/10 bg-[#08090B]/90 p-3.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1801]" />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                      CURRENT ROLE
                    </span>
                    <p className="font-hud text-sm font-bold text-[#F5F5F5]">
                      Full Stack Developer Intern — Webzenith Solutions
                    </p>
                    <p className="text-xs text-[#92949C]">
                      Dec 2024 – Present
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border border-white/10 bg-[#08090B]/90 p-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]" />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                      EDUCATION
                    </span>
                    <p className="font-hud text-sm font-bold text-[#F5F5F5]">
                      B.E. Computer Science · CGPA 9.01 / 10.0
                    </p>
                    <p className="text-xs text-[#92949C]">
                      S.A Engineering College · Final Year
                    </p>
                  </div>
                </div>

                <div className="border border-white/10 bg-[#08090B]/90 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                    CORE ENGINEERING STACK
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "Next.js",
                      "React",
                      "TypeScript",
                      "Node.js",
                      "NestJS",
                      "Python / Flask",
                      "PostgreSQL",
                      "AWS & Docker",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/12 bg-[#141519] px-2 py-0.5 font-mono text-[11px] text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <div className="flex items-center gap-3">
                  <a
                    href={DRIVER_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#92949C] hover:text-[#F5F5F5]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#FF1801]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={DRIVER_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#92949C] hover:text-[#F5F5F5]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-[#FF1801]" />
                    <span>LinkedIn</span>
                  </a>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                  {DRIVER_PROFILE.location.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-reveal mt-10 flex items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onNavigate("driver")}
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#92949C] transition-colors hover:text-[#F5F5F5]"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-white/20 bg-[#141519] transition-colors group-hover:border-[#FF1801] group-hover:bg-[#FF1801]">
              <ArrowDown className="h-3.5 w-3.5 text-[#F5F5F5] animate-bounce" />
            </span>
            <span>Scroll to About Me &amp; Skills</span>
          </button>

          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#92949C] sm:inline">
            {DRIVER_PROFILE.email}
          </span>
        </div>
      </div>
    </section>
  );
}
