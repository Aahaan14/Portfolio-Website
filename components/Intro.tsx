'use client';
import { useEffect, useRef } from 'react';
import { createTimeline, emit, reduced, EASE, stagger } from '@/lib/animations';
import SplitText from './SplitText';
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!, finish = () => { document.body.removeAttribute('data-intro'); el.style.display = 'none'; };
    if (reduced()) { finish(); emit('nav'); emit('hero'); return; }
    const tl = createTimeline({ defaults: { ease: EASE.out }, onComplete: finish });
    tl.add(el.querySelectorAll('[data-ch]'), { translateY: ['110%', 0], duration: 800, delay: stagger(45) })
      .add(el.querySelector('[data-role]')!, { opacity: [0, 1], duration: 500 }, '-=200')
      .call(() => emit('nav'), '+=300')
      .add(el, { clipPath: ['inset(0 0 0 0)', 'inset(0 0 100% 0)'], duration: 900, ease: EASE.inOut }, '+=200')
      .call(() => document.body.removeAttribute('data-intro'), '-=800').call(() => emit('hero'), '-=300');
    return () => { tl.revert(); };
  }, []);
  return (<div ref={root} className="fixed inset-0 z-[60] flex flex-col items-start justify-end bg-ink p-6 text-paper md:p-12" aria-hidden>
    <SplitText text="Aahaan Singh" className="display text-[7.6vw] md:text-[5vw]" />
    <p data-role className="mt-4 opacity-0">AI / ML Engineering Student</p></div>);
}
