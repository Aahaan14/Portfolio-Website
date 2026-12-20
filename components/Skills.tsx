'use client';
import { useEffect, useRef } from 'react';
import { profile } from '@/data/profile';
import { bindHover, animate, EASE } from '@/lib/animations';
export default function Skills() {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const offs: (() => void)[] = [];
    ref.current!.querySelectorAll<HTMLElement>('li').forEach(li => { const n = li.querySelector('[data-n]') as HTMLElement, d = li.querySelector('[data-d]') as HTMLElement, r = li.querySelector('.rule') as HTMLElement;
      offs.push(bindHover(li, () => { animate(n, { translateX: 24, duration: 450, ease: EASE.out }); animate(r, { scaleX: 1, duration: 600, ease: EASE.out }); animate(d, { opacity: 1, duration: 400 }); },
        () => { animate(n, { translateX: 0, duration: 450, ease: EASE.out }); animate(r, { scaleX: 0, duration: 400, ease: EASE.out }); animate(d, { opacity: 0, duration: 300 }); })); });
    return () => offs.forEach(o => o());
  }, []);
  return (<section id="skills" className="px-6 py-24 md:px-12"><h2 className="mb-10 text-xs font-bold uppercase tracking-wider">Skills</h2>
    <ul ref={ref} className="border-t border-ink/30">{profile.skills.map(([s, k]) => (<li key={s} data-r className="relative flex opacity-0 items-baseline justify-between gap-6 border-b border-ink/30 py-3 md:py-4">
      <span data-n className="display text-[11vw] md:text-[7vw]">{s}</span>
      <span data-d className="text-xs uppercase tracking-wider text-accent [@media(hover:hover)]:opacity-0">{k}</span>
      <span className="rule absolute -bottom-px left-0 h-0.5 w-full bg-accent" /></li>))}</ul></section>);
}
