"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Maximize2,
  X,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Sparkles,
} from "lucide-react";
import { GRAND_PRIX_PROJECTS, ProjectEntry } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";
import { GitHubIcon } from "./BrandIcons";

function ProjectScreenPreview({ project }: { project: ProjectEntry }) {
  if (project.previewType === "cognify") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border border-white/15 bg-[#09081B] p-4 text-left shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF1801]" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-[#00E676]" />
          </div>
          <span className="font-mono text-[10px] text-white/50">
            cognify-teacher.vercel.app
          </span>
        </div>

        <div className="my-auto flex flex-col items-center py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5B4BFF] shadow-[0_0_24px_rgba(91,75,255,0.5)]">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <p className="mt-2 font-sans text-sm font-bold text-white">
            AI Exam Platform
          </p>
          <p className="text-[10px] text-white/55">
            Login Portal - Intelligent Assessment System
          </p>

          <div className="mt-3 w-full max-w-[230px] rounded-md border border-white/10 bg-[#12112D]/90 p-3">
            <p className="text-[11px] font-semibold text-white">
              Student &amp; Teacher Login
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="rounded border border-white/10 bg-[#0A091E] px-2 py-1 text-[9px] text-white/40">
                email@example.com
              </div>
              <div className="flex items-center justify-between rounded bg-[#5B4BFF] px-2 py-1 text-[9px] font-semibold text-white">
                <span>10s Timed MCQ Engine</span>
                <span>ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-white/45">
          <span>SUPABASE AUTH + SSR</span>
          <span className="text-[#00E676]">LIVE PORTAL</span>
        </div>
      </div>
    );
  }

  if (project.previewType === "ai-summarizer") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border border-white/15 bg-[#09090B] p-4 text-left shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF1801]" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-[#00E676]" />
          </div>
          <span className="font-mono text-[10px] text-white/50">
            ai-summarizer-rho-two.vercel.app
          </span>
        </div>

        <div className="my-auto py-2">
          <p className="font-sans text-sm font-bold text-white">
            AI Text Transformer
          </p>
          <p className="text-[10px] text-white/50">
            Summarize, rewrite, and translate
          </p>

          <div className="mt-2.5 flex gap-1.5">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[9px] font-semibold text-black">
              Summarize
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[9px] text-white/75">
              Translate
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[9px] text-white/75">
              Rewrite
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded border border-white/10 bg-[#111216] p-2">
              <p className="text-[9px] text-white/45">Input</p>
              <p className="mt-1 text-[9px] text-white/70">
                Paste document text...
              </p>
              <div className="mt-3 rounded bg-[#00E676] py-1 text-center text-[9px] font-bold text-black">
                Transform
              </div>
            </div>
            <div className="rounded border border-white/10 bg-[#111216] p-2">
              <p className="text-[9px] text-white/45">Output</p>
              <p className="mt-1 text-[9px] text-[#00E676]">
                • 5-bullet summary
                <br />• Tamil / EN mode
              </p>
              <div className="mt-2 rounded border border-white/15 py-0.5 text-center text-[9px] text-white/75">
                Copy
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-white/45">
          <span>GPT-4O-MINI VIA OPENROUTER</span>
          <span className="text-[#00E676]">LIVE APP</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border border-white/15 bg-[#0C0D11] p-4 text-left shadow-inner">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF1801]" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span className="font-mono text-[10px] text-[#FF1801]">
          STATUS // DEPLOYMENT 404
        </span>
      </div>

      <div className="my-auto py-3">
        <div className="bg-micro-grid rounded border border-white/10 bg-[#08090B] p-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF1801]">
            ARCHITECTURE SPEC
          </p>
          <p className="mt-1 font-display text-lg font-bold uppercase text-[#F5F5F5]">
            Stock Management System
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="border border-white/10 bg-[#141519] px-2 py-0.5 font-mono text-[9px] text-[#92949C]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-[#92949C]">
        <span>NEXT.JS + SUPABASE + TANSTACK</span>
        <span className="text-[#FF1801]">ARCHIVE ENTRY</span>
      </div>
    </div>
  );
}

export function GrandPrixSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [filterId, setFilterId] = useState<string>("all");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visibleProjects =
    filterId === "all"
      ? GRAND_PRIX_PROJECTS
      : GRAND_PRIX_PROJECTS.filter((p) => p.id === filterId);

  const openModal = (project: ProjectEntry) => {
    f1Audio.playTelemetryClick();
    setSelectedProject(project);
  };

  return (
    <section
      id="grand-prix"
      className="scroll-mt-24 relative border-t border-white/10 bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF1801]">
              FEATURED PROJECTS // GRAND PRIX ENTRIES
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F5] sm:text-6xl">
              PRODUCTION PROJECTS
            </h2>
          </div>

          {/* Quick Project Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                f1Audio.playTelemetryClick();
                setFilterId("all");
              }}
              className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                filterId === "all"
                  ? "border-[#FF1801] bg-[#FF1801] text-white"
                  : "border-white/15 bg-[#141519] text-[#92949C] hover:border-white/35 hover:text-[#F5F5F5]"
              }`}
            >
              All ({GRAND_PRIX_PROJECTS.length})
            </button>
            {GRAND_PRIX_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  f1Audio.playTelemetryClick();
                  setFilterId(proj.id);
                }}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  filterId === proj.id
                    ? "border-[#FF1801] bg-[#FF1801]/20 text-[#F5F5F5]"
                    : "border-white/15 bg-[#141519] text-[#92949C] hover:border-white/35 hover:text-[#F5F5F5]"
                }`}
              >
                {proj.name}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Natural Scroll Project Cards (No Scroll-Hijacking Pin) */}
        <div className="space-y-8">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="clip-chamfer-md group relative flex w-full flex-col overflow-hidden border border-white/15 bg-[#141519] transition-colors hover:border-[#FF1801]/50"
            >
              {/* Top Racing Kerb Accent */}
              <div className="kerb-stripe h-1.5 w-full opacity-80" />

              <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
                {/* Left: Project Visual Stage */}
                <div className="relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#08090B] p-4 lg:col-span-5">
                  <Image
                    src={project.image}
                    alt={`${project.name} motorsport backdrop`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center opacity-25 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="relative z-10 mb-3 flex items-center justify-between">
                    <span className="bg-[#FF1801] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      {project.gpNumber}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92949C]">
                      {project.circuitCode}
                    </span>
                  </div>

                  <div className="relative z-10 h-[240px] sm:h-[260px]">
                    <ProjectScreenPreview project={project} />
                  </div>

                  <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                    <span>{`PROJECT 0${idx + 1}`}</span>
                    <span className="text-[#00E676]">{project.accentLabel}</span>
                  </div>
                </div>

                {/* Right: Engineering Telemetry & Details */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF1801]">
                      {project.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-black italic uppercase tracking-tight text-[#F5F5F5] sm:text-5xl">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-4 border-l-2 border-[#FF1801] bg-[#08090B]/80 p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF1801]">
                        PROBLEM SOLVED
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#92949C] sm:text-sm">
                        {project.problemsSolved}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-1.5">
                      {project.keyFeatures.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#F5F5F5]/85 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00E676]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/12 bg-[#08090B] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Action Footer */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    {project.liveAvailable ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        className="clip-chamfer-sm inline-flex items-center gap-2 bg-[#FF1801] px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#e11500]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        title={project.statusNote}
                        className="inline-flex items-center gap-2 border border-[#FF1801]/40 bg-[#FF1801]/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#FF1801]"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        <span>Demo Offline (404)</span>
                      </span>
                    )}

                    {project.githubAvailable ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CODE"
                        className="inline-flex items-center gap-2 border border-white/20 bg-[#08090B] px-4 py-2.5 font-hud text-xs font-bold uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors hover:border-white/50"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-white/10 bg-[#08090B] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#92949C]">
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repo Private</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="ml-auto inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#92949C] transition-colors hover:border-[#FF1801] hover:text-[#F5F5F5]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Full Specs</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Project Telemetry Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.name} detailed specifications`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="clip-chamfer-md relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/20 bg-[#141519] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF1801]">
                  {`${selectedProject.gpNumber} // ${selectedProject.circuitCode}`}
                </p>
                <h3 className="mt-1 font-display text-4xl font-black italic uppercase text-[#F5F5F5]">
                  {selectedProject.name}
                </h3>
                <p className="mt-1 text-sm text-[#92949C]">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project telemetry modal"
                className="border border-white/15 bg-[#08090B] p-2 text-[#F5F5F5] hover:border-[#FF1801]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
                  <Layers className="h-3.5 w-3.5 text-[#FF1801]" />
                  <span>Overview</span>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#92949C]">
                  {selectedProject.description}
                </p>
              </div>

              <div className="border-l-2 border-[#FF1801] bg-[#08090B] p-4">
                <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF1801]">
                  Problems Solved
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F5F5]/90">
                  {selectedProject.problemsSolved}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
                  Key Engineering Features
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.keyFeatures.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#F5F5F5]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E676]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/15 bg-[#08090B] px-3 py-1 font-mono text-xs text-[#F5F5F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.statusNote && (
                <div className="flex items-center gap-2 border border-[#FF1801]/40 bg-[#FF1801]/10 p-3 font-mono text-xs text-[#FF1801]">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{selectedProject.statusNote}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                {selectedProject.liveAvailable && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clip-chamfer-sm inline-flex items-center gap-2 bg-[#FF1801] px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-widest text-white"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubAvailable && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 bg-[#08090B] px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-widest text-[#F5F5F5]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
