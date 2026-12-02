import type { ExercisePublic, WorkedStep } from '../api/types.js';

type Paths = Array<Record<'es' | 'en', string>>;
export type BalanceAid = { kind: 'balance'; paths: Paths; a: number; b: number; c: number; variable: string; equation: string; left: string; right: string; task: 'solve' | 'write' };
export type FormulaAid = { kind: 'formula'; paths: Paths; topic: 'area' | 'perimeter' | 'volume'; secondary?: 'area' | 'perimeter'; shape?: 'rectangle' | 'cookie' | 'cuboid' | 'box'; dimensions?: number[]; unit?: string; example?: boolean; comparisons?: Array<{ dimensions: number[]; unit: string; label: Record<'es' | 'en', string> }> };
export type CakeFigure = { parts: number; shaded: number; removed?: number; label?: Record<'es' | 'en', string> };
export type ObjectAid = { kind: 'object'; paths: Paths; shape: 'tin' | 'cakeBox' | 'cake'; copies: number; lid?: boolean; figures?: CakeFigure[] };
export type OlderAid = BalanceAid | FormulaAid | ObjectAid;

export function matchesOlderSource(aid: OlderAid, image: ExercisePublic['image'], visual: ExercisePublic['visual']): boolean {
  if (visual) return false;
  if (!image) return aid.paths.length === 0;
  if (image.source === 'emoji_pictograph' || !('src' in image)) return false;
  return aid.paths.some(p => p.es === image.src.es && p.en === image.src.en);
}
export function balanceValue(aid: BalanceAid): number {
  return (aid.c - aid.b) / aid.a;
}
export function balanceSteps(aid: BalanceAid): WorkedStep[] {
  const same = { es: 'La balanza tiene el mismo valor a cada lado. Haz lo mismo en ambos lados.', en: 'Both sides of the balance have the same value. Do the same on both sides.' };
  if (aid.task === 'write') return [same, { es: `La igualdad es ${aid.equation}.`, en: `The equation is ${aid.equation}.` }];
  const value = balanceValue(aid);
  const change = aid.a === -1
    ? { es: `Quita ${aid.c} de ambos lados: ${aid.variable} = ${aid.b} − ${aid.c}.`, en: `Take ${aid.c} from both sides: ${aid.variable} = ${aid.b} − ${aid.c}.` }
    : aid.a === 0.25
      ? { es: `Multiplica ambos lados por 4: ${aid.variable} = ${aid.c} × 4.`, en: `Multiply both sides by 4: ${aid.variable} = ${aid.c} × 4.` }
      : { es: `${aid.b >= 0 ? 'Quita' : 'Suma'} ${Math.abs(aid.b)} ${aid.b >= 0 ? 'de' : 'a'} ambos lados: ${aid.a === 1 ? aid.variable : `${aid.a} × ${aid.variable}`} = ${aid.c - aid.b}.`, en: `${aid.b >= 0 ? 'Subtract' : 'Add'} ${Math.abs(aid.b)} on both sides: ${aid.a === 1 ? aid.variable : `${aid.a} × ${aid.variable}`} = ${aid.c - aid.b}.` };
  return [same, ...(aid.b || aid.a === -1 || aid.a === 0.25 ? [change] : []), ...(aid.a > 1 ? [{ es: `Divide ambos lados entre ${aid.a}: ${aid.variable} = ${aid.c - aid.b} ÷ ${aid.a}.`, en: `Divide both sides by ${aid.a}: ${aid.variable} = ${aid.c - aid.b} ÷ ${aid.a}.` }] : []), { es: `${aid.variable} = ${value}. La balanza sigue equilibrada.`, en: `${aid.variable} = ${value}. The balance stays level.` }];
}
export function geometryMeasure(aid: FormulaAid): number | undefined {
  const [length, width, height] = aid.dimensions ?? [];
  if (length === undefined || width === undefined) return undefined;
  if (aid.topic === 'volume') return height === undefined ? undefined : length * width * height;
  return aid.topic === 'perimeter' ? 2 * (length + width) : length * width;
}
export function formulaText(topic: FormulaAid['topic'], lang: 'es' | 'en'): { formula: string; note: string } {
  const labels = {
    es: { area: { formula: 'Área = largo × ancho', note: 'Cuenta lo que cubre la superficie. Se mide en unidades cuadradas: cm² o m².' }, perimeter: { formula: 'Perímetro = 2 × (largo + ancho)', note: 'Recorre todo el borde. Se mide en cm o m.' }, volume: { formula: 'Volumen = largo × ancho × alto', note: 'Cuenta el espacio de dentro. Se mide en unidades cúbicas: cm³ o m³.' } },
    en: { area: { formula: 'Area = length × width', note: 'Count what covers the surface. Use square units: cm² or m².' }, perimeter: { formula: 'Perimeter = 2 × (length + width)', note: 'Go around the whole edge. Use cm or m.' }, volume: { formula: 'Volume = length × width × height', note: 'Count the space inside. Use cubic units: cm³ or m³.' } },
  };
  return labels[lang][topic];
}
