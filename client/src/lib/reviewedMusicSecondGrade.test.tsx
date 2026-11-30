import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';
import type { CountingVisual } from './countingVisual.js';

const cases: Array<[string, CountingVisual, string, string, number, number, number]> = [
  ['cmulu2um101z54crhdwib6005',{kind:'combine',a:12,b:15,groupEmojis:{a:'🥁',b:'🪈'},tenFrames:true},'drum','flute',12,15,2],
  ['cmulu2umo01zp4crhiakthpo2',{kind:'combine',a:34,b:25,emoji:'🪈',tenFrames:true},'flute','flute',34,25,5],
  ['cmulu2un002014crhzeo16sqe',{kind:'combine',a:45,b:20,emoji:'🎵',tenFrames:true},'note','note',45,20,6],
];
describe('Reviewed second-grade music groups', () => {
  for (const [id,expected,objectA,objectB,a,b,frames] of cases) {
    for (const lang of ['es','en'] as const) {
      it(`preserves each operand's object and exact quantity for ${id} in ${lang}`, () => {
        const src={es:`/banco-imagenes/2_basico/es/${id}.svg`,en:`/banco-imagenes/2_basico/en/${id}.svg`};
        expect(reviewedIllustration(src)).toEqual(expected);
        const {container}=render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:751},en:{width:640,height:751}},alt:{es:'Música',en:'Music'}}}
            visual={{kind:'combine',a,b,emoji:'counter'}} />
        </LangReactContext.Provider>);
        const groups=container.querySelectorAll('.pictorial-group');
        expect(groups).toHaveLength(2);
        expect(groups[0]?.querySelectorAll(`img[src*="illustrated-${objectA}"]`)).toHaveLength(a);
        expect(groups[1]?.querySelectorAll(`img[src*="illustrated-${objectB}"]`)).toHaveLength(b);
        expect(container.querySelectorAll('.illustrated-object')).toHaveLength(a+b);
        expect(container.querySelectorAll('.counting-ten-frame')).toHaveLength(frames);
        for (const frame of container.querySelectorAll('.counting-ten-frame')) expect(frame.querySelectorAll('img')).toHaveLength(10);
        expect(container.querySelectorAll('.removed')).toHaveLength(0);
        expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
        expect(reviewedIllustration({...src,es:src.es.replace('2_basico','1_basico')})).toBeNull();
      });
    }
  }
});