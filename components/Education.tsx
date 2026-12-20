import { profile } from '@/data/profile';
export default function Education() {
  const e = profile.education;
  return (<section id="education" className="grid gap-12 border-t border-ink/30 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
    <h2 data-r className="text-xs font-bold uppercase tracking-wider opacity-0 md:col-span-3">Education</h2>
    <div className="md:col-span-5"><p data-r className="display text-6xl text-accent opacity-0 md:text-8xl">{e.school}</p>
      <p data-r className="mt-6 text-lg font-semibold opacity-0">{e.degree}</p><p data-r className="text-ink/70 opacity-0">Specialization: {e.specialization} · {e.place}</p>
      <p data-r className="mt-6 text-sm opacity-0">{e.period} · {e.year} · CGPA {e.cgpa}</p></div>
    <ul data-r className="text-xl font-semibold opacity-0 md:col-span-3 md:col-start-10">{e.coursework.map(c => <li key={c} className="border-b border-ink/20 py-2">{c}</li>)}</ul></section>);
}
