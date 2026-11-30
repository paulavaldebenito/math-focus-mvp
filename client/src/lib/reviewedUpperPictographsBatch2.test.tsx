import { describe, expect, it } from 'vitest';
import { reviewedIllustration } from './reviewedIllustrations.js';

// Counts and scales read from each question text and both bank SVGs.
const cases = [{"id": "cmulu2vo8030b4crhat63yjvm", "grade": "2_basico", "unit": 5, "counts": [3]}, {"id": "cmulu2vod030g4crh5hxkcxez", "grade": "2_basico", "unit": 10, "counts": [4]}, {"id": "cmulu2vox03104crhw7z4dr75", "grade": "2_basico", "unit": 5, "counts": [4, 6]}, {"id": "cmulu2vsm03564crhyx3707n5", "grade": "2_basico", "unit": 5, "counts": [4, 6]}, {"id": "cmulu2vtt036k4crhymo6ws8o", "grade": "2_basico", "unit": 1, "counts": [5]}, {"id": "cmulu2vuk03744crhw2i4e6rf", "grade": "2_basico", "unit": 10, "counts": [4]}, {"id": "cmulu2vv6037o4crhe7d43buf", "grade": "2_basico", "unit": 5, "counts": [4, 6]}, {"id": "cmuli7ixx00vn6krhh0au2498", "grade": "3_basico", "unit": 2, "counts": [4]}, {"id": "cmuli7iyt00wh6krh25euztl0", "grade": "3_basico", "unit": 3, "counts": [2, 4, 3]}, {"id": "cmulu2x6y04hx4crh0ry6bxjr", "grade": "3_basico", "unit": 2, "counts": [4]}, {"id": "cmulu2x7k04im4crhykux8f8g", "grade": "3_basico", "unit": 3, "counts": [2, 4, 3]}, {"id": "cmulu2xbq04ms4crhwutww07h", "grade": "3_basico", "unit": 5, "counts": [3, 5]}, {"id": "cmulu2xc304n74crhng12ie6w", "grade": "3_basico", "unit": 2, "counts": [4]}, {"id": "cmuli7j82016f6krhczkg6hd8", "grade": "4_basico", "unit": 10, "counts": [2.5]}, {"id": "cmulu2yaa05ke4crhmbv4ixq9", "grade": "4_basico", "unit": 10, "counts": [2.5]}, {"id": "cmulu2ybi05ls4crh03hdfnvi", "grade": "4_basico", "unit": 10, "counts": [2.5]}, {"id": "cmulu2ybq05m24crhfp6f9jol", "grade": "4_basico", "unit": 6, "counts": [3, 5]}, {"id": "cmulu2ycs05n64crhzm05ignl", "grade": "4_basico", "unit": 10, "counts": [2.5]}, {"id": "cmulu2yd405ng4crh1f2ym01b", "grade": "4_basico", "unit": 6, "counts": [3, 5]}, {"id": "cmulu2ye505ok4crh463nbq0q", "grade": "4_basico", "unit": 6, "counts": [3, 5]}] as const;

describe('Reviewed upper-grade pictographs, batch 2', () => {
  for (const item of cases) {
    it(`keeps counts, half pictures and scale for ${item.id}`, () => {
      const src = {es: `/banco-imagenes/${item.grade}/es/${item.id}.svg`, en: `/banco-imagenes/${item.grade}/en/${item.id}.svg`};
      const d = reviewedIllustration(src);
      if (!d || d.kind !== 'pictograph' || !('unitValue' in d)) throw new Error('missing pictograph');
      expect(d.unitValue).toBe(item.unit);
      expect(d.rows.map(r => r.count)).toEqual(item.counts);
      expect(d.rows.every(r => r.emoji !== 'counter')).toBe(true);
      expect(reviewedIllustration({...src, en: '/unreviewed.svg'})).toBeNull();
    });
  }
});
