// F1 Theme Song & Telemetry Audio Engine
// Plays the bundled /audio/f1-theme.mp3 on explicit user toggle (never autoplays),
// plus crisp Web Audio feedback tones for starting lights and UI controls.

import { BASE_PATH } from "./base-path";

class F1AudioEngine {
  private ctx: AudioContext | null = null;
  private muted = true;
  private themeRunning = false;
  private htmlAudio: HTMLAudioElement | null = null;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute) {
      this.stopTheme();
    } else {
      this.ensureContext();
      this.startTheme();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public startTheme(): void {
    if (this.muted || this.themeRunning || typeof window === "undefined") return;
    this.themeRunning = true;

    if (!this.htmlAudio) {
      this.htmlAudio = new Audio(`${BASE_PATH}/audio/f1-theme.mp3`);
      this.htmlAudio.loop = true;
      this.htmlAudio.volume = 0.65;
    }

    this.htmlAudio.play().catch(() => {
      this.themeRunning = false;
    });
  }

  public stopTheme(): void {
    this.themeRunning = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public playStartBeep(index: number): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520 + index * 35, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public playLightsOutLaunch(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tone = ctx.createOscillator();
    const toneGain = ctx.createGain();
    tone.type = "triangle";
    tone.frequency.setValueAtTime(880, now);
    tone.frequency.exponentialRampToValueAtTime(1320, now + 0.14);
    toneGain.gain.setValueAtTime(0.07, now);
    toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    tone.connect(toneGain);
    toneGain.connect(ctx.destination);
    tone.start(now);
    tone.stop(now + 0.32);
  }

  public playTelemetryClick(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1100, now);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

export const f1Audio = new F1AudioEngine();
