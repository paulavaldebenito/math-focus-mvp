// Avisos para la familia (specs/031 y 032): avance del día y recordatorio tras 5 días sin practicar,
// en el celular (Web Push), por correo o ambos. Empiezan apagados: la familia los activa aquí.
import { useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { NotificationPrefs } from "../api/endpoints.js";
import { apiHref } from "../api/client.js";
import { currentSubscription, iosNeedsInstall, pushSupported, subscribeThisDevice } from "../lib/push.js";
import { t, type Lang } from "../lib/i18n.js";

interface Props {
  childId: string;
  lang: Lang;
}

type Kind = "notifyDailyProgress" | "notifyInactivity" | "notifyReview";

export function FamilyEmailPanel({ childId, lang }: Props) {
  const [prefs, setPrefs] = useState<NotificationPrefs | null>(null);
  const [saving, setSaving] = useState(false);
  const [thisDevice, setThisDevice] = useState<string | null>(null);
  const [phoneMsg, setPhoneMsg] = useState<string | null>(null);

  useEffect(() => {
    endpoints
      .getNotificationPrefs()
      .then(setPrefs)
      .catch(() => setPrefs(null));
    void currentSubscription()
      .then((s) => setThisDevice(s?.endpoint ?? null))
      .catch(() => setThisDevice(null));
  }, []);

  if (!prefs) return null;

  async function save(change: Partial<Pick<NotificationPrefs, Kind | "notifyByEmail">>) {
    if (saving) return;
    setSaving(true);
    try {
      setPrefs({ ...prefs!, ...(await endpoints.updateNotificationPrefs(change)) });
    } catch {
      // Si falla, el interruptor queda como estaba.
    } finally {
      setSaving(false);
    }
  }

  async function turnOnPhone() {
    if (!prefs?.pushPublicKey || saving) return;
    setSaving(true);
    setPhoneMsg(null);
    try {
      const { result, subscription } = await subscribeThisDevice(prefs.pushPublicKey);
      if (result === "ok" && subscription) {
        setPrefs({ ...prefs, ...(await endpoints.subscribePush(subscription)) });
        setThisDevice(subscription.endpoint ?? null);
      } else setPhoneMsg(t(lang, result === "denied" ? "notifPhoneDenied" : "notifPhoneUnsupported"));
    } catch {
      setPhoneMsg(t(lang, "notifPhoneUnsupported"));
    } finally {
      setSaving(false);
    }
  }

  async function turnOffPhone() {
    if (!thisDevice || saving) return;
    setSaving(true);
    try {
      const sub = await currentSubscription();
      await sub?.unsubscribe();
      setPrefs({ ...prefs!, ...(await endpoints.unsubscribePush(thisDevice)) });
      setThisDevice(null);
    } finally {
      setSaving(false);
    }
  }

  async function sendTest() {
    const { delivered } = await endpoints.testPush().catch(() => ({ delivered: 0 }));
    setPhoneMsg(t(lang, delivered > 0 ? "notifPhoneTestSent" : "notifPhoneTestNone"));
  }

  const preview = (kind: string) => apiHref(`/api/family/notifications/preview?childId=${encodeURIComponent(childId)}&kind=${kind}`);
  const rows: Array<{ field: Kind; label: string; help: string; kind: string | null }> = [
    { field: "notifyDailyProgress", label: t(lang, "notifDaily"), help: t(lang, "notifDailyHelp"), kind: "progreso_diario" },
    { field: "notifyInactivity", label: t(lang, "notifInactivity"), help: t(lang, "notifInactivityHelp"), kind: "sin_practicar" },
    { field: "notifyReview", label: t(lang, "notifReview"), help: t(lang, "notifReviewHelp"), kind: null },
  ];

  return (
    <section className="dash-section family-email" aria-labelledby="family-email-title">
      <h2 id="family-email-title">{t(lang, "notifTitle")}</h2>
      <p className="hint-text">{t(lang, "notifIntro").replace("{email}", prefs.email)}</p>
      {rows.map((r) => (
        <div key={r.field} className="family-email-row">
          <label className="family-email-switch">
            <input type="checkbox" role="switch" checked={prefs[r.field] === true} disabled={saving} onChange={() => void save({ [r.field]: !prefs[r.field] })} />
            <span>
              <strong>{r.label}</strong>
              <span className="family-email-help">{r.help}</span>
            </span>
          </label>
          {r.kind && (
            <a className="family-email-preview" href={preview(r.kind)} target="_blank" rel="noreferrer">
              {t(lang, "notifPreview")}
            </a>
          )}
        </div>
      ))}

      <div className="family-email-channels">
        <p className="family-email-channel-title">{t(lang, "notifPhoneTitle")}</p>
        {!prefs.pushPublicKey ? (
          <p className="hint-text">{t(lang, "notifPhoneNotReady")}</p>
        ) : iosNeedsInstall() ? (
          <p className="hint-text">{t(lang, "notifPhoneIos")}</p>
        ) : !pushSupported() ? (
          <p className="hint-text">{t(lang, "notifPhoneUnsupported")}</p>
        ) : thisDevice ? (
          <div className="family-email-phone">
            <span>✅ {t(lang, "notifPhoneActive")}</span>
            <button type="button" className="btn-secondary" onClick={() => void sendTest()}>
              {t(lang, "notifPhoneTest")}
            </button>
            <button type="button" className="btn-link" disabled={saving} onClick={() => void turnOffPhone()}>
              {t(lang, "notifPhoneOff")}
            </button>
          </div>
        ) : (
          <button type="button" className="btn-primary" disabled={saving} onClick={() => void turnOnPhone()}>
            {t(lang, "notifPhoneOn")}
          </button>
        )}
        {(prefs.pushDevices ?? 0) > 0 && <p className="hint-text">{t(lang, "notifPhoneDevices").replace("{n}", String(prefs.pushDevices))}</p>}
        {phoneMsg && (
          <p className="hint-text" role="status">
            {phoneMsg}
          </p>
        )}

        <label className="family-email-switch">
          <input type="checkbox" role="switch" checked={prefs.notifyByEmail !== false} disabled={saving} onChange={() => void save({ notifyByEmail: prefs.notifyByEmail === false })} />
          <span>
            <strong>{t(lang, "notifEmailChannel")}</strong>
          </span>
        </label>
      </div>

      <p className="hint-text">{t(lang, "notifPrivacy")}</p>
      {prefs.notifyByEmail !== false && prefs.provider !== "resend" && <p className="hint-text family-email-test">{t(lang, "notifTestMode")}</p>}
    </section>
  );
}
