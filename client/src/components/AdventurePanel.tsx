import type { HomeSummary } from "../api/types.js";
import type { Companion } from "../lib/companions.js";
import { t, useLang, type StringKey } from "../lib/i18n.js";
import { achievementStates, dailyMission, giftProgress } from "../lib/rewards.js";
import { CompanionGift } from "./CompanionGift.js";
import { IllustratedObject } from "./IllustratedObject.js";
import { Button } from "./ui/Button.js";

const BADGE_COPY: Record<
  "first-star" | "consistency" | "collector",
  { icon: string; name: StringKey; hint: StringKey }
> = {
  "first-star": { icon: "⭐", name: "badgeFirstStar", hint: "badgeFirstStarHint" },
  consistency: { icon: "🌱", name: "badgeConsistency", hint: "badgeConsistencyHint" },
  collector: { icon: "🎁", name: "badgeCollector", hint: "badgeCollectorHint" },
};

function fill(key: StringKey, values: Record<string, string | number>, lang: "es" | "en") {
  let text: string = t(lang, key);
  for (const [name, value] of Object.entries(values)) {
    text = text.replace(`{${name}}`, String(value));
  }
  return text;
}

interface Props {
  summary: HomeSummary;
  companion: Companion;
  onPractice: () => void;
}

/** Misión, rango, regalos e insignias: una sola lectura de la aventura personal. */
export function AdventurePanel({ summary, companion, onPractice }: Props) {
  const { lang } = useLang();
  const mission = dailyMission(summary.starsToday);
  const gifts = giftProgress(summary.totalStars);
  const badges = achievementStates(summary);
  const rankTotal = summary.starsIntoRank + summary.starsToNextRank;
  const rankPercent = rankTotal > 0 ? Math.min(100, Math.max(0, (summary.starsIntoRank / rankTotal) * 100)) : 100;

  return (
    <section className="adventure-panel" aria-labelledby="adventure-title">
      <div className="adventure-heading">
        <div className="adventure-title-group">
          <h2 id="adventure-title"><IllustratedObject emoji="⭐" /> {t(lang, "adventureTitle")}</h2>
          <span className="total-stars"><IllustratedObject emoji="⭐" /> {summary.totalStars} {t(lang, "starsTotal")}</span>
        </div>
        {summary.streak > 0 && (
          <span className="streak-pill">
            <IllustratedObject emoji="🌱" /> {summary.streak} {t(lang, summary.streak === 1 ? "streakDay" : "streakDays")}
          </span>
        )}
      </div>

      <div className={`daily-mission${mission.complete ? " complete" : ""}`}>
        <span className="daily-mission-icon" aria-hidden="true"><IllustratedObject emoji={mission.complete ? "🏆" : "⭐"} /></span>
        <div className="daily-mission-copy">
          <h3>{t(lang, mission.complete ? "dailyMissionComplete" : "dailyMissionTitle")}</h3>
          <p>
            {mission.complete
              ? fill("dailyMissionCompleteBody", { n: summary.starsToday }, lang)
              : fill("dailyMissionProgress", { current: mission.current, goal: mission.goal }, lang)}
          </p>
          <div
            className="adventure-progress"
            role="progressbar"
            aria-label={t(lang, "dailyMissionAria")}
            aria-valuemin={0}
            aria-valuemax={mission.goal}
            aria-valuenow={mission.current}
          >
            <span style={{ width: `${(mission.current / mission.goal) * 100}%` }} />
          </div>
          {!mission.complete && (
            <small>
              {mission.remaining === 1
                ? t(lang, "dailyMissionRemainingOne")
                : fill("dailyMissionRemaining", { n: mission.remaining }, lang)}
            </small>
          )}
        </div>
      </div>

      <Button className="btn-primary adventure-play" type="button" onClick={onPractice}>
        {t(lang, "practiceAgain")}
      </Button>

      <div className="adventure-grid">
        <section className="adventure-subcard" aria-labelledby="rank-card-title">
          <h3 id="rank-card-title"><IllustratedObject emoji="🏅" /> {t(lang, "rankLabel")} {summary.rank}</h3>
          <div
            className="adventure-progress rank-progress"
            role="progressbar"
            aria-label={t(lang, "rankLabel")}
            aria-valuemin={0}
            aria-valuemax={Math.max(1, rankTotal)}
            aria-valuenow={Math.min(Math.max(0, summary.starsIntoRank), Math.max(1, rankTotal))}
          >
            <span style={{ width: `${rankPercent}%` }} />
          </div>
          <p>
            {summary.starsToNextRank === 1
              ? t(lang, "starsToNextRankOne")
              : `${t(lang, "starsToNextRankPrefix")}${lang === "es" ? " " : ""}${summary.starsToNextRank} ${t(lang, "starsToNextRankSuffix")}`}
          </p>
        </section>

        <section className="adventure-subcard gift-goal" aria-labelledby="gift-card-title">
          <div className="gift-goal-icon" aria-hidden="true">
            <CompanionGift speciesKey={companion.key} />
          </div>
          <div>
            <h3 id="gift-card-title">{t(lang, gifts.complete ? "giftCollectionComplete" : "nextGiftTitle")}</h3>
            <p>{fill("giftUnlockedCount", { current: gifts.unlockedCount, goal: gifts.totalGifts }, lang)}</p>
            <small>
              {gifts.complete
                ? t(lang, "giftAllUnlocked")
                : gifts.starsToNextGift === 1
                  ? t(lang, "giftNextOne")
                  : fill("giftNextMany", { n: gifts.starsToNextGift }, lang)}
            </small>
          </div>
        </section>
      </div>

      <section className="badge-case" aria-labelledby="badges-title">
        <h3 id="badges-title">{t(lang, "badgesTitle")}</h3>
        <ul>
          {badges.map((badge) => {
            const copy = BADGE_COPY[badge.key];
            return (
              <li key={badge.key} className={badge.earned ? "earned" : "pending"}>
                <span className="badge-icon" aria-hidden="true"><IllustratedObject emoji={copy.icon} /></span>
                <strong>{t(lang, copy.name)}</strong>
                <small>
                  {badge.earned
                    ? t(lang, "badgeEarned")
                    : fill("badgeProgress", { current: badge.current, goal: badge.goal }, lang)}
                </small>
                <span className="badge-hint">{t(lang, copy.hint)}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </section>
  );
}
