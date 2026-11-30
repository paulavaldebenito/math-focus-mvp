import type { HomeSummary } from "../api/types.js";

/** Metas de interfaz: no otorgan estrellas ni cambian el motor de aprendizaje. */
export const DAILY_STAR_GOAL = 5;
export const GIFT_THRESHOLDS = [3, 6, 10, 15, 20] as const;
export const CONSISTENCY_BADGE_DAYS = 3;

function wholeStars(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}

export function dailyMission(starsToday: number) {
  const earned = wholeStars(starsToday);
  return {
    current: Math.min(earned, DAILY_STAR_GOAL),
    goal: DAILY_STAR_GOAL,
    complete: earned >= DAILY_STAR_GOAL,
    remaining: Math.max(0, DAILY_STAR_GOAL - earned),
  };
}

export function giftProgress(totalStars: number) {
  const stars = wholeStars(totalStars);
  const unlockedCount = GIFT_THRESHOLDS.filter((threshold) => stars >= threshold).length;
  const nextThreshold = GIFT_THRESHOLDS[unlockedCount] ?? null;
  return {
    unlockedCount,
    totalGifts: GIFT_THRESHOLDS.length,
    nextThreshold,
    starsToNextGift: nextThreshold === null ? 0 : Math.max(0, nextThreshold - stars),
    complete: nextThreshold === null,
  };
}

export type AchievementKey = "first-star" | "consistency" | "collector";

export function achievementStates(
  summary: Pick<HomeSummary, "totalStars" | "streak">,
): Array<{ key: AchievementKey; earned: boolean; current: number; goal: number }> {
  const gifts = giftProgress(summary.totalStars);
  const streak = wholeStars(summary.streak);
  return [
    {
      key: "first-star",
      earned: wholeStars(summary.totalStars) >= 1,
      current: Math.min(wholeStars(summary.totalStars), 1),
      goal: 1,
    },
    {
      key: "consistency",
      earned: streak >= CONSISTENCY_BADGE_DAYS,
      current: Math.min(streak, CONSISTENCY_BADGE_DAYS),
      goal: CONSISTENCY_BADGE_DAYS,
    },
    {
      key: "collector",
      earned: gifts.complete,
      current: gifts.unlockedCount,
      goal: gifts.totalGifts,
    },
  ];
}

/** Solo celebra hitos cruzados por esta práctica; si faltó el resumen inicial, no inventa desbloqueos. */
export function sessionAchievements(
  starting: Pick<HomeSummary, "totalStars" | "starsToday"> | null,
  current: Pick<HomeSummary, "totalStars" | "starsToday">,
) {
  const currentMission = dailyMission(current.starsToday);
  const startingMission = starting ? dailyMission(starting.starsToday) : null;
  const startingGifts = starting ? giftProgress(starting.totalStars).unlockedCount : null;
  const currentGifts = giftProgress(current.totalStars).unlockedCount;
  return {
    missionCompletedNow:
      currentMission.complete && (startingMission === null || !startingMission.complete),
    newGiftCount: startingGifts === null ? 0 : Math.max(0, currentGifts - startingGifts),
  };
}
