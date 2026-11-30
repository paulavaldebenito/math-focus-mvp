import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';
import type { CountingVisual } from './countingVisual.js';

const cases: Array<[string, string, CountingVisual, Array<[string, number]>, number, number]> = [
  ['1_basico', 'cmtsx18lf0045ftrhreap0fi9', {kind:'combine',a:6,b:7,groupEmojis:{a:'🐑',b:'🐄'}}, [['sheep',6],['cow',7]], 0, 0],
  ['1_basico', 'cmtsx18lq004fftrh3rsle66a', {kind:'combine',a:9,b:9,groupEmojis:{a:'🐔',b:'🦆'}}, [['hen',9],['duck',9]], 0, 0],
  ['1_basico', 'cmulu2sml003p4crhminnzi8m', {kind:'combine',a:3,b:4,emoji:'condor'}, [['condor',7]], 0, 0],
  ['1_basico', 'cmulu2snh004o4crh1kvmsskb', {kind:'combine',a:8,b:9,emoji:'pudu'}, [['pudu',17]], 0, 0],
  ['2_basico', 'cmulu2ukn01xr4crh6mw3pnfq', {kind:'combine',a:12,b:15,groupEmojis:{a:'🐔',b:'🦆'},tenFrames:true}, [['hen',12],['duck',15]], 0, 2],
  ['2_basico', 'cmulu2ukz01y34crhzibuoyaf', {kind:'takeaway',total:47,removed:15,emoji:'🦆',tenFrames:true}, [['duck',47]], 15, 4],
  ['2_basico', 'cmulu2ul201y74crheel8a85z', {kind:'combine',a:23,b:15,emoji:'🐄',tenFrames:true}, [['cow',38]], 0, 3],
  ['2_basico', 'cmulu2ulc01yf4crhuvy0gzvp', {kind:'takeaway',total:68,removed:24,emoji:'🐑',tenFrames:true}, [['sheep',68]], 24, 6],
  ['2_basico', 'cmulu2urq024n4crhqrqi5y58', {kind:'combine',a:34,b:25,groupEmojis:{a:'🦆',b:'seagull'},tenFrames:true}, [['duck',34],['seagull',25]], 0, 5],
];
describe('Reviewed farm and Chilean fauna quantities', () => {
  for (const [grade,id,expected,objects,removed,frames] of cases) {
    for (const lang of ['es','en'] as const) {
      it(`keeps exact objects, quantities and removals for ${id} in ${lang}`, () => {
        const src={es:`/banco-imagenes/${grade}/es/${id}.svg`,en:`/banco-imagenes/${grade}/en/${id}.svg`};
        expect(reviewedIllustration(src)).toEqual(expected);
        const {container}=render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:588},en:{width:640,height:588}},alt:{es:'Animales',en:'Animals'}}}
            {...(expected.tenFrames || expected.groupEmojis ? {visual: expected.kind==='takeaway' ? {kind:'takeaway' as const,total:expected.total,removed:expected.removed,emoji:'counter'} : {kind:'combine' as const,a:expected.a,b:expected.b,emoji:'counter'}} : {})} />
        </LangReactContext.Provider>);
        for (const [object,count] of objects) expect(container.querySelectorAll(`img[src*="illustrated-${object}"]`)).toHaveLength(count);
        expect(container.querySelectorAll('.removed')).toHaveLength(removed);
        expect(container.querySelectorAll('.counting-ten-frame')).toHaveLength(frames);
        for (const frame of container.querySelectorAll('.counting-ten-frame')) expect(frame.querySelectorAll('img')).toHaveLength(10);
        expect(container.querySelectorAll('img:not(.removed img)')).toHaveLength(objects.reduce((n,[,count])=>n+count,0)-removed);
        expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
      });
    }
  }
});