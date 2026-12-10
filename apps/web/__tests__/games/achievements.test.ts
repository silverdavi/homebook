import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  getAchievements,
  setAchievement,
  checkAchievements,
  getMedalDef,
  MEDALS,
  GAME_IDS,
  type GameStats,
  type MedalTier,
} from "@/lib/games/achievements";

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
});

describe("getAchievements", () => {
  it("returns empty object when nothing saved", () => {
    expect(getAchievements()).toEqual({});
  });

  it("returns saved achievements", () => {
    store["achievements"] = JSON.stringify({ "first-steps": "bronze", "sharpshooter": "gold" });
    expect(getAchievements()).toEqual({ "first-steps": "bronze", "sharpshooter": "gold" });
  });

  it("filters invalid tiers", () => {
    store["achievements"] = JSON.stringify({ "first-steps": "platinum" });
    expect(getAchievements()).toEqual({});
  });

  it("handles corrupted JSON gracefully", () => {
    store["achievements"] = "not-json";
    expect(getAchievements()).toEqual({});
  });
});

describe("setAchievement", () => {
  it("stores a new achievement", () => {
    setAchievement("first-steps", "bronze");
    const saved = JSON.parse(store["achievements"]);
    expect(saved["first-steps"]).toBe("bronze");
  });

  it("upgrades from bronze to silver", () => {
    setAchievement("first-steps", "bronze");
    setAchievement("first-steps", "silver");
    const saved = JSON.parse(store["achievements"]);
    expect(saved["first-steps"]).toBe("silver");
  });

  it("upgrades from silver to gold", () => {
    setAchievement("first-steps", "silver");
    setAchievement("first-steps", "gold");
    const saved = JSON.parse(store["achievements"]);
    expect(saved["first-steps"]).toBe("gold");
  });

  it("does NOT downgrade from gold to bronze", () => {
    setAchievement("first-steps", "gold");
    setAchievement("first-steps", "bronze");
    const saved = JSON.parse(store["achievements"]);
    expect(saved["first-steps"]).toBe("gold");
  });

  it("does NOT downgrade from silver to bronze", () => {
    setAchievement("first-steps", "silver");
    setAchievement("first-steps", "bronze");
    const saved = JSON.parse(store["achievements"]);
    expect(saved["first-steps"]).toBe("silver");
  });
});

describe("getMedalDef", () => {
  it("finds a medal by id", () => {
    const medal = getMedalDef("first-steps");
    expect(medal).toBeDefined();
    expect(medal!.name).toBe("First Steps");
  });

  it("returns undefined for unknown id", () => {
    expect(getMedalDef("nonexistent")).toBeUndefined();
  });
});

describe("MEDALS definitions", () => {
  it("has 22 medals with unique ids", () => {
    expect(MEDALS).toHaveLength(22);
    expect(new Set(MEDALS.map((m) => m.id)).size).toBe(MEDALS.length);
  });

  it("each medal has id, name, bronze, silver, gold", () => {
    for (const medal of MEDALS) {
      expect(medal.id).toBeTruthy();
      expect(medal.name).toBeTruthy();
      expect(medal.bronze.check).toBeTypeOf("function");
      expect(medal.silver.check).toBeTypeOf("function");
      expect(medal.gold.check).toBeTypeOf("function");
      expect(medal.bronze.requirement).toBeTruthy();
      expect(medal.silver.requirement).toBeTruthy();
      expect(medal.gold.requirement).toBeTruthy();
    }
  });
});

describe("checkAchievements — First Steps", () => {
  it("earns nothing after 2 games", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 2, { "math-blitz": 2 });
    expect(result.find((a) => a.medalId === "first-steps")).toBeUndefined();
  });

  it("earns bronze after 3 games", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 3, { "math-blitz": 3 });
    const firstSteps = result.find((a) => a.medalId === "first-steps");
    expect(firstSteps).toBeDefined();
    expect(firstSteps!.tier).toBe("bronze");
  });

  it("earns silver after 25 games", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 25, { "math-blitz": 25 });
    const firstSteps = result.find((a) => a.medalId === "first-steps");
    expect(firstSteps).toBeDefined();
    expect(firstSteps!.tier).toBe("silver");
  });

  it("earns gold after 100 games", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 100, { "math-blitz": 100 });
    const firstSteps = result.find((a) => a.medalId === "first-steps");
    expect(firstSteps).toBeDefined();
    expect(firstSteps!.tier).toBe("gold");
  });
});

