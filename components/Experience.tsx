import { profile } from '@/data/profile';
import SplitText from './SplitText';
export default function Experience() {
  return (<section id="experience" className="px-6 py-32 md:px-12 md:py-48">
    <h2 data-split className="display mb-20 text-accent text-[22vw] md:text-[14vw]"><SplitText text="Experience" /></h2>
    <ol className="ml-2 border-l border-ink/30 md:ml-[25%]">{profile.experience.map(e => (<li key={e.org} className="relative py-6 pl-8 md:pl-12">
      <span className="absolute -left-[5px] top-[2.1rem] h-2.5 w-2.5 rounded-full bg-accent" />
      <h3 data-r className="max-w-2xl text-3xl font-semibold opacity-0 md:text-5xl">{e.role}</h3><p data-r className="mt-2 opacity-0">{e.org}</p>
      <ul className="mt-8 max-w-xl space-y-4">{e.points.map(t => <li key={t} data-r className="border-t border-ink/20 pt-3 opacity-0">{t}</li>)}</ul></li>))}</ol></section>);
}
