import { profile as p } from '@/data/profile';
const H = ({ children }: { children: string }) => <h2 className="mb-6 text-xs font-bold uppercase tracking-wider">{children}</h2>;
export default function Certifications() {
  return (<section className="grid gap-16 px-6 py-24 md:grid-cols-3 md:px-12">
    <div data-r className="opacity-0"><H>Certifications</H><ul className="space-y-5">{p.certifications.map(([o, t]) => <li key={t}><span className="block text-xs uppercase tracking-wider text-accent/80">{o}</span><span className="text-xl font-semibold">{t}</span></li>)}</ul></div>
    <div data-r className="opacity-0"><H>Languages</H><ul className="text-xl font-semibold">{p.languages.map(l => <li key={l}>{l}</li>)}</ul></div>
    <div data-r className="opacity-0"><H>Activities</H><ul className="space-y-2 text-xl font-semibold">{p.activities.map(l => <li key={l}>{l}</li>)}</ul></div></section>);
}
