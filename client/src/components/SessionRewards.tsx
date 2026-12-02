import type { HomeSummary } from "../api/types.js";
import type { Companion } from "../lib/companions.js";
import { companionName } from "../lib/companions.js";
import { t, type Lang } from "../lib/i18n.js";
import { giftProgress, sessionAchievements } from "../lib/rewards.js";
import { CompanionGift } from "./CompanionGift.js";
import { IllustratedObject } from "./IllustratedObject.js";

interface Props {
  lang: Lang;
  summary: HomeSummary;
  startingSummary: HomeSummary | null;
  companion: Companion;
  mascotName: string | null;
}

/** Celebra únicamente hitos nuevos confirmados por el resumen posterior a la práctica. */
export function SessionRewards({ lang, summary, startingSummary, companion, mascotName }: Props) {
  const achieved = sessionAchievements(startingSummary, summary);
  if (!achieved.missionCompletedNow && achieved.newGiftCount === 0) return null;

  const gifts = giftProgress(summary.totalStars);
  const name = companionName(companion, lang, mascotName);
  const giftHeadline = achieved.newGiftCount === 1
    ? t(lang, "sessionNewGift").replace("{name}", name)
    : t(lang, "sessionNewGifts").replace("{n}", String(achieved.newGiftCount)).replace("{name}", name);

  return (
    <section className="session-rewards" aria-label={t(lang, "adventureTitle")} role="status">
      {achieved.missionCompletedNow && (
        <div className="session-reward mission-reward">
          <span aria-hidden="true"><IllustratedObject emoji="🏆" /></span>
          <div>
            <h2>{t(lang, "sessionMissionComplete")}</h2>
            <p>{t(lang, "sessionMissionCompleteBody").replace("{n}", String(summary.starsToday))}</p>
          </div>
        </div>
      )}
      {achieved.newGiftCount > 0 && (
        <div className="session-reward gift-reward">
          <div className="session-reward-gift" aria-hidden="true">
            <CompanionGift speciesKey={companion.key} />
          </div>
          <div>
            <h2>{giftHeadline}</h2>
            <p>
              {t(lang, "sessionGiftProgress")
                .replace("{current}", String(gifts.unlockedCount))
                .replace("{goal}", String(gifts.totalGifts))}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
