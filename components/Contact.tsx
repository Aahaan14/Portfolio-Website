import { profile as p } from '@/data/profile';
import SplitText from './SplitText';
import MagneticButton from './MagneticButton';
const rows = [['Email', p.email, 'mailto:' + p.email], ['GitHub', 'github.com/Aahaan14', p.github], ['LinkedIn', 'linkedin.com/in/aahaan-singh-7b070138', p.linkedin], ['Phone', p.phone, 'tel:+91' + p.phone], ['Location', p.location, '']];
export default function Contact() {
  return (<section id="contact" className="px-6 py-32 text-bone md:px-12 md:py-48">
    <h2 data-split className="display text-[26vw] md:text-[17vw]"><span className="block"><SplitText text="Let’s build" /></span><span className="block"><SplitText text="something." /></span></h2>
    <div className="mt-20 grid gap-12 md:grid-cols-2 md:items-end">
      <dl>{rows.map(([k, v, h]) => (<div key={k} data-r className="grid grid-cols-[6rem_1fr] gap-4 border-t border-bone/20 py-3 opacity-0"><dt className="text-xs uppercase tracking-wider text-bone/60">{k}</dt>
        <dd className="break-all font-semibold">{h ? <a href={h} className="underline-offset-4 hover:underline">{v}</a> : v}</dd></div>))}</dl>
      <div data-r className="opacity-0 md:text-right"><MagneticButton href={'mailto:' + p.email} className="rounded-full bg-accent px-10 py-6 text-lg font-bold text-night">Contact me</MagneticButton></div></div></section>);
}
