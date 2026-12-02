import { Suspense, lazy, useState } from 'react';
import { SOLID_FACES, toggleFace, type SolidKind } from '../lib/solids3d.js';
import type { Lang } from '../lib/i18n.js';
import { playClick } from '../lib/sound.js';
import { hasWebGL } from './Fractions3D.js';

const Solid3DScene = lazy(() => import('./Solid3DScene.js'));

const COPY = {
  es: { help: 'Gíralo con el dedo. Toca una cara para pintarla.', faces: 'Caras pintadas', open: 'Abrir la figura', close: 'Armar la figura', reset: 'Borrar', loading: 'Preparando la figura…', name: { cubo: 'Cubo', cilindro: 'Cilindro' }, net: { cubo: 'El cubo se forma con 6 cuadrados.', cilindro: 'El cilindro se forma con 2 círculos y 1 rectángulo.' } },
  en: { help: 'Turn it with your finger. Tap a face to paint it.', faces: 'Painted faces', open: 'Open the shape', close: 'Build the shape', reset: 'Clear', loading: 'Getting the shape ready…', name: { cubo: 'Cube', cilindro: 'Cylinder' }, net: { cubo: 'A cube is made of 6 squares.', cilindro: 'A cylinder is made of 2 circles and 1 rectangle.' } },
};

/** Red plana dibujada a mano: 6 cuadrados en cruz para el cubo; 2 círculos y 1 rectángulo para el cilindro. */
function NetView({ kind }: { kind: SolidKind }) {
  const s = { fill: '#A3D9C0', stroke: '#2F3A40', strokeWidth: 2, strokeLinejoin: 'round' as const };
  if (kind === 'cubo') {
    const cells = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    return <svg className="solid3d-net" viewBox="-5 -5 210 160" aria-hidden="true">{cells.map(([x, y], i) => <rect key={i} x={x! * 50} y={y! * 50} width="50" height="50" {...s} />)}</svg>;
  }
  return <svg className="solid3d-net" viewBox="-5 -5 210 190" aria-hidden="true"><circle cx="100" cy="28" r="28" {...s} /><rect x="13" y="58" width="174" height="64" {...s} /><circle cx="100" cy="152" r="28" {...s} /></svg>;
}

export function Solid3D({ kind, lang }: { kind: SolidKind; lang: Lang }) {
  const c = COPY[lang];
  const [touched, setTouched] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const [webgl] = useState(hasWebGL);
  const touch = (f: number) => { playClick(); setTouched((t) => toggleFace(t, f)); };
  return (
    <figure className="solid3d" aria-label={c.name[kind]}>
      {open || !webgl ? <><NetView kind={kind} /><p className="solid3d-net-label">{c.net[kind]}</p></> : (
        <Suspense fallback={<p className="hint-text">{c.loading}</p>}>
          <Solid3DScene kind={kind} touched={touched} open={open} onTouch={touch} />
        </Suspense>
      )}
      {webgl && !open ? <figcaption className="hint-text">{c.help}</figcaption> : null}
      {webgl && !open ? <p className="solid3d-count" aria-live="polite">{c.faces}: <b>{touched.length}</b> / {SOLID_FACES[kind]}</p> : null}
      <div className="solid3d-controls">
        {webgl ? <button type="button" className="btn-secondary" onClick={() => { playClick(); setOpen((o) => !o); }}>{open ? c.close : c.open}</button> : null}
        {webgl && !open && touched.length ? <button type="button" className="btn-secondary" onClick={() => setTouched([])}>{c.reset}</button> : null}
      </div>
    </figure>
  );
}
