import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';
import type { CountingVisual } from './countingVisual.js';

const cases: Array<[string, CountingVisual, string, number, number, number, number]> = [
  ['cmulu2uo7021b4crhs7370h68', {kind:'combine',a:12,b:15,emoji:'footprint',tenFrames:true}, 'footprint',27,0,2,27],
  ['cmulu2uob021f4crhycc2185x', {kind:'combine',a:24,b:13,emoji:'🍃',tenFrames:true}, 'leaf',37,0,3,37],
  ['cmulu2uok021n4crhemcqs983', {kind:'takeaway',total:47,removed:15,emoji:'🦕',tenFrames:true}, 'dinosaur',47,15,4,32],
  ['cmulu2uow021z4crhus9jgsn4', {kind:'takeaway',total:68,removed:24,emoji:'🦴',tenFrames:true}, 'bone',68,24,6,44],
  ['cmulu2upa022c4crhkpa9gshw', {kind:'takeaway',total:76,removed:32,emoji:'🦕',tenFrames:true}, 'dinosaur',76,32,7,44],
];

describe('Reviewed second-grade dinosaur questions', () => {
  for (const [id,expected,object,total,removed,frames,remaining] of cases) {
    for (const lang of ['es','en'] as const) {
      it(`preserves the exact object, groups, removals and remaining count for ${id} in ${lang}`, () => {
        const src = {es:`/banco-imagenes/2_basico/es/${id}.svg`,en:`/banco-imagenes/2_basico/en/${id}.svg`};
        expect(reviewedIllustration(src)).toEqual(expected);
        const {container} = render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:751},en:{width:640,height:751}},alt:{es:'Dinosaurios',en:'Dinosaurs'}}}
            visual={expected.kind === 'takeaway' ? {kind:'takeaway',total:expected.total,removed:expected.removed,emoji:'counter'} : {kind:'combine',a:expected.a,b:expected.b,emoji:'counter'}} />
        </LangReactContext.Provider>);
        expect(container.querySelectorAll(`img[src*="illustrated-${object}"]`)).toHaveLength(total);
        expect(container.querySelectorAll('.removed')).toHaveLength(removed);
        expect(container.querySelectorAll('img:not(.removed img)')).toHaveLength(remaining);
        expect(container.querySelectorAll('.counting-ten-frame')).toHaveLength(frames);
        for (const frame of container.querySelectorAll('.counting-ten-frame')) expect(frame.querySelectorAll('img')).toHaveLength(10);
        if (expected.kind === 'combine') {
          const groups = container.querySelectorAll('.pictorial-group');
          expect(groups).toHaveLength(2);
          expect(groups[0]?.querySelectorAll('img')).toHaveLength(expected.a);
          expect(groups[1]?.querySelectorAll('img')).toHaveLength(expected.b);
        }
        expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
        expect(reviewedIllustration({...src,es:src.es.replace('2_basico','1_basico')})).toBeNull();
      });
    }
  }
});