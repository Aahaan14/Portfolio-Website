'use client';
import { useEffect, useRef } from 'react';
import { expandDetail, collapseDetail } from '@/lib/animations';
import { X } from 'lucide-react';
import type { Project } from '@/data/projects';
export default function PageTransition({ project: p, from, onClose }: { project: Project; from: DOMRect; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null), closing = useRef(false);
  const close = () => { if (closing.current) return; closing.current = true; collapseDetail(ref.current!, from, onClose); };
  useEffect(() => {
    document.body.style.overflow = 'hidden'; const anim = expandDetail(ref.current!, from);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && close(); window.addEventListener('keydown', esc);
    (ref.current!.querySelector('button') as HTMLElement).focus();
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); anim.revert(); };
  }, []); // eslint-disable-line
  const rows: [string, string][] = [['Overview', p.overview], ['Problem', p.problem], ['Solution', p.solution], ['Technology', p.technology], ['Result', p.result]];
  return (<div ref={ref} role="dialog" data-lenis-prevent aria-modal="true" aria-label={p.title} className="fixed inset-0 z-50 overflow-y-auto bg-night text-bone">
    <div className="px-6 py-8 md:px-12"><button onClick={close} data-cursor="link" className="flex items-center gap-2 text-sm"><X size={16} />Close</button>
      <h2 data-in className="display mt-16 text-[7.2vw] text-accent">{p.title}</h2>
      <dl className="mt-20 grid gap-12">{rows.map(([k, v]) => (<div key={k} data-in className="grid gap-2 md:ml-[25%] md:grid-cols-[8rem_1fr]">
        <dt className="text-sm text-bone/60">{k}</dt><dd className="text-xl md:text-2xl">{v}</dd></div>))}
        <div data-in className="grid gap-2 md:ml-[25%] md:grid-cols-[8rem_1fr]"><dt className="text-sm text-bone/60">Links</dt>
          <dd><a href={p.github} className="text-xl underline underline-offset-4 md:text-2xl">GitHub: {p.github.replace('https://', '')}</a></dd></div></dl></div></div>);
}
