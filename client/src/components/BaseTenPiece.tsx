/** Reusable, count-exact artwork: a cube, a ten rod, a hundred flat or a thousand cube. */
export function BaseTenPiece({ value }: { value: 1 | 10 | 100 | 1000 }) {
  if (value === 1000) {
    return <svg className="base-ten-art" viewBox="0 0 64 72" aria-hidden="true">
      <path className="base-ten-face base-ten-top" d="M3 20 25 3 61 14 39 31Z" /><path className="base-ten-face base-ten-front" d="M3 20 39 31 39 68 3 57Z" /><path className="base-ten-face base-ten-side" d="M39 31 61 14 61 51 39 68Z" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        return <g key={i} className="base-ten-grid">
          <path d={`M${3 + 36*t} ${20 + 11*t}l22 -17 M${3 + 22*t} ${20 - 17*t}l36 11 M${3 + 36*t} ${20 + 11*t}v37 M3 ${20 + 37*t}l36 11 M${39 + 22*t} ${31 - 17*t}v37 M39 ${31 + 37*t}l22 -17`} />
        </g>;
      })}
    </svg>;
  }
  const width = value === 10 ? 10 : value === 1 ? 10 : 100;
  const height = value === 1 ? 10 : 100;
  return <svg className="base-ten-art" viewBox={`0 0 ${width + 2} ${height + 2}`} aria-hidden="true">
    <rect className="base-ten-face" x="1" y="1" width={width} height={height} rx="1" />
    {value !== 1 && Array.from({ length: 9 }, (_, i) => <g key={i} className="base-ten-grid">
      <path d={`M1 ${(i+1)*10+1}h${width}`} />
      {value === 100 && <path d={`M${(i+1)*10+1} 1v100`} />}
    </g>)}
  </svg>;
}