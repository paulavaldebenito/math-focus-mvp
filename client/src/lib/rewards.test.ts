import { describe, expect, it } from "vitest";
import {
  achievementStates,
  dailyMission,
  giftProgress,
  sessionAchievements,
} from "./rewards.js";

describe("dailyMission", () => {
  it("usa una meta de exactamente 5 estrellas y conserva el avance real", () => {
    expect(dailyMission(3)).toEqual({ current: 3, goal: 5, complete: false, remaining: 2 });
  });

  it("se completa al llegar a 5 y no reduce el avance si hay más estrellas", () => {
    expect(dailyMission(5)).toEqual({ current: 5, goal: 5, complete: true, remaining: 0 });
    expect(dailyMission(9)).toEqual({ current: 5, goal: 5, complete: true, remaining: 0 });
  });
});

describe("giftProgress", () => {
  it.each([
    [2, 0, 3, 1],
    [3, 1, 6, 3],
    [6, 2, 10, 4],
    [10, 3, 15, 5],
    [15, 4, 20, 5],
    [20, 5, null, 0],
    [25, 5, null, 0],
  ] as const)("con %i estrellas desbloquea %i regalos", (stars, count, next, remaining) => {
    const progress = giftProgress(stars);
    expect(progress.unlockedCount).toBe(count);
    expect(progress.nextThreshold).toBe(next);
    expect(progress.starsToNextGift).toBe(remaining);
    expect(progress.complete).toBe(next === null);
  });
});

describe("achievementStates", () => {
  it("requiere 1 estrella, 3 días y los 5 regalos para las tres insignias", () => {
    expect(achievementStates({ totalStars: 0, streak: 0 })).toEqual([
      { key: "first-star", earned: false, current: 0, goal: 1 },
      { key: "consistency", earned: false, current: 0, goal: 3 },
      { key: "collector", earned: false, current: 0, goal: 5 },
    ]);
    expect(achievementStates({ totalStars: 20, streak: 3 }).every((badge) => badge.earned)).toBe(true);
  });
});

describe("sessionAchievements", () => {
  it("celebra la misión solo cuando esta práctica cruza la meta de 5", () => {
    expect(sessionAchievements({ totalStars: 2, starsToday: 4 }, { totalStars: 3, starsToday: 5 })).toEqual({
      missionCompletedNow: true,
      newGiftCount: 1,
    });
    expect(sessionAchievements({ totalStars: 8, starsToday: 6 }, { totalStars: 9, starsToday: 8 }).missionCompletedNow).toBe(false);
  });

  it("cuenta todos los regalos cruzados y no inventa logros sin resumen inicial", () => {
    expect(sessionAchievements({ totalStars: 2, starsToday: 0 }, { totalStars: 10, starsToday: 8 }).newGiftCount).toBe(3);
    expect(sessionAchievements(null, { totalStars: 10, starsToday: 8 }).newGiftCount).toBe(0);
  });
});
