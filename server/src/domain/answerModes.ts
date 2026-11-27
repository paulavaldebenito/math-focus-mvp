/// Formas de responder una pregunta de práctica (specs/027). "botones" es la de siempre; las demás son
/// juegos que muestran las mismas alternativas. Se guarda en Attempt.answerMode solo para medir.
export const ANSWER_MODES = ["botones", "globos", "laberinto", "escalera", "ruleta"] as const;
export type AnswerMode = (typeof ANSWER_MODES)[number];
