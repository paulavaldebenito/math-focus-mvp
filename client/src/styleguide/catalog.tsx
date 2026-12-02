/**
 * CATÁLOGO DE INTERFAZ — fuente de verdad para crear interfaces en el cliente (devs y agentes).
 *
 * Antes de crear o modificar una interfaz:
 *   1. Busca aquí la pieza que necesitas y usa solo las marcadas `status: "ok"` (✅).
 *   2. No uses en código nuevo las `status: "legacy"` (⚠️): su `replacement` dice qué usar.
 *   3. Si falta una pieza, agrégala aquí (con uso, props y ejemplo) en el mismo cambio que la crea,
 *      en vez de inventar un estilo o componente aparte.
 *   4. Colores, espacios, radios y sombras: siempre con estos tokens, nunca con valores fijos.
 *
 * Se ve en vivo en http://localhost:5173/guia-estilos (solo con `npm run dev`).
 * Los tests de catalog.test.tsx comprueban que todo lo de aquí exista en el código y en el CSS.
 */
import { AnswerOption } from "../components/AnswerOption.js";
import { BalloonAnswer } from "../components/games/BalloonAnswer.js";
import { MazeAnswer } from "../components/games/MazeAnswer.js";
import { Button } from "../components/ui/Button.js";
import type { Lang } from "../lib/i18n.js";
import { NEUTRAL_SCENE, SAMPLE_CORRECT_ID, SAMPLE_OPTIONS, SAMPLE_WRONG_ID, SOCCER_SCENE, noop } from "./fixtures.js";
import { defineComponent, type CatalogEntry, type TokenEntry, type TokenGroup } from "./types.js";

/** Cadena que solo existe en la guía: CI falla si aparece en el build de producción. */
export const STYLEGUIDE_MARKER = "eureka-styleguide-catalog-v1";

const es = (lang: Lang, esText: string, enText: string) => (lang === "en" ? enText : esText);

/* ───────────────────────────── Tokens ───────────────────────────── */

function token(group: TokenGroup, name: `--${string}`, usage: string): TokenEntry {
  return { kind: "token", id: `token${name}`, name, token: name, group, usage, category: "tokens", status: "ok" };
}

const COLOR_TOKENS: TokenEntry[] = [
  token("color", "--ground", "Fondo de la página."),
  token("color", "--surface", "Fondo de tarjetas, paneles y controles."),
  token("color", "--border", "Bordes y separadores."),
  token("color", "--ink", "Texto principal."),
  token("color", "--ink-soft", "Texto secundario: ayudas, descripciones."),
  token("color", "--ink-faint", "Texto de menor jerarquía: notas, metadatos."),
  token("color", "--brand", "Color de marca: acción principal, enlaces. Acento por defecto cuando no hay interés activo."),
  token("color", "--brand-bg", "Fondo tenue de marca."),
  token("color", "--brand-dark", "Marca con más contraste: títulos y texto sobre fondos de marca."),
  token("color", "--on-brand", "Texto sobre --brand (botón principal)."),
  token("color", "--secondary", "Color secundario; también acento de fútbol, videojuegos y deportes."),
  token("color", "--secondary-bg", "Fondo tenue secundario."),
  token("color", "--success", "Acierto y progreso. Nunca como premio comparativo entre niños."),
  token("color", "--success-bg", "Fondo de un acierto."),
  token("color", "--success-dark", "Texto de acierto sobre --success-bg."),
  token("color", "--retry", "Respuesta incorrecta: tono de apoyo, nunca de alarma."),
  token("color", "--retry-bg", "Fondo de una respuesta incorrecta."),
  token("color", "--alert", "Avisos para adultos que requieren atención (no para errores del niño: usa --retry)."),
  token("color", "--alert-bg", "Fondo de un aviso."),
  token("color", "--info", "Información y ayuda: escuchar, pistas."),
  token("color", "--info-bg", "Fondo informativo."),
  token("color", "--star", "Estrellas y recompensas."),
  token("color", "--star-bg", "Fondo de recompensas."),
  token("color", "--star-dark", "Texto sobre --star-bg."),
  token("color", "--coral", "Acento cálido; también acento de intereses creativos."),
  token("color", "--coral-bg", "Fondo tenue coral."),
  token("color", "--illustration-surface", "Fondo de dibujos e ilustraciones de ejercicios."),
  token("color", "--visual-surface", "Fondo teñido con el acento del interés (8 %) para tarjetas de dibujos."),
  token("color", "--scrim", "Capa oscura detrás de modales y pausas."),
];

