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
export function ConsentLock({ unlocked, onRequestUnlock, lang, children }: {
  unlocked: boolean;
  onRequestUnlock?: () => void;
  lang: Lang;
  children: ReactNode;
}) {
  if (unlocked || !onRequestUnlock) return <>{children}</>;
  const c = COPY[lang];
  return (
    <div className="consent-lock">
      <p className="hint-text">{c.note}</p>
      <button className="btn-secondary" type="button" onClick={onRequestUnlock}>
        {c.button}
      </button>
    </div>
  );
}
