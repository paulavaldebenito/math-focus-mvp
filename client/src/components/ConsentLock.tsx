import type { ReactNode } from "react";
import type { Lang } from "../lib/i18n.js";

const COPY = {
  es: { note: "Cambiar esta autorización es solo para adultos.", button: "🔒 Ingresar PIN para cambiarla" },
  en: { note: "Changing this permission is for adults only.", button: "🔒 Enter PIN to change it" },
};

/**
 * El panel familiar se ve sin PIN, pero los consentimientos (vincular el curso, compartir emociones,
 * preguntas sociales) los da un adulto: sin el espacio familia desbloqueado, en lugar de los
 * controles se muestra un botón que pide el PIN.
 */
export function ConsentLock({ unlocked, onRequestUnlock, lang, children, note, button }: {
  unlocked: boolean;
  onRequestUnlock?: () => void;
  lang: Lang;
  children: ReactNode;
  /** Textos propios (p. ej. pagos, specs/033); por defecto, los de las autorizaciones. */
  note?: string;
  button?: string;
}) {
  if (unlocked || !onRequestUnlock) return <>{children}</>;
  const c = { note: note ?? COPY[lang].note, button: button ?? COPY[lang].button };
  return (
    <div className="consent-lock">
      <p className="hint-text">{c.note}</p>
      <button className="btn-secondary" type="button" onClick={onRequestUnlock}>
        {c.button}
      </button>
    </div>
  );
}
