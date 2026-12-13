"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Mail, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import {
  DRIVER_PROFILE,
  GARAGE_SYSTEMS,
  GRAND_PRIX_PROJECTS,
  CAREER_CHECKPOINTS,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#08090B] px-4 py-10 text-[#F5F5F5] sm:px-6 lg:px-8 print:bg-white print:p-0 print:text-black">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-white/15 bg-[#141519] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#FF1801]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="clip-chamfer-sm inline-flex items-center gap-2 bg-[#FF1801] px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#e11500]"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="mx-auto max-w-4xl border border-white/15 bg-[#141519] p-8 sm:p-12 print:border-0 print:bg-white print:p-6">
        {/* Header */}
        <header className="border-b border-white/15 pb-6 print:border-black/20">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF1801]">
            DRIVER ENGINEERING RESUME // CAR #{DRIVER_PROFILE.carNumber}
          </p>
          <h1 className="mt-1 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
            {DRIVER_PROFILE.name}
          </h1>
          <p className="mt-1 font-hud text-base font-semibold text-[#92949C] print:text-neutral-700">
            {DRIVER_PROFILE.designation} · {DRIVER_PROFILE.secondaryRole}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-[#F5F5F5] print:text-neutral-800">
            <a
              href={`mailto:${DRIVER_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FF1801]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FF1801]" />
              <span>{DRIVER_PROFILE.email}</span>
            </a>
            <a
              href={DRIVER_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FF1801]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#FF1801]" />
              <span>github.com/Sankar2316046</span>
            </a>
            <a
              href={DRIVER_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FF1801]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#FF1801]" />
              <span>linkedin.com/in/gomathysankar-r</span>
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF1801]">
            SUMMARY
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#F5F5F5]/90 print:text-neutral-800">
            {DRIVER_PROFILE.aboutBio} {DRIVER_PROFILE.githubBioNote}
          </p>
        </section>

        {/* Experience & Education */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF1801]">
            EXPERIENCE &amp; EDUCATION
          </h2>
          <div className="mt-3 space-y-4">
            {[...CAREER_CHECKPOINTS].reverse().map((cp) => (
              <div
                key={cp.id}
                className="border-l-2 border-[#FF1801]/70 pl-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-hud text-base font-bold">
                    {cp.title} — {cp.organization}
                  </h3>
                  <span className="font-mono text-xs text-[#92949C] print:text-neutral-600">
                    {cp.year} {cp.metric ? `· ${cp.metric}` : ""}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#92949C] print:text-neutral-700">
                  {cp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF1801]">
            TECHNICAL SKILLS
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {GARAGE_SYSTEMS.map((sys) => (
              <div
                key={sys.id}
                className="border border-white/10 bg-[#08090B]/70 p-3 print:border-neutral-300 print:bg-neutral-50"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF1801]">
                  {sys.domain}
                </p>
                <p className="mt-1 text-xs text-[#F5F5F5] print:text-neutral-900">
                  {sys.skills.map((s) => s.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF1801]">
            PROJECTS
          </h2>
          <div className="mt-3 space-y-4">
            {GRAND_PRIX_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="border border-white/10 bg-[#08090B]/70 p-4 print:border-neutral-300 print:bg-neutral-50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-hud text-base font-bold">
                    {proj.name} — {proj.subtitle}
                  </h3>
                  {proj.liveAvailable && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print inline-flex items-center gap-1 font-mono text-[11px] text-[#00E676]"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#92949C] print:text-neutral-700">
                  {proj.description}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[#F5F5F5]/80 print:text-neutral-800">
                  Stack: {proj.techStack.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