describe("checkAchievements — Sharpshooter", () => {
  it("earns bronze at 80% accuracy", () => {
    const stats: GameStats = { gameId: "math-blitz", accuracy: 80 };
    const result = checkAchievements(stats, 1, { "math-blitz": 1 });
    const medal = result.find((a) => a.medalId === "sharpshooter");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("bronze");
  });

  it("earns only silver at 100% accuracy with fewer than 30 solved", () => {
    const stats: GameStats = { gameId: "math-blitz", accuracy: 100, solved: 29 };
    const result = checkAchievements(stats, 1, { "math-blitz": 1 });
    const medal = result.find((a) => a.medalId === "sharpshooter");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("silver");
  });

  it("earns gold at 100% accuracy with 30+ solved", () => {
    const stats: GameStats = { gameId: "math-blitz", accuracy: 100, solved: 30 };
    const result = checkAchievements(stats, 1, { "math-blitz": 1 });
    const medal = result.find((a) => a.medalId === "sharpshooter");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("gold");
  });

  it("does not earn at 79% accuracy", () => {
    const stats: GameStats = { gameId: "math-blitz", accuracy: 79 };
    const result = checkAchievements(stats, 1, { "math-blitz": 1 });
    const medal = result.find((a) => a.medalId === "sharpshooter");
    expect(medal).toBeUndefined();
  });
});

describe("checkAchievements — Speed Demon (Letter Rain specific)", () => {
  it("does not earn at 19 LPM in letter-rain", () => {
    const stats: GameStats = { gameId: "letter-rain", lpm: 19 };
    const result = checkAchievements(stats, 1, { "letter-rain": 1 });
    expect(result.find((a) => a.medalId === "speed-demon")).toBeUndefined();
  });

  it("earns bronze at 20 LPM in letter-rain", () => {
    const stats: GameStats = { gameId: "letter-rain", lpm: 20 };
    const result = checkAchievements(stats, 1, { "letter-rain": 1 });
    const medal = result.find((a) => a.medalId === "speed-demon");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("bronze");
  });

  it("does not earn for math-blitz even with high lpm", () => {
    const stats: GameStats = { gameId: "math-blitz", lpm: 50 };
    const result = checkAchievements(stats, 1, { "math-blitz": 1 });
    const medal = result.find((a) => a.medalId === "speed-demon");
    expect(medal).toBeUndefined();
  });
});

describe("checkAchievements — Polymath", () => {
  it("earns bronze when 5 different games played", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 5, {
      "math-blitz": 1,
      "letter-rain": 1,
      "word-builder": 1,
      "fraction-fighter": 1,
      "element-match": 1,
    });
    const medal = result.find((a) => a.medalId === "polymath");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("bronze");
  });

  it("ignores unknown game ids", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const result = checkAchievements(stats, 5, {
      "math-blitz": 1, "bogus-1": 1, "bogus-2": 1, "bogus-3": 1, "bogus-4": 1,
    });
    expect(result.find((a) => a.medalId === "polymath")).toBeUndefined();
  });

  it("earns silver with 15 games but not gold", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const played = Object.fromEntries(GAME_IDS.slice(0, 15).map((id) => [id, 1]));
    const medal = checkAchievements(stats, 15, played).find((a) => a.medalId === "polymath");
    expect(medal!.tier).toBe("silver");
  });

  it("earns gold when every game has been played (reachable)", () => {
    const stats: GameStats = { gameId: "math-blitz" };
    const played = Object.fromEntries(GAME_IDS.map((id) => [id, 1]));
    const result = checkAchievements(stats, GAME_IDS.length, played);
    const medal = result.find((a) => a.medalId === "polymath");
    expect(medal).toBeDefined();
    expect(medal!.tier).toBe("gold");
    expect(getMedalDef("polymath")!.gold.requirement).toBe(`Play all ${GAME_IDS.length} games`);
  });
});

describe("checkAchievements — does not re-earn", () => {
  it("does not return already-earned medals at same tier", () => {
    // First call earns bronze
    const stats: GameStats = { gameId: "math-blitz" };
    const first = checkAchievements(stats, 3, { "math-blitz": 3 });
    expect(first.find((a) => a.medalId === "first-steps")).toBeDefined();

    // Second call with same stats should not re-earn
    const second = checkAchievements(stats, 3, { "math-blitz": 3 });
    expect(second.find((a) => a.medalId === "first-steps")).toBeUndefined();
  });
});
