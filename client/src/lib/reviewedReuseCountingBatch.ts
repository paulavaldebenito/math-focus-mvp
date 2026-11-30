import type { CountingVisual } from './countingVisual.js';

/** Second-grade totals read from both localized SVGs; removed amounts identical in both prompts. */
export const reviewedReuseCountingSecondGrade: Record<string, CountingVisual> = {
  cmtsx18qd007oftrh9j9dei88: { kind: 'takeaway', total: 88, removed: 45, emoji: 'bird', tenFrames: true },
  cmulu2ulw01z14crh5toxan66: { kind: 'takeaway', total: 88, removed: 45, emoji: 'pigeon', tenFrames: true },
  cmulu2uof021j4crh4p94a0p7: { kind: 'takeaway', total: 35, removed: 12, emoji: '🥚', tenFrames: true },
  cmulu2up002234crhgvs5avbt: { kind: 'takeaway', total: 56, removed: 23, emoji: '🥚', tenFrames: true },
  cmulu2upi022l4crhefdiajbn: { kind: 'takeaway', total: 88, removed: 45, emoji: '🥚', tenFrames: true },
  cmulu2uqd023d4crh1szhhe1l: { kind: 'takeaway', total: 68, removed: 24, emoji: '🥚', tenFrames: true },
  cmulu2ure024b4crhfvuv151n: { kind: 'takeaway', total: 35, removed: 12, emoji: 'rowboat', tenFrames: true },
  cmulu2ulk01yn4crh5quh7qf0: { kind: 'combine', a: 45, b: 20, emoji: 'chick', tenFrames: true },
  cmulu2uoo021r4crh5wbtug19: { kind: 'combine', a: 23, b: 15, emoji: 'fossil', tenFrames: true },
  cmulu2uot021v4crhrb4qe5id: { kind: 'combine', a: 34, b: 25, emoji: '🦕', tenFrames: true },
  cmulu2upf022h4crhgn4ld329: { kind: 'combine', a: 63, b: 26, emoji: 'fossil', tenFrames: true },
  cmulu2uqu023v4crhpamxpxu8: { kind: 'combine', a: 63, b: 26, emoji: '🍰', tenFrames: true },
};

/** First-grade totals and crossed-out marks counted in both localized SVGs. */
export const reviewedReuseCountingFirstGrade: Record<string, CountingVisual> = {
  cmtsx18lj004aftrh2b0tlh6q: { kind: 'takeaway', total: 14, removed: 6, emoji: 'bird' },
  cmulu2sji000i4crhywyvwlvj: { kind: 'combine', a: 5, b: 5, emoji: 'person' },
  cmulu2sl100214crhtqh2toqn: { kind: 'takeaway', total: 20, removed: 8, emoji: 'person' },
  cmulu2slg002g4crhkrm3b2pw: { kind: 'takeaway', total: 19, removed: 12, emoji: 'person' },
  cmulu2spc006r4crh7ta608q2: { kind: 'takeaway', total: 12, removed: 5, emoji: 'person' },
  cmulu2sv900cl4crhgv4dnlol: { kind: 'takeaway', total: 20, removed: 20, emoji: 'fossil' },
};
