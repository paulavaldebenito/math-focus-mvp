// Guía de estilos (/guia-estilos, solo en desarrollo): muestra en vivo el catálogo de interfaz.
// Mismas hojas de estilos que App.tsx — si App.tsx agrega una, agrégala aquí también
// (catalog.test.tsx compara las dos listas). index.css y gamification.css llegan desde main.tsx.
import "../App.css";
import "../eureka.css";
import "../unify.css";
import "../games.css";
import "./StyleGuide.css";
import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { LangReactContext, type Lang } from "../lib/i18n.js";
import { INTERESTS } from "../lib/interests.js";
import { CATALOG, STYLEGUIDE_MARKER } from "./catalog.js";
import { PENDING } from "./pending.js";
import {
  CATEGORY_LABEL,
  TOKEN_GROUP_LABEL,
  type CatalogEntry,
  type Category,
  type TokenEntry,
  type TokenGroup,
} from "./types.js";

type Theme = "light" | "dark";

/** Opción de acento: un color base y los intereses que lo usan. `color: null` = marca (sin interés). */
interface AccentOption {
  key: string;
  label: string;
  color: string | null;
}

const BRAND_ACCENT: AccentOption = { key: "marca", label: "Marca (sin interés)", color: null };

/**
 * Agrupa los intereses por el color al que resuelven en el tema actual: hoy, 10 intereses → 5 colores.
 * Se calcula en el navegador, así que si un interés cambia de color la guía lo refleja sola.
 */
function accentOptions(root: HTMLElement | null): AccentOption[] {
  if (!root) return [BRAND_ACCENT];
  const groups = new Map<string, { color: string; names: string[] }>();
  for (const interest of INTERESTS) {
    const varName = interest.color.match(/var\((--[\w-]+)\)/)?.[1];
    const resolved = varName ? getComputedStyle(root).getPropertyValue(varName).trim() : interest.color;
    const group = groups.get(resolved) ?? { color: interest.color, names: [] };
    group.names.push(`${interest.emoji} ${interest.es}`);
    groups.set(resolved, group);
  }
  return [
    BRAND_ACCENT,
    ...[...groups.values()].map((g) => ({ key: g.color, label: g.names.join(", "), color: g.color })),
  ];
}

const CATEGORIES: Category[] = ["tokens", "primitivas", "respuesta"];
const TOKEN_GROUPS: TokenGroup[] = ["color", "interes", "grafico", "tipografia", "espacio", "radio", "sombra"];

