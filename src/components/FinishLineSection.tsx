"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/base-path";
import {
  ArrowUp,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { DRIVER_PROFILE } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface FinishLineSectionProps {
  onNavigate: (id: string) => void;
}

export function FinishLineSection({ onNavigate }: FinishLineSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DRIVER_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()} (${email.trim()})`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:${DRIVER_PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="finish-line"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#08090B]"
    >
      {/* Dramatic Chequered Flag Strip */}
      <div className="bg-chequered-pattern h-6 w-full opacity-90" />

      {/* Finish Line Night Backdrop */}
      <div className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={`${BASE_PATH}/images/finish-line.webp`}
            alt="Night Formula 1 chequered finish line"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/82 to-[#08090B]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Closing Headline */}
          <div className="mb-14 border-b border-white/10 pb-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#FF1801]">
              CONTACT &amp; HIRING // FINISH LINE
            </p>
            <h2 className="mt-3 max-w-4xl font-display text-5xl font-black italic uppercase leading-[0.94] tracking-tight text-[#F5F5F5] sm:text-7xl">
              EVERY GREAT RACE STARTS WITH A CONVERSATION.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-[#92949C] sm:text-lg">
              Have a project, full-stack engineering role, or internship collaboration
              in mind? Open a direct pit-radio line below.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Direct Channels & Resume */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              {/* Email & Phone Card */}
              <div className="clip-chamfer-sm border border-white/15 bg-[#141519]/95 p-5 space-y-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF1801]">
                    DIRECT PIT RADIO // EMAIL &amp; PHONE
                  </span>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${DRIVER_PROFILE.email}`}
                      className="flex items-center gap-2.5 font-hud text-base font-bold text-[#F5F5F5] hover:text-[#FF1801] sm:text-lg"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#FF1801]" />
                      <span className="break-all">{DRIVER_PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 border border-white/15 bg-[#08090B] p-2 text-[#F5F5F5] transition-colors hover:border-[#FF1801]"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-[#00E676]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <a
                    href={`tel:${DRIVER_PROFILE.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#F5F5F5] hover:text-[#FF1801]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#00E676]" />
                    <span>{DRIVER_PROFILE.phone}</span>
                  </a>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#92949C]">
                    {DRIVER_PROFILE.location}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={DRIVER_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clip-chamfer-sm group flex items-center gap-3 border border-white/15 bg-[#141519]/95 p-4 transition-colors hover:border-[#FF1801]"
                >
                  <GitHubIcon className="h-5 w-5 text-[#F5F5F5] transition-colors group-hover:text-[#FF1801]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[#92949C]">
                      SOURCE REPOS
                    </p>
                    <p className="font-hud text-sm font-bold text-[#F5F5F5]">
                      GitHub
                    </p>
                  </div>
                </a>

                <a
                  href={DRIVER_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clip-chamfer-sm group flex items-center gap-3 border border-white/15 bg-[#141519]/95 p-4 transition-colors hover:border-[#FF1801]"
                >
                  <LinkedInIcon className="h-5 w-5 text-[#F5F5F5] transition-colors group-hover:text-[#FF1801]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[#92949C]">
                      NETWORK
                    </p>
                    <p className="font-hud text-sm font-bold text-[#F5F5F5]">
                      LinkedIn
                    </p>
                  </div>
                </a>
              </div>

              {/* Resume Download Card */}
              <a
                href={DRIVER_PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clip-chamfer-sm flex items-center justify-between border border-[#FF1801]/60 bg-[#FF1801]/12 p-5 transition-colors hover:bg-[#FF1801]/22"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#FF1801]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF1801]">
                      OFFICIAL RESUME PDF
                    </p>
                    <p className="font-hud text-base font-bold text-[#F5F5F5]">
                      Open / Download Resume (PDF)
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold uppercase text-[#F5F5F5]">
                  PDF →
                </span>
              </a>
            </div>

            {/* Right: Interactive Contact Form */}
            <div className="clip-chamfer-md min-w-0 border border-white/15 bg-[#141519]/95 p-6 sm:p-8 lg:col-span-7">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F5]">
                  SEND TRANSMISSION // GET IN TOUCH
                </span>
                <span className="font-mono text-[10px] text-[#00E676]">
                  RESPONSE CHANNEL OPEN
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#92949C]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#92949C]/50 focus:border-[#FF1801] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#92949C]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#92949C]/50 focus:border-[#FF1801] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#92949C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#92949C]/50 focus:border-[#FF1801] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="clip-chamfer-sm inline-flex items-center gap-2 bg-[#FF1801] px-6 py-3 font-hud text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#e11500]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </MagneticButton>

                  {submitted && (
                    <span className="font-mono text-xs text-[#00E676]">
                      Mail client prepared — or email {DRIVER_PROFILE.email} directly.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Footer + Return to Starting Grid */}
          <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#92949C]">
              © 2026 {DRIVER_PROFILE.name} · BUILT WITH NEXT.JS &amp; GSAP
            </div>

            <button
              type="button"
              onClick={() => onNavigate("starting-grid")}
              className="clip-chamfer-sm inline-flex items-center gap-2 border border-white/20 bg-[#141519] px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF1801] hover:bg-[#FF1801]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Return to Starting Grid</span>
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
}
