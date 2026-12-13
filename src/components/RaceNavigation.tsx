"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Volume2, VolumeX, FileText } from "lucide-react";
import { NAV_ITEMS, DRIVER_PROFILE } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";

interface RaceNavigationProps {
  activeSection: string;
  scrollProgress: number;
  speedKmh: number;
  soundMuted: boolean;
  onToggleSound: () => void;
  onNavigate: (id: string) => void;
}

export function RaceNavigation({
  activeSection,
  scrollProgress,
  speedKmh,
  soundMuted,
  onToggleSound,
  onNavigate,
}: RaceNavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLinkClick = (id: string) => {
    f1Audio.playTelemetryClick();
    setMobileOpen(false);
    onNavigate(id);
  };

  // Percentage clamped 2%..98% so the mini F1 car never clips off-track
  const carLeftPct = Math.min(97.5, Math.max(2, scrollProgress * 100));

  return (
    <header className="fixed inset-x-0 top-0 z-50 max-w-full overflow-x-clip border-b border-white/10 bg-[#08090B]/92 backdrop-blur-md">
      {/* Main Pit Wall Nav Row */}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Driver Monogram & Number */}
        <button
          type="button"
          onClick={() => handleLinkClick("starting-grid")}
          className="group flex items-center gap-3 text-left focus:outline-none"
          aria-label="Return to Starting Grid"
        >
          <div className="clip-chamfer-sm flex h-9 items-center gap-1.5 border border-[#FF1801]/70 bg-[#141519] px-3 transition-colors group-hover:border-[#FF1801] group-hover:bg-[#FF1801]/15">
            <span className="font-display text-lg font-extrabold italic tracking-wider text-[#F5F5F5]">
              {DRIVER_PROFILE.monogram}
            </span>
            <span className="h-3.5 w-px bg-white/20" />
            <span className="font-mono text-xs font-bold text-[#FF1801]">
              #{DRIVER_PROFILE.carNumber}
            </span>
          </div>
          <div className="hidden xl:block">
            <p className="font-hud text-[10px] font-semibold tracking-[0.22em] text-[#92949C]">
              TELEMETRY // LIVE
            </p>
            <p className="font-mono text-[11px] font-medium text-[#00E676]">
              {String(speedKmh).padStart(3, "0")} KM/H
            </p>
          </div>
        </button>

        {/* Desktop Nav Links with Recruiter-First Labels + F1 Subtitle */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                title={`${item.roleLabel} (${item.f1Label})`}
                className={`group relative flex flex-col items-start px-3 py-1.5 text-left transition-colors ${
                  isActive
                    ? "text-[#F5F5F5]"
                    : "text-[#92949C] hover:text-[#F5F5F5]"
                }`}
              >
                <span className="font-display text-sm font-bold uppercase tracking-[0.08em]">
                  {item.roleLabel}
                </span>
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#FF1801]"
                      : "text-[#92949C]/70 group-hover:text-[#92949C]"
                  }`}
                >
                  {item.f1Label}
                </span>
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0 h-[2px] bg-[#FF1801]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Sound, Resume, Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundMuted ? "Play F1 cinematic theme music" : "Mute F1 theme music"}
            title={soundMuted ? "Play F1 Cinematic Theme Audio" : "Mute F1 Theme Audio"}
            className={`flex h-9 items-center gap-1.5 border px-2.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              soundMuted
                ? "border-white/15 bg-[#141519] text-[#92949C] hover:border-white/30 hover:text-[#F5F5F5]"
                : "border-[#00E676]/50 bg-[#00E676]/10 text-[#00E676]"
            }`}
          >
            {soundMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundMuted ? "THEME OFF" : "F1 THEME ON"}
            </span>
          </button>

          <a
            href={DRIVER_PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-chamfer-sm hidden items-center gap-1.5 bg-[#FF1801] px-3.5 py-2 font-hud text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e01500] sm:flex"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#141519] text-[#F5F5F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Racing Circuit Scroll Progress Track */}
      <div
        aria-label="Race scroll progress"
        className="relative h-6 border-t border-white/5 bg-[#0B0C10]"
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">
          <span className="mr-3 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#92949C] sm:inline">
            LAP 01/01
          </span>

          <div className="relative h-2 flex-1">
            {/* Base Asphalt Track Line */}
            <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#25272C]" />

            {/* Active Driven Sector Red Trail */}
            <div
              className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#FF1801]"
              style={{ width: `${carLeftPct}%` }}
            />

            {/* Sector Tick Checkpoints */}
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  title={`Jump to ${item.f1Label} (${item.roleLabel})`}
                  aria-label={`Jump to ${item.f1Label} (${item.roleLabel})`}
                  className={`h-2 w-1 transition-colors ${
                    activeSection === item.id
                      ? "bg-[#00E676]"
                      : "bg-white/25 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            {/* Miniature Top-Down F1 Car Icon */}
            <div
              className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
              style={{ left: `${carLeftPct}%` }}
            >
              <svg
                width="26"
                height="12"
                viewBox="0 0 26 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_0_6px_rgba(255,24,1,0.75)]"
              >
                {/* Rear Wing */}
                <rect x="0.5" y="1.5" width="3" height="9" rx="0.5" fill="#FF1801" />
                {/* Rear Tyres */}
                <rect x="4.5" y="0.5" width="4" height="2.2" rx="0.5" fill="#F5F5F5" />
                <rect x="4.5" y="9.3" width="4" height="2.2" rx="0.5" fill="#F5F5F5" />
                {/* Chassis Body */}
                <path
                  d="M3.5 4.2L9 3L19 4.5L24.5 5.6V6.4L19 7.5L9 9L3.5 7.8V4.2Z"
                  fill="#F5F5F5"
                />
                {/* Red Cockpit Stripe */}
                <path d="M9 5.2H17.5L19.5 6L17.5 6.8H9V5.2Z" fill="#FF1801" />
                {/* Front Tyres */}
                <rect x="16.5" y="0.8" width="3.8" height="2" rx="0.5" fill="#F5F5F5" />
                <rect x="16.5" y="9.2" width="3.8" height="2" rx="0.5" fill="#F5F5F5" />
                {/* Front Wing */}
                <rect x="22.5" y="1.2" width="2.8" height="9.6" rx="0.6" fill="#FF1801" />
              </svg>
            </div>
          </div>

          <span className="ml-3 font-mono text-[10px] font-semibold text-[#F5F5F5]">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#08090B]/98 px-4 py-5 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex flex-col border px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? "border-[#FF1801] bg-[#FF1801]/12"
                      : "border-white/10 bg-[#141519] hover:border-white/25"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#92949C]">
                    {`0${idx + 1} // ${item.roleLabel.toUpperCase()}`}
                  </span>
                  <span className="font-display text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
                    {item.f1Label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <a
              href={DRIVER_PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="clip-chamfer-sm flex flex-1 items-center justify-center gap-2 bg-[#FF1801] py-2.5 font-hud text-xs font-bold uppercase tracking-widest text-white"
            >
              <FileText className="h-4 w-4" />
              <span>Open Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
