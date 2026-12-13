"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_ITEMS } from "@/data/portfolio";
import { f1Audio } from "@/lib/audio";
import { CustomCursor } from "./CustomCursor";
import { RaceNavigation } from "./RaceNavigation";
import { RaceStartLoader } from "./RaceStartLoader";
import { HeroSection } from "./HeroSection";
import { DriverSection } from "./DriverSection";
import { GarageSection } from "./GarageSection";
import { GrandPrixSection } from "./GrandPrixSection";
import { CircuitSection } from "./CircuitSection";
import { PodiumSection } from "./PodiumSection";
import { PitWallSection } from "./PitWallSection";
import { FinishLineSection } from "./FinishLineSection";

gsap.registerPlugin(ScrollTrigger);

const INTRO_SESSION_KEY = "gs_f1_intro_seen_v1";

export function PortfolioShell() {
  const [introMode, setIntroMode] = useState<"pending" | "loader" | "done">("pending");
  const [soundMuted, setSoundMuted] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("starting-grid");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [speedKmh, setSpeedKmh] = useState(0);

  const lenisRef = useRef<Lenis | null>(null);
  const speedDecayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Show Race Start sequence only once per browser session (and skip if reduced motion)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seen = sessionStorage.getItem(INTRO_SESSION_KEY);
      const hasHash = Boolean(window.location.hash);
      if (reduced || seen || hasHash) {
        setIntroMode("done");
      } else {
        setIntroMode("loader");
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    setIntroMode("done");
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroMode("loader");
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundMuted((prev) => {
      const next = !prev;
      f1Audio.setMuted(next);
      return next;
    });
  }, []);

  // Initialize Lenis Smooth Scroll + GSAP ScrollTrigger synchronization
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const onNativeScroll = () => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => window.removeEventListener("scroll", onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      setScrollProgress(Number.isFinite(e.progress) ? e.progress : 0);

      const kmh = Math.min(340, Math.round(Math.abs(e.velocity) * 14));
      setSpeedKmh(kmh);

      if (speedDecayTimer.current) clearTimeout(speedDecayTimer.current);
      speedDecayTimer.current = setTimeout(() => setSpeedKmh(0), 180);
    });

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -92 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#08090B] text-[#F5F5F5]">
      <CustomCursor />

      {introMode === "pending" && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#08090B]"
        />
      )}

      {introMode === "loader" && (
        <RaceStartLoader
          onComplete={handleLoaderComplete}
          soundMuted={soundMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      <RaceNavigation
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        speedKmh={speedKmh}
        soundMuted={soundMuted}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
      />

      <main className="w-full overflow-x-clip">
        <HeroSection ready={introMode === "done"} onNavigate={handleNavigate} />
        <DriverSection />
        <GarageSection />
        <GrandPrixSection />
        <CircuitSection />
        <PodiumSection />
        <PitWallSection speedKmh={speedKmh} onReplayIntro={handleReplayIntro} />
        <FinishLineSection onNavigate={handleNavigate} />
      </main>
    </div>
  );
}
