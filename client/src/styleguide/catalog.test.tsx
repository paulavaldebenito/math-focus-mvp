/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import appSource from "../App.tsx?raw";
import styleGuideSource from "./StyleGuide.tsx?raw";
import StyleGuide from "./StyleGuide.js";
import { CATALOG } from "./catalog.js";
import type { Lang } from "../lib/i18n.js";

/**
 * El catálogo (catalog.tsx) es la fuente de verdad para crear interfaces. Estos tests impiden que
 * se desfase del código y del CSS reales (openspec/changes/guia-estilos, spec catalogo-interfaz).
 */

/** Todas las hojas de estilos del cliente, como texto. Se leen del disco: Vitest no procesa CSS (ni con ?raw). */
// Vitest corre desde client/ (en jsdom, import.meta.url no es una ruta de archivo).
const SRC = join(process.cwd(), "src");
const CSS_FILES = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(join(SRC, f), "utf8"));
const ALL_CSS = CSS_FILES.join("\n");
const INDEX_CSS = readFileSync(join(SRC, "index.css"), "utf8");

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Declaraciones `--token: valor;` de un bloque CSS, normalizadas. */
function declarations(block: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const m of block.matchAll(/(--[\w-]+|color-scheme)\s*:\s*([^;]+);/g)) out.set(m[1], m[2].replace(/\s+/g, " ").trim());
  return out;
}

/** Cuerpo de la primera regla que empieza con `selector {`. */
function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`No se encontró la regla ${selector}`);
  const open = css.indexOf("{", start);
  return css.slice(open + 1, css.indexOf("}", open));
}

const cssImports = (source: string) =>
  [...source.matchAll(/^import\s+["']\.{1,2}\/([\w.-]+\.css)["'];?$/gm)].map((m) => m[1]).filter((f) => f !== "StyleGuide.css").sort();

describe("catálogo de interfaz", () => {
  it("cada id es único", () => {
    const ids = CATALOG.map((e) => e.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it("cada entrada explica cuándo usarla", () => {
    expect(CATALOG.filter((e) => e.usage.trim().length < 10).map((e) => e.id)).toEqual([]);
  });

  it("cada pieza ⚠️ legado apunta a una pieza ✅ que existe", () => {
    const problems = CATALOG.flatMap((e) => {
      if (e.status !== "legacy") return [];
      const target = CATALOG.find((t) => t.id === e.replacement);
      if (!target) return [`${e.id}: el reemplazo «${e.replacement}» no está en el catálogo`];
      if (target.status !== "ok") return [`${e.id}: el reemplazo «${e.replacement}» también es legado`];
      return [];
    });
    expect(problems).toEqual([]);
  });

  it("cada token del catálogo está definido en el CSS del cliente", () => {
    const missing = CATALOG.flatMap((e) =>
      e.kind === "token" && !new RegExp(`${escape(e.token)}\\s*:`).test(ALL_CSS) ? [e.token] : [],
    );
    expect(missing).toEqual([]);
  });

  it("cada clase del catálogo existe como selector en el CSS del cliente", () => {
    const missing = CATALOG.flatMap((e) =>
      e.kind === "class" ? e.classes.filter((c) => !new RegExp(`\\.${escape(c)}(?![\\w-])`).test(ALL_CSS)) : [],
    );
    expect(missing).toEqual([]);
  });

  it("cada componente y primitiva tiene al menos un ejemplo", () => {
    expect(CATALOG.filter((e) => e.kind !== "token" && e.examples.length === 0).map((e) => e.id)).toEqual([]);
  });

  describe.each<Lang>(["es", "en"])("ejemplos en %s", (lang) => {
    const examples = CATALOG.flatMap((e) => (e.kind === "token" ? [] : e.examples.map((ex) => ({ entry: e.id, ex }))));
    it.each(examples.map(({ entry, ex }) => [`${entry} › ${ex.name}`, ex] as const))("%s se renderiza", (_name, ex) => {
      const { container } = render(<>{ex.render({ lang })}</>);
      expect(container.firstChild).not.toBeNull();
    });
  });
});

describe("modo oscuro", () => {
  it("[data-theme=\"dark\"] repite exactamente los tokens oscuros del sistema operativo", () => {
    const media = declarations(ruleBody(INDEX_CSS, ':root:not([data-theme="light"])'));
    const forced = declarations(ruleBody(INDEX_CSS, '[data-theme="dark"]'));
    expect(media.size).toBeGreaterThan(20);
    expect(Object.fromEntries(forced)).toEqual(Object.fromEntries(media));
  });
});

describe("guía de estilos", () => {
  it("carga las mismas hojas de estilos que App.tsx", () => {
    expect(cssImports(styleGuideSource)).toEqual(cssImports(appSource));
  });

  it("muestra todas las entradas del catálogo", () => {
    const { container } = render(<StyleGuide />);
    const missing = CATALOG.filter((e) => !container.querySelector(`[id="${e.id}"]`)).map((e) => e.id);
    expect(missing).toEqual([]);
    expect(screen.getAllByText(/⚠️ Legado/).length).toBe(CATALOG.filter((e) => e.status === "legacy").length);
  });
});
