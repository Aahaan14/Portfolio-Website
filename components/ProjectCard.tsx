'use client';
import { useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projectCard } from '@/lib/animations';
import type { Project } from '@/data/projects';
export default function ProjectCard({ p, onOpen }: { p: Project; onOpen: (p: Project, r: DOMRect) => void }) {
  const card = useRef<HTMLElement>(null), btn = useRef<HTMLButtonElement>(null);
  useEffect(() => projectCard(card.current!), []);
  return (<article ref={card} className="flex h-[72vh] w-[min(84vw,880px)] shrink-0 flex-col">
    <button ref={btn} onClick={() => onOpen(p, btn.current!.getBoundingClientRect())} className="relative block min-h-0 flex-1 overflow-hidden text-left" aria-label={`View project ${p.title}`}>
      <div data-preview className="absolute inset-0 bg-night" style={{ backgroundImage: 'repeating-linear-gradient(90deg,#fbe4d814 0 1px,transparent 1px 48px)' }}>
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          : <div className="absolute inset-5 flex items-center justify-center border border-dashed border-bone/25"><span className="text-xs uppercase tracking-wider text-bone/50">Project photo placeholder</span></div>}</div>
      <span data-num className="display absolute bottom-4 left-5 text-[24vw] text-accent md:text-[9vw]">{p.number}</span>
    </button>
    <div className="pt-5"><h3 data-title className="display text-5xl md:text-6xl">{p.title}</h3>
      <p className="mt-3 text-xs font-bold uppercase tracking-wider">{p.subtitle}</p><p className="mt-2 line-clamp-3 max-w-xl text-sm text-ink/80">{p.short}</p>
      <div data-meta className="mt-3 flex flex-wrap gap-x-4 text-xs text-ink/70 [@media(hover:hover)]:opacity-0">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="mt-3 flex gap-6 text-sm"><a href={p.github} className="flex items-center gap-2 underline underline-offset-4"><Github size={14} />GitHub</a>
        {p.live && <a href={p.live} className="flex items-center gap-2 underline underline-offset-4"><ExternalLink size={14} />Live demo</a>}</div></div></article>);
}
