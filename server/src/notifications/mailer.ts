// Envío de correos (specs/031). El servicio se elige con MAIL_PROVIDER:
// - "archivo" (por defecto fuera de producción): guarda cada correo como .html en server/.correos/ para verlo.
// - "resend": API de Resend (RESEND_API_KEY y MAIL_FROM, p. ej. «Eureka <familias@eurekalatam.com>»).
// - "desactivado" (por defecto en producción mientras no se configure): no manda nada y lo deja registrado.
// Sin dependencias: Resend se llama con fetch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export interface Email {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export interface Mailer {
  provider: string;
  send(email: Email): Promise<void>;
}

export function fileMailer(dir = join(process.cwd(), ".correos")): Mailer {
  return {
    provider: "archivo",
    async send(email) {
      mkdirSync(dir, { recursive: true });
      const safe = email.subject.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 60);
      writeFileSync(join(dir, `${new Date().toISOString().replace(/[:.]/g, "-")}-${safe}.html`), email.html);
      console.log(`[avisos] correo guardado para ${email.to}: «${email.subject}»`);
    },
  };
}

export function resendMailer(apiKey: string, from: string): Mailer {
  return {
    provider: "resend",
    async send(email) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [email.to], subject: email.subject, html: email.html, text: email.text }),
      });
      if (!res.ok) throw new Error(`Resend respondió ${res.status}`);
    },
  };
}

export function disabledMailer(): Mailer {
  return {
    provider: "desactivado",
    async send(email) {
      console.log(`[avisos] envío desactivado (falta MAIL_PROVIDER); no se mandó «${email.subject}»`);
    },
  };
}

export function mailerFromEnv(env: NodeJS.ProcessEnv = process.env): Mailer {
  const provider = env.MAIL_PROVIDER ?? (env.NODE_ENV === "production" ? "desactivado" : "archivo");
  if (provider === "resend") {
    if (!env.RESEND_API_KEY || !env.MAIL_FROM) throw new Error("MAIL_PROVIDER=resend necesita RESEND_API_KEY y MAIL_FROM.");
    return resendMailer(env.RESEND_API_KEY, env.MAIL_FROM);
  }
  if (provider === "archivo") return fileMailer();
  return disabledMailer();
}
