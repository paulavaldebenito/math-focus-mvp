// Plan Familia (specs/033): estado del plan, pago con Mercado Pago (mensual $10.000 o anual $96.000) y
// códigos. Pagar, canjear y cancelar exigen el PIN de la familia: un niño nunca paga. Lo pedagógico
// (práctica, juegos, pausas, aviso social) es gratis para todos: el plan suma los extras del panel.
import { useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { BillingStatus } from "../api/endpoints.js";
import { ApiError } from "../api/client.js";
import { ConsentLock } from "./ConsentLock.js";
import { PlanTeaser } from "./FamilyWeek.js";
import { t, type Lang } from "../lib/i18n.js";

interface Props {
  lang: Lang;
  unlocked: boolean;
  onRequestUnlock?: () => void;
  /** Avisa al panel que el plan cambió (para mostrar u ocultar los extras). */
  onChanged?: () => void;
}

const clp = (n: number) => `$${n.toLocaleString("es-CL")}`;
const fmtDate = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === "en" ? "en-US" : "es-CL", { day: "numeric", month: "long", year: "numeric" });

export function PlanPanel({ lang, unlocked, onRequestUnlock, onChanged }: Props) {
  const [st, setSt] = useState<BillingStatus | null>(null);
  const [cycle, setCycle] = useState<"mensual" | "anual">("anual");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    endpoints
      .getBilling()
      .then(setSt)
      .catch(() => setSt(null));
  }, []);

  if (!st) return null;

  const update = (next: BillingStatus) => {
    const changed = next.plan !== st.plan;
    setSt(next);
    if (changed) onChanged?.();
  };

  async function pay() {
    setBusy(true);
    setMsg(null);
    try {
      const { url } = await endpoints.startCheckout(cycle);
      window.location.assign(url);
    } catch (err) {
      setMsg(t(lang, err instanceof ApiError && err.status === 409 ? "billAlreadyActive" : "billError"));
      setBusy(false);
    }
  }

  async function applyCode() {
    if (!code.trim()) return;
    setBusy(true);
    setMsg(null);
    try {
      update(await endpoints.redeemCode(code));
      setMsg(t(lang, "billCodeOk"));
      setCode("");
    } catch (err) {
      const s = err instanceof ApiError ? err.status : 0;
      setMsg(t(lang, s === 409 ? ((err as ApiError).body as { error?: string })?.error === "already_active" ? "billAlreadyActive" : "billCodeUsed" : "billCodeInvalid"));
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    try {
      update(await endpoints.cancelSubscription());
    } finally {
      setBusy(false);
    }
  }

  const sub = st.subscription;
  const lock = (children: React.ReactNode) => (
    <ConsentLock unlocked={unlocked} onRequestUnlock={onRequestUnlock} lang={lang} note={t(lang, "billLockNote")} button={t(lang, "billLockButton")}>
      {children}
    </ConsentLock>
  );

  if (st.plan === "familia") {
    return (
      <section className="dash-section plan-panel" aria-labelledby="plan-panel-title">
        <h2 id="plan-panel-title" className="dash-section-title">
          {t(lang, "billTitle")} ✅
        </h2>
        {!sub && <p>{t(lang, "billGranted")}</p>}
        {sub?.status === "activa" && sub.cycle === "codigo" && <p>{t(lang, "billActiveCode").replace("{date}", fmtDate(sub.currentPeriodEnd, lang))}</p>}
        {sub?.status === "activa" && sub.cycle !== "codigo" && (
          <>
            <p>
              <strong>{t(lang, sub.cycle === "anual" ? "billCycleAnual" : "billCycleMensual")}</strong> · {t(lang, "billActiveUntil").replace("{date}", fmtDate(sub.currentPeriodEnd, lang))}
            </p>
            {lock(
              <button type="button" className="btn-link" disabled={busy} onClick={() => void cancel()}>
                {t(lang, "billCancel")}
              </button>,
            )}
          </>
        )}
        {sub?.status === "cancelada" && <p>{t(lang, "billCancelled").replace("{date}", fmtDate(sub.currentPeriodEnd, lang))}</p>}
      </section>
    );
  }

  return (
    <div className="plan-panel-wrap">
      <PlanTeaser lang={lang} />
      <section className="dash-section plan-panel" aria-label={t(lang, "billTitle")}>
        <div className="plan-options" role="radiogroup" aria-label={t(lang, "billTitle")}>
          {(["mensual", "anual"] as const).map((c) => (
            <label key={c} className={`plan-option${cycle === c ? " selected" : ""}`}>
              <input type="radio" name="plan-cycle" value={c} checked={cycle === c} onChange={() => setCycle(c)} />
              <span className="plan-option-name">{t(lang, c === "anual" ? "billAnnual" : "billMonthly")}</span>
              <span className="plan-option-price">
                {clp(st.prices[c])} <small>{t(lang, c === "anual" ? "billPerYear" : "billPerMonth")}</small>
              </span>
              {c === "anual" && <span className="plan-option-save">{t(lang, "billAnnualSaving").replace("{monthly}", clp(Math.round(st.prices.anual / 12)))}</span>}
            </label>
          ))}
        </div>
        {st.provider === "desactivado" ? (
          <p className="hint-text">{t(lang, "billDisabled")}</p>
        ) : (
          lock(
            <button type="button" className="btn-primary" disabled={busy} onClick={() => void pay()}>
              {t(lang, "billPay")}
            </button>,
          )
        )}
        <p className="hint-text">{t(lang, "billSafe")}</p>
        {st.provider === "simulado" && <p className="hint-text family-email-test">{t(lang, "billTestMode")}</p>}

        <div className="plan-code">
          <label htmlFor="plan-code-input">{t(lang, "billCodeLabel")}</label>
          {lock(
            <div className="plan-code-row">
              <input id="plan-code-input" type="text" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} />
              <button type="button" className="btn-secondary" disabled={busy || !code.trim()} onClick={() => void applyCode()}>
                {t(lang, "billCodeApply")}
              </button>
            </div>,
          )}
        </div>
        {msg && (
          <p className="hint-text" role="status">
            {msg}
          </p>
        )}
      </section>
    </div>
  );
}
