// Abstract visuals made with SVG. They are illustrations, not screenshots. Pass `image` on a project to use a real screenshot instead.
export default function ProjectVisual({ kind }: { kind: 'skillsync' | 'sanket' | 'web' }) {
  const c = { stroke: '#FBE4D8', fill: 'none', strokeWidth: 1, opacity: 0.5 };
  if (kind === 'sanket') return (<svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
    <path d="M20 240 L120 170 L210 190 L300 100 L380 60" {...c} /><path d="M120 170 L170 80 L260 40" {...c} /><path d="M210 190 L280 250 L370 230" {...c} />
    {[[20,240],[120,170],[210,190],[300,100],[380,60],[170,80],[260,40],[280,250],[370,230]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill="#190019" stroke="#FBE4D8" />)}
    <circle cx="300" cy="100" r="9" fill="#DFB6B2" /><circle cx="300" cy="100" r="22" fill="none" stroke="#DFB6B2" opacity=".6" /></svg>);
  if (kind === 'skillsync') return (<svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
    {[0,1,2,3,4].map(i=><line key={i} x1="40" x2="360" y1={60+i*45} y2={60+i*45} {...c} opacity=".25" />)}
    {[[90,2],[160,0],[230,3],[300,1]].map(([x,r],i)=><rect key={i} x={x} y={60+r*45} width="40" height={180-r*45} fill={i===2?'#DFB6B2':'none'} stroke="#FBE4D8" opacity={i===2?1:.5} />)}</svg>);
  return (<svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
    <rect x="50" y="50" width="300" height="200" {...c} /><line x1="50" x2="350" y1="85" y2="85" {...c} /><rect x="70" y="105" width="120" height="125" fill="#DFB6B2" /><line x1="215" x2="330" y1="115" y2="115" {...c} /><line x1="215" x2="310" y1="135" y2="135" {...c} /></svg>);
}
