import { describe, expect, it } from 'vitest';
import { grade1 } from '../../grade1.js';
import { grade2 } from '../../grade2.js';
import { idKey, loadFixedIds } from '../../ids/ids.js';
import { loadPromptEdits } from '../applyPromptEdits.js';

describe('31 reviewed replacements for generic dots', () => {
  const ids = loadFixedIds();
  const edits = new Map(loadPromptEdits().map(e => [e.exerciseId, e]));
  const originals = [...grade1({}), ...grade2({})].flatMap(b => b.exercises
    .filter(e => (e.visual as { emoji?: string } | null)?.emoji === '🔵')
    .map(e => ({ exercise: e, grade: b.skill.grade, id: ids.get(idKey(b.skill.grade, b.skill.name, e.prompt))?.id })));

  it('covers exactly the 31 legacy dot exercises with existing artwork', () => {
    expect(originals).toHaveLength(31);
    for (const row of originals) {
      const edit = row.id ? edits.get(row.id) : undefined;
      expect(edit?.visual?.['emoji'], row.id).toBeDefined();
      expect(['🍎', '🍪', '✏️', '🥚'], row.id).toContain(edit?.visual?.['emoji']);
      expect(edit?.options, row.id).toBeUndefined();
    }
  });

  it('preserves all operands and operation types without altering option ids', () => {
    for (const row of originals) {
      const edit = row.id ? edits.get(row.id) : undefined;
      const old = row.exercise.visual as Record<string, unknown>;
      const next = edit?.visual;
      expect(next?.['kind'], row.id).toBe(old['kind']);
      for (const key of ['a', 'b', 'total', 'removed']) {
        expect(next?.[key], `${row.id}: ${key}`).toEqual(old[key]);
      }
      expect(edit?.options, row.id).toBeUndefined();
    }
  });

  it('uses ten real objects per frame only for reviewed no-regrouping larger questions', () => {
    for (const row of originals) {
      const next = row.id ? edits.get(row.id)?.visual : undefined;
      expect(next?.['tenFrames'] === true, row.id).toBe(row.grade === 2);
      if (row.grade !== 2 || next?.['kind'] !== 'takeaway') continue;
      const total = next['total'] as number;
      const removed = next['removed'] as number;
      expect(total % 10, row.id).toBeGreaterThanOrEqual(removed % 10);
    }
  });
});