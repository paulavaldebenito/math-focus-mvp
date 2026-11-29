import { Button } from "../components/ui/Button.js";
import { useState, type FormEvent } from "react";
import { useAuth } from "../context/useAuth.js";
import { ApiError } from "../api/client.js";
import { t, useLang } from "../lib/i18n.js";
import type { Lang } from "../lib/i18n.js";
import {
  playClick,
  playSelect,
  playWelcome,
  primeAudio,
} from "../lib/sound.js";

function errorMessage(
  err: unknown,
  mode: "login" | "register",
  lang: Lang,
): string {
  if (err instanceof ApiError) {
    const code = (err.body as { error?: string } | null)?.error;
    if (code === "email_already_registered")
      return t(lang, "authErrEmailTaken");
    if (code === "invalid_credentials")
      return t(lang, "authErrInvalidCredentials");
    if (code === "too_many_attempts")
      return t(lang, "authErrTooManyAttempts");
    if (code === "invalid_payload") {
      return mode === "register"
        ? t(lang, "authErrInvalidPayloadRegister")
        : t(lang, "authErrInvalidPayloadLogin");
    }
  }
  return t(lang, "authErrGeneric");
}

export function AuthScreen() {
  const { login, register } = useAuth();
  const { lang, setLang } = useLang();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // El contexto de audio se "despierta" dentro del gesto; la bienvenida
    // suena recién cuando el login/registro responde bien (sin doble sonido).
    primeAudio();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password);
      }
      playWelcome();
    } catch (err) {
      setError(errorMessage(err, mode, lang));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="screen auth-screen">
      {/* Marca Eureka: la ilustración ya trae el nombre; el <h1> queda para lectores de pantalla. */}
      <div className="auth-brand">
        <span className="auth-eyebrow">Eureka Latam</span>
        <p className="auth-motto">
          {lang === "es"
            ? "Aprender sin miedo, descubrir con alegría."
            : "Learn without fear, discover with joy."}
        </p>
      </div>
      <div
        className="choice-grid language-segment"
        role="group"
        aria-label={t(lang, "chooseLanguageLabel")}
      >
        <Button
          type="button"
          className={`choice-card ${lang === "es" ? "selected" : ""}`}
          aria-pressed={lang === "es"}
          onClick={() => {
            playSelect();
            setLang("es");
          }}
        >
          Español
        </Button>
        <Button
          type="button"
          className={`choice-card ${lang === "en" ? "selected" : ""}`}
          aria-pressed={lang === "en"}
          onClick={() => {
            playSelect();
            setLang("en");
          }}
        >
          English
        </Button>
      </div>

      <h1 className="visually-hidden">{t(lang, "authTitle")}</h1>
      <h2>
        {mode === "login"
          ? t(lang, "authLoginTitle")
          : t(lang, "authRegisterTitle")}
      </h2>
      <p className="hint-text">{t(lang, "authSubtitle")}</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">{t(lang, "authEmail")}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">{t(lang, "authPassword")}</label>
          <input
            id="password"
            type="password"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            required
            minLength={mode === "register" ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {mode === "register" && (
            <span className="hint-text">{t(lang, "authPasswordHint")}</span>
          )}
        </div>

        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}

        <Button className="btn-primary" type="submit" disabled={submitting}>
          {submitting
            ? t(lang, "authSubmitting")
            : mode === "login"
              ? t(lang, "authLogin")
              : t(lang, "authRegister")}
        </Button>
      </form>

      <Button
        className="btn-secondary"
        type="button"
        onClick={() => {
          playClick();
          setMode(mode === "login" ? "register" : "login");
          setError(null);
        }}
      >
        {mode === "login"
          ? t(lang, "authSwitchToRegister")
          : t(lang, "authSwitchToLogin")}
      </Button>
    </main>
  );
}
