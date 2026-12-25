'use client';
import { useEffect, useRef } from 'react';
import { profile } from '@/data/profile';
import SplitText from './SplitText';
// The timeline is a scroll progress bar: the line fills and the dot travels with the reader.
export default function Experience() {
  const list = useRef<HTMLOListElement>(null), fill = useRef<HTMLSpanElement>(null), dot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = list.current!.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
      fill.current!.style.transform = `scaleY(${p})`; dot.current!.style.transform = `translate3d(0,${p * r.height}px,0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (<section id="experience" className="px-6 py-32 md:px-12 md:py-48">
    <h2 data-split className="display mb-20 text-accent text-[7.4vw]"><SplitText text="Experience" /></h2>
    <ol ref={list} className="relative ml-2 md:ml-[25%]">
      <li aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-0">
        <span className="absolute inset-y-0 -left-px w-0.5 bg-ink/20" />
        <span ref={fill} className="absolute inset-y-0 -left-px w-0.5 origin-top bg-accent" style={{ transform: 'scaleY(0)' }} />
        <span ref={dot} className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_5px_rgba(224,122,63,0.2)]" />
      </li>
      {profile.experience.map(e => (<li key={e.org} className="py-6 pl-8 md:pl-12">
        <h3 data-r className="max-w-2xl text-3xl font-semibold opacity-0 md:text-5xl">{e.role}</h3><p data-r className="mt-2 opacity-0">{e.org}</p>
        <ul className="mt-8 max-w-xl space-y-4">{e.points.map(t => <li key={t} data-r className="border-t border-ink/20 pt-3 opacity-0">{t}</li>)}</ul></li>))}</ol></section>);
}