const TYPE_TOKENS: TokenEntry[] = [
  token("tipografia", "--font-app", "Texto general de la app (Nunito)."),
  token("tipografia", "--font-display", "Títulos y números destacados (Fredoka)."),
];

const SPACE_TOKENS: TokenEntry[] = [
  token("espacio", "--space-1", "4px — separación mínima (ícono y texto)."),
  token("espacio", "--space-2", "8px — dentro de un control."),
  token("espacio", "--space-3", "12px — entre elementos relacionados."),
  token("espacio", "--space-4", "16px — relleno de tarjetas y espacio entre controles."),
  token("espacio", "--space-5", "24px — entre bloques de una pantalla."),
  token("espacio", "--space-6", "32px — entre secciones."),
  token("espacio", "--space-7", "48px — separaciones grandes."),
];

const RADIUS_TOKENS: TokenEntry[] = [
  token("radio", "--radius-sm", "8px — piezas pequeñas e ilustraciones."),
  token("radio", "--radius-md", "Igual a --control-radius: tarjetas medianas."),
  token("radio", "--radius-lg", "16px — tarjetas y paneles grandes."),
  token("radio", "--radius-pill", "Forma de píldora: etiquetas y chips."),
  token("radio", "--control-radius", "12px — botones y campos."),
];

const SHADOW_TOKENS: TokenEntry[] = [
  token("sombra", "--control-shadow", "Botones y controles «presionables» (base de 4px)."),
  token("sombra", "--shadow-subtle", "Tarjetas sobre el fondo."),
  token("sombra", "--shadow-soft", "Paneles destacados."),
  token("sombra", "--shadow-color", "Color base para sombras propias."),
];

/* ───────────────────────────── Primitivas ───────────────────────────── */

