import { describe, expect, it } from 'vitest';
import { chooseGameCheckpoint, isGameDue } from './practiceGameSchedule.js';

describe('Short games randomly between reinforcement questions', () => {
  it('varies the moment between questions 2, 3 and 4 of six', () => {
    expect([0, .5, .999].map(draw => chooseGameCheckpoint(6, () => draw))).toEqual([2, 3, 4]);
  });
  it('never shows a game beside the first question or at the end', () => {
    expect(isGameDue(1, 2, false, 6)).toBe(false);
    expect(isGameDue(6, 2, false, 6)).toBe(false);
  });
  it('shows only one scheduled game and can defer it after a needed pause', () => {
    expect(isGameDue(2, 3, false, 6)).toBe(false);
    expect(isGameDue(4, 3, false, 6)).toBe(true);
    expect(isGameDue(4, 3, true, 6)).toBe(false);
  });
});
