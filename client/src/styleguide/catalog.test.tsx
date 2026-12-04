/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import appSource from "../App.tsx?raw";
import styleGuideSource from "./StyleGuide.tsx?raw";
import StyleGuide from "./StyleGuide.js";
import { CATALOG } from "./catalog.js";
import { PENDING } from "./pending.js";
import type { Lang } from "../lib/i18n.js";

/**
 * El catálogo (catalog.tsx) es la fuente de verdad para crear interfaces. Estos tests impiden que
 * se desfase del código y del CSS reales (openspec/specs/catalogo-interfaz).
 */

/** Todas las hojas de estilos del cliente, como texto. Se leen del disco: Vitest no procesa CSS (ni con ?raw). */
// Vitest corre desde client/ (en jsdom, import.meta.url no es una ruta de archivo).
const SRC = join(process.cwd(), "src");
const CSS_FILES = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(join(SRC, f), "utf8"));
const ALL_CSS = CSS_FILES.join("\n");
const INDEX_CSS = readFileSync(join(SRC, "index.css"), "utf8");

/** Archivos de componente de client/src/components (sin tests), relativos a client/src. */
const COMPONENT_FILES = (readdirSync(join(SRC, "components"), { recursive: true }) as string[])
  .filter((f) => f.endsWith(".tsx") && !f.endsWith(".test.tsx"))
  .map((f) => `components/${f.split("\\").join("/")}`)
  .sort();

/** Código de la app (sin la guía ni los tests), para encontrar los tokens que se definen en línea. */
const APP_TSX = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((f) => f.endsWith(".tsx") && !f.endsWith(".test.tsx") && !f.startsWith("styleguide"))
  .map((f) => readFileSync(join(SRC, f), "utf8"))
  .join("\n");

/**
 * Tokens globales: variables declaradas en reglas cuyo selector incluye `:root` o `[data-theme`.
 * Se toman las reglas más internas, así también entran las de dentro de @media, y las variables
 * locales de un componente (como --amp de una animación) quedan fuera.
 */
function globalTokens(css: string): Set<string> {
  const out = new Set<string>();
  const noComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selector, body] of noComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!/:root|\[data-theme/.test(selector)) continue;
    for (const [, name] of body.matchAll(/(--[\w-]+)\s*:/g)) out.add(name);
  }
  return out;
}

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

  it("cada token del catálogo está definido en el CSS del cliente (o en el código, si es en línea)", () => {
    const missing = CATALOG.flatMap((e) => {
      if (e.kind !== "token") return [];
      if (e.definedIn === "inline") return APP_TSX.includes(`"${e.token}"`) ? [] : [`${e.token} (en línea)`];
      return new RegExp(`${escape(e.token)}\\s*:`).test(ALL_CSS) ? [] : [e.token];
    });
    expect(missing).toEqual([]);
  });

  it("cada token global del CSS (:root o [data-theme]) está en el catálogo", () => {
    const cataloged = new Set<string>(CATALOG.flatMap((e) => (e.kind === "token" ? [e.token] : [])));
    const missing = [...globalTokens(ALL_CSS)].filter((t) => !cataloged.has(t)).sort();
    expect(missing, "Agrega estos tokens a catalog.tsx").toEqual([]);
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

describe("cobertura de componentes", () => {
  const documented = CATALOG.flatMap((e) => (e.kind === "component" ? [e.source] : []));
  const pending = PENDING.map((p) => p.source);

  it("cada componente de client/src/components está en catalog.tsx o en pending.ts", () => {
    const registered = new Set([...documented, ...pending]);
    const missing = COMPONENT_FILES.filter((f) => !registered.has(f));
    expect(missing, "Registra estos archivos en catalog.tsx o, al menos, en pending.ts").toEqual([]);
  });

  it("cada entrada de catalog.tsx y pending.ts apunta a un archivo que existe", () => {
    const files = new Set(COMPONENT_FILES);
    const orphans = [...documented, ...pending].filter((f) => !files.has(f));
    expect(orphans, "Estas rutas no existen: corrígelas o borra la entrada").toEqual([]);
  });

  it("ningún componente está a la vez documentado y pendiente", () => {
    const both = documented.filter((f) => pending.includes(f));
    expect(both, "Ya están documentados: bórralos de pending.ts").toEqual([]);
  });

  it("pending.ts no repite archivos y cada uno explica qué hace", () => {
    expect(pending.filter((f, i) => pending.indexOf(f) !== i)).toEqual([]);
    expect(PENDING.filter((p) => p.summary.trim().length < 15).map((p) => p.source)).toEqual([]);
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
