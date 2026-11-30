import type { CountingVisual } from './countingVisual.js';

/** Second-grade quantities checked against both localized originals. */
export const reviewedFarmCounting: Record<string, CountingVisual> = {
  cmulu2ukn01xr4crh6mw3pnfq: { kind: 'combine', a: 12, b: 15, groupEmojis: { a: '🐔', b: '🦆' }, tenFrames: true },
  cmulu2ukz01y34crhzibuoyaf: { kind: 'takeaway', total: 47, removed: 15, emoji: '🦆', tenFrames: true },
  cmulu2ul201y74crheel8a85z: { kind: 'combine', a: 23, b: 15, emoji: '🐄', tenFrames: true },
  cmulu2ulc01yf4crhuvy0gzvp: { kind: 'takeaway', total: 68, removed: 24, emoji: '🐑', tenFrames: true },
  cmulu2urq024n4crhqrqi5y58: { kind: 'combine', a: 34, b: 25, groupEmojis: { a: '🦆', b: 'seagull' }, tenFrames: true },
};