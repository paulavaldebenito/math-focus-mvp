import { describe, expect, it } from 'vitest';
import { reviewedIllustration } from './reviewedIllustrations.js';
const cases: Array<[string, Array<[string, number]>]> = [
  ['cmuli7i9n008v6krhuulyg55v', [["⚽", 6], ["🚲", 5], ["🪁", 4]]],
  ['cmuli7ia3009a6krhmhujw5oa', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmuli7ia8009f6krht1amvnjx', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmulu2ubj01pa4crhzp3twf3l', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmulu2ubn01pf4crh39w5k1i3', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmulu2ubv01pp4crhxw54ca35', [["🐇", 7], ["🐢", 4]]],
  ['cmulu2udj01rn4crhuaj36k8s', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmulu2udn01rs4crh3n0w0j7p', [["🔴", 4], ["🔵", 7], ["🟢", 2]]],
  ['cmulu2ufe01tq4crhcu9qapdl', [["🍩", 3], ["🧁", 5]]],
  ['cmulu2ug301uk4crhf8pe4zw8', [["🐟", 3], ["🐠", 5]]],
  ['cmulu2ugj01v44crh77qskrce', [["🏀", 3], ["🏐", 5]]],
  ['cmulu2ugn01v94crh11tbricn', [["🏀", 5], ["🏐", 8], ["🏓", 4]]],
  ['cmulu2ugu01ve4crhrawgd82z', [["🏀", 5], ["🏐", 8], ["🏓", 4]]],
  ['cmulu2uh101vj4crhchhg5c54', [["🥇", 7], ["🥈", 4]]],
  ['cmulu2uhg01vt4crhy7talnn9', [["🏊", 4], ["🏃", 7], ["🤸", 2]]],
];
describe('Reviewed first-grade emoji pictographs', () => {
 for (const [id, rows] of cases) {
  it(`keeps every row emoji and count for ${id}`, () => {
   const src = { es: `/banco-imagenes/1_basico/es/${id}.svg`, en: `/banco-imagenes/1_basico/en/${id}.svg` };
   const d = reviewedIllustration(src) as { kind: string; unitValue: number; rows: Array<{ emoji: string; count: number }> };
   expect(d.kind).toBe('pictograph');
   expect(d.unitValue).toBe(1);
   expect(d.rows.map(r => [r.emoji, r.count])).toEqual(rows);
   expect(reviewedIllustration({ ...src, en: '/unreviewed.svg' })).toBeNull();
  });
 }
});
