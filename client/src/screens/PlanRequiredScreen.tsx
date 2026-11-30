import { useCallback, useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import { PlanPanel } from "../components/PlanPanel.js";
import { Button } from "../components/ui/Button.js";
import { useLang } from "../lib/i18n.js";
import { FamilyGateScreen } from "./FamilyGateScreen.js";

/**
 * Acceso obligatorio: antes de que el niño empiece, un adulto (con su PIN) activa el plan Familia
 * pagando o canjeando un código de acceso gratuito. Si no se puede confirmar el plan, no deja pasar.
 */
const COPY = {
  es: {
    title: "👪 Activa Eureka para tu familia",
    intro: "Para que tu hijo o hija empiece, activa el plan Familia. Si tienes un código de acceso gratuito, escríbelo abajo.",
    checking: "Revisando tu plan…",
    error: "No pudimos revisar tu plan.",
    retry: "Volver a intentar",
  },
  en: {
    title: "👪 Activate Eureka for your family",
    intro: "To let your child start, activate the Family plan. If you have a free access code, enter it below.",
    checking: "Checking your plan…",
    error: "We could not check your plan.",
    retry: "Try again",
  },
};

export function PlanRequiredScreen({ onReady }: { onReady: () => void }) {
  const { lang } = useLang();
  const c = COPY[lang];
  const [state, setState] = useState<"loading" | "error" | "gate" | "plan">("loading");
  const [retry, setRetry] = useState(0);

  const finish = useCallback(() => {
    // Se cierra el espacio familia antes de pasarle el dispositivo al niño.
    void endpoints.lockFamily().catch(() => {});
    onReady();
  }, [onReady]);

  useEffect(() => {
    let active = true;
    setState("loading");
    endpoints
      .getFamilyStatus()
      .then((s) => {
        if (!active) return;
        if (s.plan === "familia") finish();
        else setState(s.unlocked ? "plan" : "gate");
      })
      .catch(() => active && setState("error"));
    return () => {
      active = false;
    };
  }, [retry, finish]);

  if (state === "gate") return <FamilyGateScreen onUnlocked={() => setState("plan")} />;
  if (state === "loading")
    return (
      <main className="screen" aria-busy="true">
        <p>{c.checking}</p>
      </main>
    );
  if (state === "error")
    return (
      <main className="screen">
        <p className="error-text" role="alert">{c.error}</p>
        <Button className="btn-primary" onClick={() => setRetry((n) => n + 1)}>{c.retry}</Button>
      </main>
    );
  return (
    <main className="screen plan-required">
      <h1>{c.title}</h1>
      <p className="hint-text">{c.intro}</p>
      <PlanPanel lang={lang} unlocked onRequestUnlock={() => setState("gate")} onChanged={() => setRetry((n) => n + 1)} />
    </main>
  );
}
