import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';
import type { CountingVisual } from './countingVisual.js';

const cases: Array<[string, CountingVisual, string, number, number, number, number]> = [
  ['cmtsx18pd006wftrhh0zkg3dx', {kind:'takeaway',total:35,removed:12,emoji:'⚽',tenFrames:true}, 'football',35,12,3,23],
  ['cmulu2ujr01wx4crheqppgge6', {kind:'takeaway',total:47,removed:15,emoji:'⚽',tenFrames:true}, 'football',47,15,4,32],
  ['cmulu2uk501x94crhljimequt', {kind:'takeaway',total:68,removed:24,emoji:'👕',tenFrames:true}, 'jersey',68,24,6,44],
  ['cmulu2ukf01xh4crhuzz9ej1a', {kind:'combine',a:45,b:20,emoji:'player-card',tenFrames:true}, 'player-card',65,0,6,65],
  ['cmulu2uni020j4crhfwc9h2oe', {kind:'combine',a:12,b:15,emoji:'🪙',tenFrames:true}, 'coin',27,0,2,27],
  ['cmulu2unq020r4crhgvxo89ko', {kind:'combine',a:45,b:20,emoji:'💎',tenFrames:true}, 'gem',65,0,6,65],
  ['cmulu2uny02114crhake6ve6w', {kind:'combine',a:45,b:20,emoji:'⭐',tenFrames:true}, 'star',65,0,6,65],
];

describe('Reviewed second-grade sports and game objects', () => {
  for (const [id,expected,object,total,removed,frames,remaining] of cases) {
    for (const lang of ['es','en'] as const) {
      it(`preserves the exact object, groups, removals and remaining count for ${id} in ${lang}`, () => {
        const src = {es:`/banco-imagenes/2_basico/es/${id}.svg`,en:`/banco-imagenes/2_basico/en/${id}.svg`};
        expect(reviewedIllustration(src)).toEqual(expected);
        const {container} = render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:751},en:{width:640,height:751}},alt:{es:'Deporte y objetos de juego',en:'Sports and game objects'}}}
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