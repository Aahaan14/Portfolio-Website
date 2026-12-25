import { profile } from '@/data/profile';
import Decode from './Decode';
import SplitText from './SplitText';
const meta = [['Focus', 'AI / ML, Web development'], ['Education', 'B.Tech CSE, AI & Machine Learning'], ['Currently', '2nd year']];
export default function About() {
  return (<section id="about" className="px-6 py-32 md:px-12 md:py-48">
    <h2 data-split className="display mb-16 text-accent text-[7.2vw]"><SplitText text="About" /></h2>
    <div className="grid gap-16 md:grid-cols-12"><Decode text={profile.about} className="text-2xl font-semibold leading-[1.15] md:col-span-8 md:col-start-5 md:text-4xl" />
      <dl className="grid grid-cols-2 gap-8 md:col-span-8 md:col-start-5 md:grid-cols-3">{meta.map(([k, v]) => (<div key={k} data-r className="opacity-0"><dt className="text-xs text-accent/80">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>))}</dl></div></section>);
}
