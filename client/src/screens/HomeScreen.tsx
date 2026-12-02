import { Button } from "../components/ui/Button.js";
import { useEffect, useRef, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { HomeSummary } from "../api/types.js";
import { companionByKey, companionName } from "../lib/companions.js";
import { t, useLang } from "../lib/i18n.js";
import { useAuth } from "../context/useAuth.js";
import { SceneHabitat } from "../components/SceneHabitat.js";
import { StoryWheel } from "../components/games/StoryWheel.js";
import { MatchArrows } from "../components/games/MatchArrows.js";
import { TablesArcade } from "../components/games/TablesArcade.js";
import { MiniGames } from "../components/games/MiniGames.js";
import { AdventurePanel } from "../components/AdventurePanel.js";
import { PlayWithPicker } from "../components/PlayWithPicker.js";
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
  const [matchOpen, setMatchOpen] = useState(false);
  const [tablesOpen, setTablesOpen] = useState(false);
  const [miniOpen, setMiniOpen] = useState(false);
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

  function practice() {
    playConfirm();
    onOpenMap();
  }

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

      {summary ? (
        <AdventurePanel summary={summary} companion={companion} onPractice={practice} />
      ) : (
        <Button className="btn-primary" type="button" onClick={practice}>
          {t(lang, "practiceAgain")}
        </Button>
      )}

      <PlayWithPicker
        childId={childId}
        lang={lang}
        onOpenMatch={() => setMatchOpen(true)}
        onOpenTables={() => setTablesOpen(true)}
        onOpenMini={() => setMiniOpen(true)}
      />

      {tablesOpen && <TablesArcade lang={lang} onClose={() => setTablesOpen(false)} />}
      {miniOpen && <MiniGames lang={lang} onClose={() => setMiniOpen(false)} />}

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

      {matchOpen ? (
        <MatchArrows lang={lang} onClose={() => setMatchOpen(false)} />
      ) : null}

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
