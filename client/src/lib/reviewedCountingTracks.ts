import type { JumpsVisual } from '../api/types.js';

/// Pistas revisadas para los ejercicios de conteo: recta con saltos del paso indicado.
/// Clave = id de ejercicio. Datos literales del banco, revisados a mano.
const tracks: Record<string, JumpsVisual> = {
  cmuli7i0600186krhe4akv9gy: { kind: 'saltos', emoji: '🐸', start: 64, legs: [{ step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }], end: 70 },
  cmulib53d0008f4rh411kl72e: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmuli7hyq00096krhia6k9xp6: { kind: 'saltos', emoji: '🐸', start: 2, legs: [{ step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }], end: null },
  cmuli7hz9000j6krh3pxeif9p: { kind: 'saltos', emoji: '🐸', start: 10, legs: [{ step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }], end: null },
  cmuli7i0200136krh244rz5hs: { kind: 'saltos', emoji: '🐸', start: 35, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: 50 },
  cmuli7hzm000t6krhcemg6wul: { kind: 'saltos', emoji: '🐸', start: 20, legs: [{ step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }], end: null },
  cmuli7hzu000y6krhwiqfp5mv: { kind: 'saltos', emoji: '🐸', start: 90, legs: [{ step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }], end: null },
  cmuli7hzh000o6krhz4tw1g90: { kind: 'saltos', emoji: '🐸', start: 47, legs: [{ step: 1, count: 1, back: false }, { step: 1, count: 1, back: false }, { step: 1, count: 1, back: false }], end: null },
  cmulu2thu00vu4crhao27upw9: { kind: 'saltos', emoji: '🐸', start: 5, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: null },
  cmulu2th100uv4crhl4yipvkt: { kind: 'saltos', emoji: '🐸', start: 64, legs: [{ step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }], end: 70 },
  cmulu2thd00va4crhmv54jdxz: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2tg500tw4crh5m58sg6u: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2thp00vp4crh943x00rj: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2tg900u14crhpkbru7dr: { kind: 'saltos', emoji: '🐸', start: 2, legs: [{ step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }], end: null },
  cmulu2tgh00ub4crh5xz28fgt: { kind: 'saltos', emoji: '🐸', start: 10, legs: [{ step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }], end: null },
  cmulu2tgv00uq4crhejlrnzfd: { kind: 'saltos', emoji: '🐸', start: 35, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: 50 },
  cmulu2ti400w44crh2ris1ndc: { kind: 'saltos', emoji: '🐸', start: 20, legs: [{ step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }], end: null },
  cmulu2tgr00ul4crhst9qxelw: { kind: 'saltos', emoji: '🐸', start: 90, legs: [{ step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }], end: null },
  cmulu2tgm00ug4crhlv2mkn98: { kind: 'saltos', emoji: '🐸', start: 47, legs: [{ step: 1, count: 1, back: false }, { step: 1, count: 1, back: false }, { step: 1, count: 1, back: false }], end: null },
  cmulu2tj100x34crh39x7inq7: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2til00wo4crhumhe29hi: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2tk100y74crh7fh6rgw1: { kind: 'saltos', emoji: '🐸', start: 2, legs: [{ step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }, { step: 2, count: 1, back: false }], end: null },
  cmulu2tk500yc4crhxw6oiijk: { kind: 'saltos', emoji: '🐸', start: 10, legs: [{ step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }], end: null },
  cmulu2ti800w94crh3ffy956x: { kind: 'saltos', emoji: '🐸', start: 35, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: 50 },
  cmulu2tja00xd4crhub5mxah3: { kind: 'saltos', emoji: '🐸', start: 20, legs: [{ step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }, { step: 2, count: 1, back: true }], end: null },
  cmulu2tk800yh4crhrldn6o5l: { kind: 'saltos', emoji: '🐸', start: 35, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: 50 },
  cmuli7hz2000e6krhdnkuki9c: { kind: 'saltos', emoji: '🐸', start: 5, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: null },
  cmulu2tgd00u64crhw3shjbqr: { kind: 'saltos', emoji: '🐸', start: 5, legs: [{ step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }, { step: 5, count: 1, back: false }], end: null },
  cmulu2tjv00y24crhqmdnmvq1: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2tkp00z14crhxvqye9yg: { kind: 'saltos', emoji: '🐸', start: 50, legs: [{ step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }, { step: 5, count: 1, back: true }], end: 30 },
  cmulu2thz00vz4crhb9o2dg4u: { kind: 'saltos', emoji: '🐸', start: 10, legs: [{ step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }, { step: 10, count: 1, back: false }], end: null },
  cmulu2tj600x84crhmv0y0eqr: { kind: 'saltos', emoji: '🐸', start: 90, legs: [{ step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }, { step: 10, count: 1, back: true }], end: null },
};

export function reviewedCountingTrack(exerciseId: string | undefined): JumpsVisual | undefined {
  return exerciseId ? tracks[exerciseId] : undefined;
}
