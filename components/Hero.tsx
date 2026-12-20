'use client';
import { useEffect, useRef } from 'react';
import { onStage, revealChars, fadeUp } from '@/lib/animations';
import { createSpace } from '@/lib/space';
import SplitText from './SplitText';
const A = '/assets/space/';
const V = '#2B124C'; // visor colour = where the portfolio theme begins
const BG = 'radial-gradient(ellipse 60% 55% at 78% 22%, rgba(133,79,108,.5), transparent 70%), radial-gradient(ellipse 50% 60% at 15% 85%, rgba(82,43,91,.75), transparent 70%), linear-gradient(165deg,#2B124C 0%,#190019 100%)';
const objs = [
  { src: 'moon', cls: 'left-[6%] top-[52%] w-[24vmin]', depth: 0.5, rot: -6 },
  { src: 'saturn', cls: 'right-[8%] top-[9%] w-[32vmin]', depth: 0.6, rot: -12 },
  { src: 'telescope', cls: 'bottom-[2%] right-[3%] w-[20vmin] max-md:w-[24vmin]', depth: 0.6, rot: 4 },
  { src: 'planet-small', cls: 'left-[44%] top-[8%] w-[9vmin]', depth: 0.3, rot: 0 },
];
const clips = ['polygon(10% 30%,45% 2%,85% 18%,98% 60%,70% 96%,25% 88%,2% 60%)', 'polygon(20% 5%,70% 0,100% 40%,80% 90%,35% 100%,0 55%)', 'polygon(5% 40%,35% 8%,80% 12%,95% 55%,60% 95%,20% 80%)', 'polygon(30% 0,92% 25%,100% 70%,55% 100%,8% 75%,0 25%)'];
const Rock = ({ i }: { i: number }) => <div data-rock data-depth={i < 5 ? 0.2 + i * 0.07 : 0.62 + (i - 5) * 0.14} className="absolute left-0 top-0 opacity-0 will-change-transform" style={{ backgroundImage: `url(${A}rock.webp)`, backgroundSize: '260%', backgroundPosition: `${i * 23 % 100}% ${i * 41 % 100}%`, clipPath: clips[i % 4] }} />;
export default function Hero() {
  const wrap = useRef<HTMLElement>(null), root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const off = onStage('hero', () => { revealChars(root.current!.querySelector('h1')!); fadeUp(root.current!.querySelectorAll('[data-fade]'), 500); });
    const dispose = createSpace(wrap.current!, root.current!);
    return () => { off(); dispose(); };
  }, []);
  return (<section id="top" ref={wrap} className="relative h-[420vh] max-md:h-[300vh] motion-reduce:h-screen">
    <div ref={root} className="sticky top-0 h-screen overflow-hidden text-paper" style={{ background: BG }}>
      <div data-arrive className="absolute inset-0">
        <div data-scene className="absolute inset-0 origin-center will-change-transform" aria-hidden>
          <svg data-obj data-depth="0.12" data-react="0" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute overflow-visible -left-[8%] bottom-[-12%] h-[70%] w-[62%] will-change-transform"><path data-blob d="M4 100 C0 62 18 38 42 46 C66 54 74 28 92 44 C108 60 104 88 96 100Z" fill="#12000f" /></svg>
          <svg data-obj data-depth="0.2" data-react="0" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute overflow-visible -right-[6%] -top-[10%] h-[62%] w-[40%] will-change-transform"><path data-blob d="M10 40 C4 12 36 0 60 6 C88 12 104 30 94 58 C84 86 48 96 28 80 C14 70 12 54 10 40Z" fill="#12000f" /></svg>
          <svg data-obj data-depth="0.25" data-react="0" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute overflow-visible left-[3%] top-[18%] h-[26%] w-[16%] will-change-transform"><path data-blob d="M20 20 C40 0 78 10 86 40 C94 72 54 98 28 80 C6 64 6 36 20 20Z" fill="#12000f" /></svg>
          <canvas data-trail aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
          {[0, 1, 2, 3, 4].map(i => <Rock key={i} i={i} />)}
          {objs.map(o => <img key={o.src} data-obj data-depth={o.depth} data-rot={o.rot} src={`${A}${o.src}.webp`} alt="" aria-hidden loading="eager" decoding="async" className={`absolute h-auto will-change-transform ${o.cls}`} />)}
          {[5, 6, 7].map(i => <Rock key={i} i={i} />)}
        </div>
        <div data-astro className="absolute left-[56%] top-[26%] h-[52vh] origin-[53.5%_12.2%] will-change-transform max-md:left-[40%] max-md:top-[34%] max-md:h-[44vh]" style={{ aspectRatio: '430 / 933' }}>
          <img data-astro-img src={`${A}astronaut.webp`} alt="Engraved illustration of an astronaut floating in space" width={430} height={933} className="h-full w-full" />
          <svg data-visor viewBox="0 0 430 933" className="absolute inset-0 h-full w-full opacity-0" aria-hidden><ellipse cx="230" cy="114" rx="75" ry="72" fill={V} /><ellipse data-glint cx="276" cy="76" rx="13" ry="22" transform="rotate(35 276 76)" fill="#FBE4D8" opacity=".85" /></svg>
          <a data-enter href="#about" aria-label="Enter the portfolio" className="absolute inset-0" />
        </div>
        <div data-copy className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pb-8 pt-28 will-change-transform md:px-12">
          <h1 className="display text-[26vw] md:text-[18vw]"><span className="block"><SplitText text="Aahaan" /></span><span className="block pl-[12vw]"><SplitText text="Singh" /></span></h1>
          <div className="flex items-end justify-between">
            <div data-fade className="opacity-0"><p className="text-xl font-bold uppercase leading-none md:text-3xl">AI / ML<br />Engineering<br />Student</p>
              <p className="mt-3 max-w-xs text-xs text-paper/70 md:text-sm">Computer Science, Artificial Intelligence &amp; Machine Learning<br />Universal AI University</p></div>
            <p data-fade className="flex items-center gap-3 text-xs uppercase tracking-wider opacity-0">Scroll to explore<span className="block h-px w-12 bg-paper" /></p></div></div>
        <div data-bloom className="pointer-events-none absolute left-0 top-0 rounded-full will-change-transform" style={{ transform: 'scale(0.001)', background: V }} />
      </div>
    </div></section>);
}
