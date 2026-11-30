import { formatClock, type ReviewedClockDescriptor } from '../lib/reviewedClocks.js';

export function ReviewedClock({ clock, lang }: { clock: ReviewedClockDescriptor; lang: 'es' | 'en' }) {
  const time = formatClock(clock);
  const label = lang === 'es' ? `Reloj digital que marca ${time}` : `Digital clock showing ${time}`;
  return <figure className="reviewed-clock" role="img" aria-label={label}>
    <div className="reviewed-clock-body" aria-hidden="true">
      <span className="reviewed-clock-screen" data-testid="reviewed-clock-time">{time}</span>
    </div>
  </figure>;
}
