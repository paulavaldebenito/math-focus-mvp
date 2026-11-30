export interface ReviewedClockDescriptor { kind: 'digital-clock'; hours: number; minutes: number }

/** Times copied literally from both localized bank SVGs (2.º básico). */
export const reviewedClocksSecondGrade: Record<string, ReviewedClockDescriptor> = {
  cmuli7ij600gd6krhsakkxsqh: { kind: 'digital-clock', hours: 4, minutes: 0 },
  cmuli7ijb00gi6krh1mvywprk: { kind: 'digital-clock', hours: 7, minutes: 30 },
  cmuli7ijo00gx6krhc2uwb34v: { kind: 'digital-clock', hours: 11, minutes: 30 },
  cmulu2vg002s94crhghxhnppk: { kind: 'digital-clock', hours: 11, minutes: 30 },
  cmulu2vgy02t84crhkewu0ae2: { kind: 'digital-clock', hours: 11, minutes: 30 },
  cmulu2vhl02tx4crhg8qrtx6a: { kind: 'digital-clock', hours: 11, minutes: 30 },
  cmulu2vir02vb4crhf9gfeaan: { kind: 'digital-clock', hours: 4, minutes: 0 },
  cmulu2viw02vg4crhn0cjt15r: { kind: 'digital-clock', hours: 7, minutes: 30 },
  cmulu2vj002vl4crhebw5ycuf: { kind: 'digital-clock', hours: 11, minutes: 30 },
};

export function isValidClock(d: ReviewedClockDescriptor): boolean {
  return Number.isInteger(d.hours) && Number.isInteger(d.minutes) && d.hours >= 1 && d.hours <= 12 && d.minutes >= 0 && d.minutes < 60;
}

export function formatClock(d: ReviewedClockDescriptor): string {
  return `${d.hours}:${String(d.minutes).padStart(2, '0')}`;
}

export function reviewedClock(src: Record<'es' | 'en', string>): ReviewedClockDescriptor | null {
  for (const [id, d] of Object.entries(reviewedClocksSecondGrade)) {
    if ((['es', 'en'] as const).every(lang => src[lang] === `/banco-imagenes/2_basico/${lang}/${id}.svg`)) return isValidClock(d) ? d : null;
  }
  return null;
}
