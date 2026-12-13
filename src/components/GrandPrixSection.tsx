"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Maximize2,
  X,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { GRAND_PRIX_PROJECTS, ProjectEntry } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";
import { GitHubIcon } from "./BrandIcons";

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

        {/* Clean Natural Scroll Project Cards */}
        <div className="space-y-8">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="clip-chamfer-md group relative flex w-full flex-col overflow-hidden border border-white/15 bg-[#141519] transition-colors hover:border-[#FF1801]/50"
            >
              {/* Top Racing Kerb Accent */}
              <div className="kerb-stripe h-1.5 w-full opacity-80" />

              <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
                {/* Left: Generated Bespoke Project Showcase Frame */}
                <div className="relative flex min-w-0 flex-col justify-between overflow-hidden border border-white/10 bg-[#08090B] p-4 lg:col-span-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="bg-[#FF1801] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      {project.gpNumber}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92949C]">
                      {project.circuitCode}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0C0D11]">
                    <Image
                      src={project.image}
                      alt={`${project.name} — ${project.subtitle}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/70 via-transparent to-transparent" />
                  </div>

                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                    <span>{`PROJECT 0${idx + 1}`}</span>
                    <span className="text-[#00E676]">{project.accentLabel}</span>
                  </div>
                </div>

                {/* Right: Engineering Telemetry & Details */}
                <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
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
                        ENGINEERING SOLUTION
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#92949C] sm:text-sm">
                        {project.problemsSolved}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-1.5">
                      {project.keyFeatures.map((feat) => (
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
                    {project.liveUrl && (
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
                    )}

                    {project.githubUrl && (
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

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                {selectedProject.liveUrl && (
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
                {selectedProject.githubUrl && (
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
