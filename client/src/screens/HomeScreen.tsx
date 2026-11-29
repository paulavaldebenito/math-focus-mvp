import { Button } from "../components/ui/Button.js";
import { useEffect, useRef, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { HomeSummary } from "../api/types.js";
import { companionByKey, companionName } from "../lib/companions.js";
import { t, useLang } from "../lib/i18n.js";
import { useAuth } from "../context/useAuth.js";
import { SceneHabitat } from "../components/SceneHabitat.js";
import { StoryWheel } from "../components/games/StoryWheel.js";
import { playBack, playClick, playConfirm } from "../lib/sound.js";
import { shouldOfferStoryWheel } from "../lib/storyWheelOffer.js";

interface Props {
  childId: string;
  displayName: string;
  onOpenMap: () => void;
  /** La ruleta eligió una historia y comienza una práctica con ella. */
  onStartStory?: (theme: string | null) => void;
  onViewProgress: () => void;
  onChangeInterests: () => void;
  onChangeMascotName: (
    companion: string | null,
    mascotName: string | null,
    mascotNames: Record<string, string>,
  ) => void;
}

export function HomeScreen({
  childId,
  displayName,
  onOpenMap,
  onStartStory,
  onViewProgress,
  onChangeInterests,
  onChangeMascotName,
}: Props) {
  const { lang } = useLang();
  const { logout } = useAuth();
  const [summary, setSummary] = useState<HomeSummary | null>(null);
  const [offerStoryWheel] = useState(() => shouldOfferStoryWheel());
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    endpoints
      .getHomeSummary(childId)
      .then(setSummary)
      .catch(() => {
        // El resumen es informativo — si falla, igual se puede practicar.
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childId]);

  const companion = companionByKey(summary?.companion);

  return (
    <main className="screen screen-wide home-screen">
      <SceneHabitat
        companion={companion}
        totalStars={summary?.totalStars ?? 0}
      />
      <h1>{companionName(companion, lang, summary?.mascotName)}</h1>
      <p className="hint-text">
        {t(lang, "profileGreetingPrefix")} {displayName}
      </p>

      <Button
        className="btn-primary"
        type="button"
        onClick={() => {
          playConfirm();
          onOpenMap();
        }}
      >
        {t(lang, "practiceAgain")}
      </Button>

      {summary && summary.streak > 0 && (
        <span className="streak-pill">
          🔥 {summary.streak}{" "}
          {t(lang, summary.streak === 1 ? "streakDay" : "streakDays")}
        </span>
      )}

      {summary && (
        <div className="rank-bar">
          <span className="rank-bar-label">
            🏅 {t(lang, "rankLabel")} {summary.rank}
          </span>
          <div className="rank-bar-track">
            <div
              className="rank-bar-fill"
              style={{
                width: `${(summary.starsIntoRank / (summary.starsIntoRank + summary.starsToNextRank)) * 100}%`,
              }}
            />
          </div>
          <span className="rank-bar-hint">
            {summary.starsToNextRank === 1 ? (
              t(lang, "starsToNextRankOne")
            ) : (
              <>
                {t(lang, "starsToNextRankPrefix") &&
                  `${t(lang, "starsToNextRankPrefix")} `}
                {summary.starsToNextRank} {t(lang, "starsToNextRankSuffix")}
              </>
            )}
          </span>
        </div>
      )}

      {summary && (
        <div className="stat-row">
          <div className="stat">
            <span className="value">{summary.starsToday}</span>
            <span className="label">{t(lang, "starsToday")}</span>
          </div>
          <div className="stat">
            <span className="value">{summary.totalStars}</span>
            <span className="label">{t(lang, "starsTotal")}</span>
          </div>
        </div>
      )}

      {offerStoryWheel && onStartStory && (summary?.interests?.length ?? 0) > 0 && summary && (
        <div className="home-story-wheel">
          <StoryWheel
            interests={summary.interests}
            lang={lang}
            onSpin={async (requestedTheme) => requestedTheme}
            onLanded={onStartStory}
          />
        </div>
      )}

      <div className="home-customise">
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            onChangeInterests();
          }}
        >
          {t(lang, "changeInterests")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            onChangeMascotName(
              summary?.companion ?? null,
              summary?.mascotName ?? null,
              summary?.mascotNames ?? {},
            );
          }}
        >
          {t(lang, "changeMascotName")}
        </Button>
      </div>
      <div className="home-adult-actions">
        <Button
          className="btn-link"
          type="button"
          onClick={() => {
            playBack();
            void logout();
          }}
        >
          {t(lang, "logout")}
        </Button>
        {/* Espacio familia (specs/018): discreto y con PIN. El punto avisa que hay una señal nueva;
          qué es, lo ve solo el adulto. */}
        <Button
          className="btn-family"
          type="button"
          onClick={() => {
            playClick();
            onViewProgress();
          }}
        >
          {t(lang, "viewProgress")}
          {summary?.familyAlert && (
            <span
              className="family-alert-dot"
              aria-label={t(lang, "familyAlertLabel")}
            />
          )}
        </Button>
      </div>
    </main>
  );
}
