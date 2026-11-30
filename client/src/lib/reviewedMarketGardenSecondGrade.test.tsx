import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';
import type { CountingVisual } from './countingVisual.js';

const cases: Array<[string, CountingVisual, string, number, number, number, number]> = [
  ['cmulu2upu022x4crhwv4dmj6o', {kind:'takeaway',total:35,removed:12,emoji:'🍪',tenFrames:true}, 'cookie',35,12,3,23],
  ['cmulu2uqi023h4crhuh2l08c3', {kind:'takeaway',total:56,removed:23,emoji:'🍩',tenFrames:true}, 'donut',56,23,5,33],
  ['cmulu2uqm023l4crh58sr5bet', {kind:'combine',a:45,b:20,emoji:'🍪',tenFrames:true}, 'cookie',65,0,6,65],
  ['cmulu2uqq023q4crhp4lv55fp', {kind:'takeaway',total:76,removed:32,emoji:'🧁',tenFrames:true}, 'cupcake',76,32,7,44],
  ['cmulu2urh024f4crh2pgcu2m8', {kind:'takeaway',total:47,removed:15,emoji:'seed',tenFrames:true}, 'seed',47,15,4,32],
  ['cmulu2us4024z4crhn1jedd66', {kind:'combine',a:45,b:20,emoji:'seed',tenFrames:true}, 'seed',65,0,6,65],
];

describe('Reviewed second-grade fair and garden questions', () => {
  for (const [id,expected,object,total,removed,frames,remaining] of cases) {
    for (const lang of ['es','en'] as const) {
      it(`preserves the exact object, groups, removals and remaining count for ${id} in ${lang}`, () => {
        const src = {es:`/banco-imagenes/2_basico/es/${id}.svg`,en:`/banco-imagenes/2_basico/en/${id}.svg`};
        expect(reviewedIllustration(src)).toEqual(expected);
        const {container} = render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:751},en:{width:640,height:751}},alt:{es:'Feria y huerto',en:'Fair and garden'}}}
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