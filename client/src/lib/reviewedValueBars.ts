/// Valor sobre 100 de cada alternativa, revisado a mano. Clave = id de ejercicio, luego id de opción.
const bars: Record<string, Record<string, number>> = {
  cmuli7jlm01k56krh6m1fhiar: {
    cmuli7jlm01k66krhj65mye7d: 70,
    cmuli7jlm01k76krhfnqrzk5h: 68,
    cmuli7jlm01k86krh59px4rts: 65,
    cmuli7jlm01k96krhh9h27ktg: 60,
  },
};

export function reviewedValueBars(exerciseId: string | undefined): Record<string, number> | undefined {
  return exerciseId ? bars[exerciseId] : undefined;
}
