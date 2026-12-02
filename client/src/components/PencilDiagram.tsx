import { useId, type ReactNode } from 'react';

/** Pencil grain affects the drawing only; vertices, labels and counts stay unchanged. */
export function PencilDiagram({ children, viewBox, className }: { children: ReactNode; viewBox: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  return <svg viewBox={viewBox} className={className} aria-hidden="true">
    <defs><filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" seed="7" result="grain" />
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .15 .15 .15 0 .55" result="pencilAlpha" />
      <feComposite in="SourceGraphic" in2="pencilAlpha" operator="in" />
    </filter></defs>
    <g filter={`url(#${id})`}>{children}</g>
  </svg>;
}