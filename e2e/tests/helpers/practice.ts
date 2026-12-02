import type { Page } from "@playwright/test";

function enabledOption(page: Page) {
  return page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
}

/** Pausa de movimiento (por 3 respuestas rápidas sin leer, o por el recreo): «Listo» siempre está disponible. */
const movementDone = (page: Page) => page.getByRole("button", { name: "Listo", exact: true });

/** Juego cortito a mitad de sesión: se sale con «Seguir practicando». */
const minigameBack = (page: Page) => page.getByRole("button", { name: "Seguir practicando" });

/** Respiración: no tiene botón de salto, termina sola cuando acaba el tiempo. */
const breathingFrame = (page: Page) => page.locator(".pause-frame-breathing");

/**
 * Responde una sesión de práctica ya empezada hasta «¡Práctica terminada!»: preguntas normales,
 * la pausa a mitad de sesión («Prefiero seguir»), la ronda «detecta el error» (cada 3
 * preguntas, si el banco tiene una alternativa clasificada — en una base local con muchos
 * intentos aparece casi siempre), la pausa de movimiento (3 respuestas rápidas sin leer), la
 * respiración (3 errores seguidos) y el juego cortito.
 *
 * Mismo patrón que spot-error.spec.ts: se actúa sobre el resultado YA RESUELTO de la carrera y,
 * antes de volver a mirar, se espera a que la pantalla anterior desaparezca. Un `isVisible()`
 * suelto después de la carrera, o tragarse errores con `.catch(() => {})`, hacía que el bucle
 * gastara sus vueltas mirando una pantalla a medio cambiar y nunca terminara la sesión.
 */
export type PracticeHooks = {
  /** Se llama justo antes de responder cada pregunta normal. */
  onQuestion?: (page: Page) => void | Promise<void>;
  /** Se llama justo antes de responder una ronda «detecta el error». */
  onSpotError?: (page: Page) => void | Promise<void>;
  /** Se llama después de elegir el diagnóstico y antes de continuar. */
  onSpotFeedback?: (page: Page) => void | Promise<void>;
};

export async function finishPracticeSession(
  page: Page,
  maxSteps = 30,
  hooks: PracticeHooks = {},
): Promise<void> {
  const sessionDone = page.getByRole("heading", { name: "¡Práctica terminada!" });
  const pauseDecline = page.getByRole("button", { name: "Prefiero seguir" });
  const spotErrorLead = page.getByText("Tu amigo resolvió este problema:");
  const continueBtn = page.getByRole("button", { name: "Continuar" });

  for (let i = 0; i < maxSteps; i++) {
    const option = enabledOption(page);
    const outcome = await Promise.race([
      sessionDone.waitFor({ state: "visible" }).then(() => "done" as const),
      pauseDecline.waitFor({ state: "visible" }).then(() => "pause" as const),
      spotErrorLead.waitFor({ state: "visible" }).then(() => "spot" as const),
      movementDone(page).waitFor({ state: "visible" }).then(() => "movement" as const),
      minigameBack(page).waitFor({ state: "visible" }).then(() => "minigame" as const),
      breathingFrame(page).waitFor({ state: "visible" }).then(() => "breathing" as const),
      option.waitFor({ state: "visible" }).then(() => "option" as const),
    ]);

    if (outcome === "done") return;

    if (outcome === "pause") {
      await pauseDecline.click();
      await pauseDecline.waitFor({ state: "hidden" });
      continue;
    }

    if (outcome === "movement") {
      await movementDone(page).click();
      await movementDone(page).waitFor({ state: "hidden" });
      continue;
    }

    if (outcome === "minigame") {
      await minigameBack(page).click();
      await minigameBack(page).waitFor({ state: "hidden" });
      continue;
    }

    if (outcome === "breathing") {
      // La respiración se completa sola: se espera a que la tarjeta se vaya.
      await breathingFrame(page).waitFor({ state: "hidden", timeout: 150_000 });
      continue;
    }

    if (outcome === "spot") {
      if (hooks.onSpotError) await hooks.onSpotError(page);
      // Cualquiera de los 3 diagnósticos sirve; el texto sigue visible durante el feedback.
      await page.locator(".form .option-btn").first().click();
      if (hooks.onSpotFeedback) await hooks.onSpotFeedback(page);
      await continueBtn.click();
      await spotErrorLead.waitFor({ state: "hidden" });
      continue;
    }

    if (hooks.onQuestion) await hooks.onQuestion(page);
    await option.click();
    await continueBtn.click();
  }
  // Si no terminó, que falle aquí con un mensaje claro y no 90 s después en otro paso.
  await sessionDone.waitFor({ timeout: 5000 });
}

/**
 * Responde la evaluación de ubicación hasta «¡Mapa descubierto!» (pasa el campamento de mitad de
 * camino, specs/029). Desde specs/020 puede tener hasta 15
 * preguntas (antes eran 3): un tope de 10 vueltas la dejaba a medias según lo que se respondiera.
 */
export async function finishPlacementAssessment(page: Page, maxSteps = 20): Promise<void> {
  const done = page.getByRole("heading", { name: "¡Mapa descubierto!" });
  for (let i = 0; i < maxSteps; i++) {
    const option = enabledOption(page);
    // Campamento de mitad de camino (specs/029): se sigue caminando.
    const camp = page.getByRole("button", { name: "Seguir caminando" });
    const outcome = await Promise.race([
      done.waitFor({ state: "visible" }).then(() => "done" as const),
      option.waitFor({ state: "visible" }).then(() => "option" as const),
      camp.waitFor({ state: "visible" }).then(() => "camp" as const),
    ]);
    if (outcome === "done") return;
    if (outcome === "camp") {
      await camp.click();
      continue;
    }
    await option.click();
  }
  await done.waitFor({ timeout: 5000 });
}
