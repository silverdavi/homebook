import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  isMusicEnabled,
  isSfxEnabled,
  setMusicEnabled,
  setSfxEnabled,
  isMusicPlaying,
} from "@/lib/games/audio";

// Mock localStorage
const store: Record<string, string> = {};
beforeEach(() => {
  Object.keys(store).forEach((k) => delete store[k]);
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, val: string) => { store[key] = val; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
  });

  // Mock AudioContext — must be a constructable function (not arrow)
  vi.stubGlobal("AudioContext", function MockAudioContext(this: Record<string, unknown>) {
    this.state = "running";
    this.resume = vi.fn();
    this.currentTime = 0;
    this.sampleRate = 44100;
    this.destination = {};
    this.createOscillator = vi.fn().mockReturnValue({
      type: "sine",
      frequency: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    });
    this.createGain = vi.fn().mockReturnValue({
      gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
      connect: vi.fn(),
    });
    // Noise bursts (playNoise) need a buffer, a buffer source and a filter
    this.createBuffer = vi.fn((_channels: number, length: number) => {
      const data = new Float32Array(length);
      return { getChannelData: () => data };
    });
    this.createBufferSource = vi.fn().mockReturnValue({
      buffer: null,
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    });
    this.createBiquadFilter = vi.fn().mockReturnValue({
      type: "lowpass",
      frequency: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
    });
  });
});

// Background music was removed in 1007a2a; the music API is kept as no-op stubs.
describe("isMusicEnabled (deprecated stub)", () => {
  it("returns false by default", () => {
    expect(isMusicEnabled()).toBe(false);
  });

  it("returns false even if an old preference says enabled", () => {
    store["games_music_enabled"] = "true";
    expect(isMusicEnabled()).toBe(false);
  });
});

describe("isSfxEnabled", () => {
  it("returns true by default", () => {
    expect(isSfxEnabled()).toBe(true);
  });

  it("returns false when explicitly disabled", () => {
    store["games_sfx_enabled"] = "false";
    expect(isSfxEnabled()).toBe(false);
  });
});

describe("setMusicEnabled (deprecated stub)", () => {
  it("does not throw and does not persist anything", () => {
    expect(() => setMusicEnabled(true)).not.toThrow();
    expect(() => setMusicEnabled(false)).not.toThrow();
    expect(store["games_music_enabled"]).toBeUndefined();
    expect(isMusicEnabled()).toBe(false);
  });
});

describe("setSfxEnabled", () => {
  it("persists enabled state", () => {
    setSfxEnabled(true);
    expect(store["games_sfx_enabled"]).toBe("true");
  });

  it("persists disabled state", () => {
    setSfxEnabled(false);
    expect(store["games_sfx_enabled"]).toBe("false");
  });
});

describe("SFX functions (fresh module per test)", () => {
  it("sfxCorrect does not throw when SFX enabled", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxCorrect()).not.toThrow();
  });

  it("sfxWrong does not throw when SFX enabled", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxWrong()).not.toThrow();
  });

  it("sfxClick does not throw", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxClick()).not.toThrow();
  });

  it("sfxCombo does not throw", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxCombo(5)).not.toThrow();
  });

  it("sfxGameOver does not throw", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxGameOver()).not.toThrow();
  });

  it("sfxCountdown does not throw", async () => {
    vi.resetModules();
    const mod = await import("@/lib/games/audio");
    expect(() => mod.sfxCountdown()).not.toThrow();
  });
});

describe("isMusicPlaying", () => {
  it("returns false initially", () => {
    expect(isMusicPlaying()).toBe(false);
  });
});