export default function StyleGuide() {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLang] = useState<Lang>("es");
  const [accentKey, setAccentKey] = useState(BRAND_ACCENT.key);
  const rootRef = useRef<HTMLDivElement>(null);
  const [accents, setAccents] = useState<AccentOption[]>([BRAND_ACCENT]);

  // Los colores dependen del tema: se recalculan al cambiarlo.
  useLayoutEffect(() => setAccents(accentOptions(rootRef.current)), [theme]);

  const accent = accents.find((a) => a.key === accentKey) ?? BRAND_ACCENT;
  // Idioma propio de la guía: no usa LangProvider, que lo guardaría en localStorage y cambiaría el de la app.
  const langValue = useMemo(() => ({ lang, setLang }), [lang]);
  const style = (accent.color ? { "--interest-accent": accent.color } : {}) as CSSProperties;

  return (
    <LangReactContext.Provider value={langValue}>
      <div ref={rootRef} className="sg-root" data-theme={theme} data-styleguide={STYLEGUIDE_MARKER} style={style}>
        <header className="sg-header">
          <h1 className="sg-title">Guía de estilos</h1>
          <p className="sg-lead">
            Catálogo de interfaz de Eureka: usa las piezas ✅ y nunca las ⚠️. Fuente:{" "}
            <code>client/src/styleguide/catalog.tsx</code>
          </p>
          <div className="sg-controls" role="group" aria-label="Controles de la guía">
            <label className="sg-control">
              Modo
              <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
                <option value="light">☀ Claro</option>
                <option value="dark">☾ Oscuro</option>
              </select>
            </label>
            <label className="sg-control">
              Idioma
              <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
                <option value="es">ES</option>
                <option value="en">EN</option>
              </select>
            </label>
            <label className="sg-control">
              Acento
              <select value={accent.key} onChange={(e) => setAccentKey(e.target.value)}>
                {accents.map((a) => (
                  <option key={a.key} value={a.key}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </header>

        <div className="sg-layout">
          <nav className="sg-nav" aria-label="Categorías">
            {CATEGORIES.map((c) => (
              <div key={c}>
                <a className="sg-nav-category" href={`#sg-${c}`}>
                  {CATEGORY_LABEL[c]}
                </a>
                <ul>
                  {CATALOG.filter((e) => e.category === c && e.kind !== "token").map((e) => (
                    <li key={e.id}>
                      <a href={`#${e.id}`}>{e.name}</a>
                    </li>
                  ))}
                  {c === "tokens" &&
                    TOKEN_GROUPS.map((g) => (
                      <li key={g}>
                        <a href={`#sg-tokens-${g}`}>{TOKEN_GROUP_LABEL[g]}</a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div>
              <a className="sg-nav-category" href="#sg-inventario">
                Inventario
              </a>
            </div>
          </nav>

          <main className="sg-main">
            <section id="sg-tokens" aria-labelledby="sg-tokens-title">
              <h2 id="sg-tokens-title" className="sg-category-title">
                {CATEGORY_LABEL.tokens}
              </h2>
              {TOKEN_GROUPS.map((g) => (
                <TokenGroupSection key={g} group={g} refresh={`${theme}|${accent.key}`} />
              ))}
            </section>
            {CATEGORIES.filter((c) => c !== "tokens").map((c) => (
              <section key={c} id={`sg-${c}`} aria-labelledby={`sg-${c}-title`}>
                <h2 id={`sg-${c}-title`} className="sg-category-title">
                  {CATEGORY_LABEL[c]}
                </h2>
                {CATALOG.filter((e) => e.category === c).map((e) => (
                  <EntryCard key={e.id} entry={e} lang={lang} />
                ))}
              </section>
            ))}
            <PendingSection />
          </main>
        </div>
      </div>
    </LangReactContext.Provider>
  );
}

function StatusBadge({ entry }: { entry: CatalogEntry }) {
  if (entry.status === "ok") return <span className="sg-status sg-status-ok">✅ Usar</span>;
  const replacement = CATALOG.find((e) => e.id === entry.replacement);
  return (
    <span className="sg-status sg-status-legacy">
      ⚠️ Legado · usa <a href={`#${entry.replacement}`}>{replacement?.name ?? entry.replacement}</a>
    </span>
  );
}

/** `refresh` cambia con el modo y el acento: los valores mostrados se releen del navegador. */
function TokenGroupSection({ group, refresh }: { group: TokenGroup; refresh: string }) {
  const tokens = CATALOG.filter((e): e is TokenEntry => e.kind === "token" && e.group === group);
  return (
    <div id={`sg-tokens-${group}`} className="sg-token-group">
      <h3 className="sg-group-title">{TOKEN_GROUP_LABEL[group]}</h3>
      <div className={`sg-token-grid sg-token-grid-${group}`}>
        {tokens.map((t) => (
          <TokenCard key={t.id} entry={t} refresh={refresh} />
        ))}
      </div>
    </div>
  );
}

function TokenCard({ entry, refresh }: { entry: TokenEntry; refresh: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  // El valor real depende del modo y del acento: se lee del navegador al cambiar cualquiera.
  useLayoutEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(entry.token).trim());
  }, [entry.token, refresh]);

  // --interest-accent se usa siempre con el respaldo de marca; así se muestra.
  const v = entry.token === "--interest-accent" ? "var(--interest-accent, var(--brand))" : `var(${entry.token})`;
  // En «grafico» conviven colores y medidas: las medidas se ven como una barra de largo.
  const isSize = entry.group === "grafico" && /-(height|width)$/.test(entry.token);
  const look = isSize ? "espacio" : entry.group === "interes" || entry.group === "grafico" ? "color" : entry.group;
  const sample: Record<typeof look, CSSProperties> = {
    color: { background: v },
    tipografia: { fontFamily: v },
    espacio: { width: v },
    radio: { borderRadius: v },
    sombra: { boxShadow: v },
  };
  const shown = value || (entry.definedIn === "inline" ? "en línea · sin interés activo usa --brand" : "");
  return (
    <div ref={ref} id={entry.id} className={`sg-token${entry.status === "legacy" ? " sg-entry-legacy" : ""}`}>
      <div className={`sg-token-sample sg-token-sample-${look}`} style={sample[look]}>
        {look === "tipografia" ? "Aa 123" : null}
      </div>
      <code className="sg-token-name">{entry.token}</code>
      <span className="sg-token-value">{shown}</span>
      {entry.status === "legacy" && <StatusBadge entry={entry} />}
      <p className="sg-usage">{entry.usage}</p>
    </div>
  );
}

function EntryCard({ entry, lang }: { entry: CatalogEntry; lang: Lang }) {
  if (entry.kind === "token") return null;
  return (
    <article id={entry.id} className={`sg-entry${entry.status === "legacy" ? " sg-entry-legacy" : ""}`}>
      <header className="sg-entry-header">
        <h3 className="sg-entry-name">
          <code>{entry.name}</code>
        </h3>
        <StatusBadge entry={entry} />
      </header>
      <p className="sg-usage">{entry.usage}</p>
      <div className="sg-examples">
        {entry.examples.map((ex) => (
          <figure key={ex.name} className="sg-example">
            <div className="sg-example-stage">{ex.render({ lang })}</div>
            <figcaption>{ex.name}</figcaption>
          </figure>
        ))}
      </div>
      {entry.kind === "component" && entry.props.length > 0 && (
        <table className="sg-props">
          <caption>Props</caption>
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Tipo</th>
              <th scope="col">Descripción</th>
            </tr>
          </thead>
          <tbody>
            {entry.props.map((p) => (
              <tr key={p.name}>
                <td>
                  <code>{p.name}</code>
                  {p.required ? <span className="sg-required"> *</span> : null}
                </td>
                <td>
                  <code>{p.type}</code>
                </td>
                <td>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </article>
  );
}

/** Inventario (pending.ts): componentes que existen sin entrada completa. Verlos evita crear otros iguales. */
function PendingSection() {
  const documented = CATALOG.filter((e) => e.kind === "component").length;
  return (
    <section id="sg-inventario" aria-labelledby="sg-inventario-title">
      <h2 id="sg-inventario-title" className="sg-category-title">
        Inventario
      </h2>
      <p className="sg-usage">
        {documented} componentes documentados arriba · {PENDING.length} en el inventario. Existen y se usan, casi todos en
        una sola pantalla; no hace falta documentarlos mientras nadie los reutilice. Si necesitas uno, úsalo y pásalo
        a <code>catalog.tsx</code> en vez de crear otro.
      </p>
      <table className="sg-props sg-pending">
        <thead>
          <tr>
            <th scope="col">Componente</th>
            <th scope="col">Archivo</th>
            <th scope="col">Qué hace</th>
          </tr>
        </thead>
        <tbody>
          {PENDING.map((p) => (
            <tr key={p.source} id={`pendiente-${p.name}`}>
              <td>
                <code>{p.name}</code>
              </td>
              <td>
                <code>{p.source}</code>
              </td>
              <td>{p.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