const PRIMITIVES: CatalogEntry[] = [
  defineComponent(Button)({
    id: "button",
    category: "primitivas",
    status: "ok",
    usage:
      "Base de todo botón: agrega la interacción común (toque, transiciones, texto que no se desborda) y `type=\"button\"` por defecto. Combínalo con una clase de variante (.btn-primary, .btn-secondary, .btn-link o .btn-listen).",
    props: [
      { name: "className", type: "string", description: "Variante visual: btn-primary, btn-secondary, btn-link o btn-listen." },
      { name: "type", type: '"button" | "submit" | "reset"', description: 'Por defecto "button"; usa "submit" solo dentro de un <form>.' },
      { name: "disabled", type: "boolean", description: "Deshabilita el botón y lo atenúa." },
      { name: "onClick", type: "() => void", description: "Acción al tocar." },
    ],
    examples: [
      { name: "Principal", propsFor: ({ lang }) => ({ className: "btn-primary", children: es(lang, "Comenzar", "Start") }) },
      { name: "Deshabilitado", propsFor: ({ lang }) => ({ className: "btn-primary", disabled: true, children: es(lang, "Comenzar", "Start") }) },
    ],
  }),
  {
    kind: "class",
    id: "btn-primary",
    name: ".btn-primary",
    category: "primitivas",
    status: "ok",
    classes: ["btn-primary"],
    usage: "Acción principal de la pantalla. Una sola por pantalla. Úsala sobre <Button>.",
    examples: [
      { name: "Normal", render: ({ lang }) => <Button className="btn-primary">{es(lang, "Continuar", "Continue")}</Button> },
      { name: "Deshabilitado", render: ({ lang }) => <Button className="btn-primary" disabled>{es(lang, "Continuar", "Continue")}</Button> },
    ],
  },
  {
    kind: "class",
    id: "btn-secondary",
    name: ".btn-secondary",
    category: "primitivas",
    status: "ok",
    classes: ["btn-secondary"],
    usage: "Acciones secundarias o alternativas a la principal (volver, cambiar, ver más). Úsala sobre <Button>.",
    examples: [
      { name: "Normal", render: ({ lang }) => <Button className="btn-secondary">{es(lang, "Volver", "Back")}</Button> },
      { name: "Deshabilitado", render: ({ lang }) => <Button className="btn-secondary" disabled>{es(lang, "Volver", "Back")}</Button> },
    ],
  },
  {
    kind: "class",
    id: "btn-link",
    name: ".btn-link",
    category: "primitivas",
    status: "ok",
    classes: ["btn-link"],
    usage: "Acción discreta con aspecto de enlace: «No sé», «Cerrar sesión», accesos para el adulto. No compite con la acción principal.",
    examples: [
      { name: "Normal", render: ({ lang }) => <Button className="btn-link">{es(lang, "No sé", "I don't know")}</Button> },
    ],
  },
  {
    kind: "class",
    id: "btn-listen",
    name: ".btn-listen",
    category: "primitivas",
    status: "ok",
    classes: ["btn-listen"],
    usage: "Botón para escuchar el enunciado en voz alta. Solo para audio; no lo uses para otras acciones.",
    examples: [
      { name: "Normal", render: ({ lang }) => <Button className="btn-listen">{es(lang, "🔊 Escuchar", "🔊 Listen")}</Button> },
    ],
  },
  {
    kind: "class",
    id: "btn-family",
    name: ".btn-family",
    category: "primitivas",
    status: "legacy",
    replacement: "btn-link",
    classes: ["btn-family"],
    usage:
      "Acceso discreto al espacio familia en el inicio del niño. Se ve igual que .btn-link y tiene dos definiciones que se contradicen (index.css y eureka.css).",
    examples: [
      { name: "Normal", render: ({ lang }) => <Button className="btn-family">{es(lang, "Ver mi avance", "See my progress")}</Button> },
    ],
  },
  {
    kind: "class",
    id: "field",
    name: ".field",
    category: "primitivas",
    status: "ok",
    classes: ["field"],
    usage:
      "Campo de formulario: <label> arriba y un <input>, <select> o <textarea> debajo. El label siempre va asociado con htmlFor/id.",
    examples: [
      {
        name: "Texto",
        render: ({ lang }) => (
          <div className="field">
            <label htmlFor="sg-field-email">{es(lang, "Correo", "Email")}</label>
            <input id="sg-field-email" type="email" placeholder="adulto@correo.cl" />
          </div>
        ),
      },
      {
        name: "Lista",
        render: ({ lang }) => (
          <div className="field">
            <label htmlFor="sg-field-grade">{es(lang, "Curso", "Grade")}</label>
            <select id="sg-field-grade" defaultValue="3">
              <option value="1">1°</option>
              <option value="2">2°</option>
              <option value="3">3°</option>
            </select>
          </div>
        ),
      },
    ],
  },
];

/* ───────────────────────── Componentes de respuesta ───────────────────────── */

