// One SVG, no masks: ring + core + sparkles. The ring group spins; sparkles twinkle (see globals.css).
const sparks: [number, number, number][] = [[-48, -20, 1], [50, -30, 0.8], [34, 46, 1.1], [-36, 40, 0.8], [6, -54, 0.9], [56, 14, 0.7]];
export default function BlackHole({ size = 96 }: { size?: number }) {
  return (<svg data-hole viewBox="-60 -60 120 120" width={size} height={size} aria-hidden className="block overflow-visible">
    <defs>
      <linearGradient id="bh-ring" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="40" y2="0"><stop offset="0" stopColor="#FBE4D8" /><stop offset=".4" stopColor="#DFB6B2" /><stop offset=".72" stopColor="#854F6C" /><stop offset="1" stopColor="#522B5B" /></linearGradient>
      <filter id="bh-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4" /></filter>
    </defs>
    <g className="bh-spin"><circle r="30" fill="none" stroke="url(#bh-ring)" strokeWidth="9" filter="url(#bh-soft)" /></g>
    <circle r="25" fill="none" stroke="#FBE4D8" strokeWidth="1" opacity=".8" />
    <circle r="22" fill="#000" />
    {sparks.map(([x, y, s], i) => (<g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path className="bh-spark" style={{ animationDelay: `${i * 0.45}s` }} fill="#FBE4D8" d="M0-5 L1.2-1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2-1.2Z" /></g>))}
  </svg>);
}
