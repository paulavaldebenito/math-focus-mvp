import { createElement, type ComponentType, type ReactNode } from "react";
import type { Lang } from "../lib/i18n.js";

/**
 * Tipos del catálogo de interfaz (openspec/specs/catalogo-interfaz). El catálogo es la fuente de
 * verdad para crear interfaces: la guía /guia-estilos y los tests se arman desde él.
 */

/** ✅ usar, o ⚠️ legado con la pieza ✅ que lo reemplaza (id de otra entrada del catálogo). */
export type Status = { status: "ok" } | { status: "legacy"; replacement: string };

export type Category = "tokens" | "primitivas" | "respuesta";

export const CATEGORY_LABEL: Record<Category, string> = {
  tokens: "Tokens",
  primitivas: "Primitivas",
  respuesta: "Componentes de respuesta",
};

/** Lo que la guía entrega a cada ejemplo según sus controles. */
export interface SampleContext {
  lang: Lang;
}

interface EntryBase {
  /** Identificador único, en kebab-case. Los `replacement` apuntan a este id. */
  id: string;
  /** Nombre visible: el del componente, la clase o el token. */
  name: string;
  /** Cuándo usarla (o, si es legado, por qué no). */
  usage: string;
  category: Category;
}

export type TokenGroup = "color" | "interes" | "grafico" | "tipografia" | "espacio" | "radio" | "sombra";

export const TOKEN_GROUP_LABEL: Record<TokenGroup, string> = {
  color: "Color",
  interes: "Acento de interés",
  grafico: "Gráficos",
  tipografia: "Tipografía",
  espacio: "Espacios",
  radio: "Radios",
  sombra: "Sombras",
};

export type TokenEntry = EntryBase &
  Status & {
    kind: "token";
    group: TokenGroup;
    /** Variable CSS, con sus dos guiones: `--brand`. */
    token: `--${string}`;
    /**
     * Dónde se declara: en una hoja de estilos (por defecto) o en línea desde el código, como
     * `--interest-accent`, que PracticeScreen fija según el interés del niño.
     */
    definedIn?: "css" | "inline";
  };

export interface Example {
  name: string;
  render: (ctx: SampleContext) => ReactNode;
}

/** Primitiva que hoy es solo una clase CSS (`.btn-primary`, `.field`…). */
export type ClassEntry = EntryBase &
  Status & {
    kind: "class";
    /** Clases CSS, sin punto. Cada una debe existir como selector en alguna hoja del cliente. */
    classes: string[];
    examples: Example[];
  };

export interface PropDoc<P> {
  /** Solo nombres de props reales del componente: TypeScript rechaza los demás. */
  name: Extract<keyof P, string>;
  type: string;
  description: string;
  required?: boolean;
}

export type ComponentEntry = EntryBase &
  Status & {
    kind: "component";
    /** Archivo del componente, relativo a client/src: `components/AnswerOption.tsx`. */
    source: string;
    // El tipo exacto de las props se comprueba en defineComponent; aquí basta con poder renderizarlo.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    component: ComponentType<any>;
    props: PropDoc<Record<string, unknown>>[];
    examples: Example[];
  };

export type CatalogEntry = TokenEntry | ClassEntry | ComponentEntry;

/**
 * Componente que existe en client/src/components pero aún no tiene una entrada completa (ver
 * pending.ts). Saber que existe evita crear otro igual.
 */
export interface PendingComponent {
  name: string;
  /** Archivo, relativo a client/src: `components/ReviewedBarChart.tsx`. */
  source: string;
  /** Una línea: qué hace y dónde se usa. */
  summary: string;
}

interface ComponentDefinition<P> extends Omit<EntryBase, "name"> {
  /** Nombre visible; por defecto, el nombre del componente. */
  name?: string;
  /** Archivo del componente, relativo a client/src. Los tests comprueban que exista. */
  source: string;
  props: PropDoc<P>[];
  /**
   * Cada ejemplo son props válidas del componente: si cambian, `npm run typecheck` falla aquí.
   * `props` son fijas; `propsFor` las arma con lo que elige la guía (idioma).
   */
  examples: Array<{ name: string; props?: P; propsFor?: (ctx: SampleContext) => P }>;
}

/**
 * Registra un componente React en el catálogo. Va en dos pasos —`defineComponent(Comp)({ … })`—
 * para que TypeScript fije las props desde el componente antes de revisar los ejemplos: un ejemplo
 * o una prop documentada que ya no existe no compila.
 */
export function defineComponent<P extends object>(component: ComponentType<P>) {
  return (def: ComponentDefinition<P> & Status): ComponentEntry => {
    const { examples, props, name, ...rest } = def;
    return {
      ...rest,
      kind: "component",
      name: name ?? component.displayName ?? component.name,
      component,
      props: props as unknown as PropDoc<Record<string, unknown>>[],
      examples: examples.map((ex) => ({
        name: ex.name,
        render: (ctx: SampleContext) => {
          const p = ex.propsFor ? ex.propsFor(ctx) : ex.props;
          if (!p) throw new Error(`Ejemplo «${ex.name}» sin props ni propsFor`);
          return createElement(component, p);
        },
      })),
    };
  };
}