const ANSWER_COMPONENTS: CatalogEntry[] = [
  defineComponent(AnswerOption)({
    id: "answer-option",
    category: "respuesta",
    status: "ok",
    usage:
      "Alternativa de respuesta en la práctica, siempre la misma en todos los modos de ejercicio. Muestra las fracciones del texto en vertical (número, raya, número). El estado de corrección va en className: «correct» o «incorrect» (incorrecto = tono de apoyo, nunca de alarma).",
    props: [
      { name: "children", type: "ReactNode", description: "Texto de la alternativa.", required: true },
      { name: "selected", type: "boolean", description: "La eligió el niño: muestra el indicador." },
      { name: "pending", type: "boolean", description: "Elegida y esperando la respuesta del servidor (aria-busy)." },
      { name: "className", type: "string", description: "«correct» o «incorrect» en la retroalimentación." },
      { name: "exerciseId", type: "string", description: "Junto con optionId, dibuja la suma revisada de esa alternativa (solo ejercicios con par revisado en lib/reviewedSumPairs.ts)." },
      { name: "optionId", type: "string", description: "Alternativa del ejercicio, para el dibujo de la suma revisada." },
      { name: "disabled", type: "boolean", description: "Bloquea las demás alternativas mientras se responde o en la retroalimentación." },
      { name: "onClick", type: "() => void", description: "Responder." },
    ],
    examples: [
      { name: "Normal", props: { children: "12" } },
      { name: "Elegida, esperando", props: { children: "12", selected: true, pending: true } },
      { name: "Correcta", props: { children: "12", selected: true, className: "correct", disabled: true } },
      { name: "Incorrecta", props: { children: "75", selected: true, className: "incorrect", disabled: true } },
      { name: "Deshabilitada", props: { children: "13", disabled: true } },
      { name: "Fracción (se muestra en vertical)", props: { children: "3/4" } },
      { name: "Con dibujo de suma revisada", props: { children: "10", exerciseId: "cmuli7i1b00236krhdqpmsz5u", optionId: "cmuli7i1c00246krh5xemmrb0" } },
    ],
  }),
  defineComponent(BalloonAnswer)({
    id: "balloon-answer",
    category: "respuesta",
    status: "ok",
    usage:
      "Juego de respuesta «globos» (specs/027): cada alternativa es un objeto del escenario del interés. Mismo diagnóstico que AnswerOption; solo cambia la forma de responder.",
    props: [
      { name: "options", type: "ExerciseOptionPublic[]", description: "Alternativas del ejercicio.", required: true },
      { name: "lang", type: '"es" | "en"', description: "Idioma de las etiquetas.", required: true },
      { name: "phase", type: '"question" | "feedback"', description: "Pregunta abierta o retroalimentación.", required: true },
      { name: "selectedOptionId", type: "string | null", description: "Alternativa elegida.", required: true },
      { name: "isCorrect", type: "boolean | undefined", description: "Resultado, solo en la retroalimentación.", required: true },
      { name: "scene", type: "GameScene", description: "Escenario del interés (sceneFor).", required: true },
      { name: "exerciseEmoji", type: "string | null", description: "Objeto del enunciado, si hay uno." },
      { name: "onAnswer", type: "(optionId: string) => void", description: "Responder.", required: true },
    ],
    examples: [
      {
        name: "Pregunta",
        propsFor: ({ lang }) => ({ options: SAMPLE_OPTIONS, lang, phase: "question", selectedOptionId: null, isCorrect: undefined, scene: NEUTRAL_SCENE, onAnswer: noop }),
      },
      {
        name: "Acierto (interés fútbol)",
        propsFor: ({ lang }) => ({ options: SAMPLE_OPTIONS, lang, phase: "feedback", selectedOptionId: SAMPLE_CORRECT_ID, isCorrect: true, scene: SOCCER_SCENE, onAnswer: noop }),
      },
    ],
  }),
  defineComponent(MazeAnswer)({
    id: "maze-answer",
    category: "respuesta",
    status: "ok",
    usage:
      "Juego de respuesta «laberinto» (specs/027): la mascota camina al cartel elegido. Los carteles son botones: nunca hay que adivinar el camino.",
    props: [
      { name: "options", type: "ExerciseOptionPublic[]", description: "Alternativas del ejercicio.", required: true },
      { name: "lang", type: '"es" | "en"', description: "Idioma de las etiquetas.", required: true },
      { name: "phase", type: '"question" | "feedback"', description: "Pregunta abierta o retroalimentación.", required: true },
      { name: "selectedOptionId", type: "string | null", description: "Alternativa elegida.", required: true },
      { name: "isCorrect", type: "boolean | undefined", description: "Resultado, solo en la retroalimentación.", required: true },
      { name: "scene", type: "GameScene", description: "Escenario del interés (sceneFor).", required: true },
      { name: "walkerEmoji", type: "string", description: "Mascota del niño que camina.", required: true },
      { name: "onAnswer", type: "(optionId: string) => void", description: "Responder.", required: true },
    ],
    examples: [
      {
        name: "Pregunta",
        propsFor: ({ lang }) => ({ options: SAMPLE_OPTIONS, lang, phase: "question", selectedOptionId: null, isCorrect: undefined, scene: NEUTRAL_SCENE, walkerEmoji: "🦊", onAnswer: noop }),
      },
      {
        name: "Respuesta incorrecta",
        propsFor: ({ lang }) => ({ options: SAMPLE_OPTIONS, lang, phase: "feedback", selectedOptionId: SAMPLE_WRONG_ID, isCorrect: false, scene: NEUTRAL_SCENE, walkerEmoji: "🦊", onAnswer: noop }),
      },
    ],
  }),
];

/** Todas las entradas, en el orden en que las muestra la guía. */
export const CATALOG: CatalogEntry[] = [
  ...COLOR_TOKENS,
  ...TYPE_TOKENS,
  ...SPACE_TOKENS,
  ...RADIUS_TOKENS,
  ...SHADOW_TOKENS,
  ...PRIMITIVES,
  ...ANSWER_COMPONENTS,
];
