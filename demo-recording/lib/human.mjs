// Ritmo humano para la grabación: 1,2 s de mirada antes de cada toque, un círculo semitransparente
// donde cae el dedo (también sigue el arrastre) y scrolls suaves con aceleración. Todo se inyecta en
// la página desde aquí: el código de la app no se toca.

export const LOOK_MS = 1200;

/** Se inyecta con addInitScript: dibuja el toque a partir de los eventos reales del puntero. */
export function touchOverlayScript() {
  const css = `
    .rec-touch{position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;
      background:rgba(255,255,255,.45);border:2px solid rgba(29,104,196,.55);box-shadow:0 0 0 6px rgba(29,104,196,.12);
      pointer-events:none;z-index:2147483647;transition:transform .18s ease,opacity .35s ease;transform:scale(.6);opacity:0}
    .rec-touch.on{transform:scale(1);opacity:1}
    .rec-touch.up{transform:scale(1.5);opacity:0}`;
  const install = () => {
    if (document.getElementById("rec-touch-style")) return;
    const style = document.createElement("style");
    style.id = "rec-touch-style";
    style.textContent = css;
    document.head.appendChild(style);
    const dot = document.createElement("div");
    dot.className = "rec-touch";
    document.documentElement.appendChild(dot);
    const place = (e) => (dot.style.translate = `${e.clientX}px ${e.clientY}px`);
    window.addEventListener("pointerdown", (e) => { place(e); dot.className = "rec-touch on"; }, true);
    window.addEventListener("pointermove", (e) => { if (e.buttons) place(e); }, true);
    window.addEventListener("pointerup", () => { dot.className = "rec-touch on up"; setTimeout(() => (dot.className = "rec-touch"), 380); }, true);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
}

export const wait = (page, ms) => page.waitForTimeout(ms);

/** Scroll suave de la ventana hasta `y`, con ease-in-out, en `ms`. */
export async function scrollTo(page, y, ms = 900) {
  await page.evaluate(
    ([target, dur]) =>
      new Promise((done) => {
        const el = document.scrollingElement;
        const from = el.scrollTop;
        const to = Math.max(0, Math.min(target, el.scrollHeight - innerHeight));
        if (Math.abs(to - from) < 2) return done();
        const t0 = performance.now();
        const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
        const step = (now) => {
          const k = Math.min(1, (now - t0) / dur);
          el.scrollTop = from + (to - from) * ease(k);
          k < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      }),
    [y, ms],
  );
}

/** Lleva un elemento a la vista con scroll suave (`block`: start | center | end). */
export async function scrollToEl(page, locator, block = "center", ms = 900) {
  const box = await locator.boundingBox();
  if (!box) return;
  const { sy, vh } = await page.evaluate(() => ({ sy: scrollY, vh: innerHeight }));
  const top = box.y + sy;
  const y = block === "start" ? top - 16 : block === "end" ? top + box.height - vh + 16 : top + box.height / 2 - vh / 2;
  await scrollTo(page, y, ms);
}

/** Lectura: baja despacio `px` en `ms` (la pantalla nunca queda quieta). */
export async function drift(page, px, ms) {
  const sy = await page.evaluate(() => scrollY);
  await scrollTo(page, sy + px, ms);
}

/** Toca como una persona: lo trae a la vista si hace falta, mira 1,2 s y toca en su centro. */
export async function tap(page, locator, { look = LOOK_MS } = {}) {
  await locator.waitFor();
  const inView = await locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top >= 8 && r.bottom <= innerHeight - 8;
  });
  if (!inView) await scrollToEl(page, locator, "center", 800);
  await wait(page, look);
  const box = await locator.boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await wait(page, 140);
  await page.mouse.up();
}

/** Arrastre con el dedo, en `steps` pasos (el círculo lo sigue). */
export async function drag(page, from, to, steps = 32) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await wait(page, 160);
  await page.mouse.move(to.x, to.y, { steps });
  await wait(page, 120);
  await page.mouse.up();
}
