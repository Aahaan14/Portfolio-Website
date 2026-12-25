'use client';
import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '@/data/projects';
import ProjectCard from './ProjectCard';
import PageTransition from './PageTransition';
import SplitText from './SplitText';
import { reduced } from '@/lib/animations';
// Vertical scroll drives a depth carousel: the centred card stays sharp, neighbours shrink, blur and dim.
export default function Projects() {
  const [open, setOpen] = useState<{ p: Project; r: DOMRect } | null>(null);
  const outer = useRef<HTMLElement>(null), stick = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = outer.current!, s = stick.current!, t = track.current!, b = bar.current!;
    if (reduced()) { t.parentElement!.style.overflowX = 'auto'; return; }
    const cards = Array.from(t.querySelectorAll<HTMLElement>('article')), touch = matchMedia('(pointer: coarse)').matches;
    let maxX = 0, top = 0, x = 0, raf = 0, vis = true, drawn = '';
    const measure = () => { maxX = Math.max(0, t.scrollWidth - innerWidth); o.style.height = maxX * 1.3 + s.clientHeight + 'px'; top = o.getBoundingClientRect().top + scrollY; drawn = ''; };
    const frame = () => {
      raf = vis ? requestAnimationFrame(frame) : 0;
      const prog = maxX ? Math.min(1, Math.max(0, (scrollY - top) / (maxX * 1.3))) : 0;
      const idx = prog * (cards.length - 1), i = Math.floor(idx), f = Math.min(1, Math.max(0, (idx - i - 0.3) / 0.4));
      const target = ((i + f * f * (3 - 2 * f)) / Math.max(1, cards.length - 1)) * maxX; // each card rests in focus, then hands over
      x += (target - x) * (touch ? 1 : 0.14); if (Math.abs(target - x) < 0.3) x = target;
      if (drawn === x.toFixed(1)) return;
      drawn = x.toFixed(1);
      t.style.transform = `translate3d(${-x}px,0,0)`; b.style.transform = `scaleX(${prog})`;
      const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1;
      cards.forEach(c => {
        const off = (c.offsetLeft + c.offsetWidth / 2 - x - innerWidth / 2) / step, d = Math.min(1, Math.abs(off));
        c.style.transform = `translate3d(${-off * step * 0.08}px,0,0) scale(${1 - 0.22 * d})`;
        c.style.filter = d > 0.03 ? `blur(${(Math.round(d * (touch ? 3 : 7) * 2) / 2)}px)` : '';
        c.style.opacity = String(1 - 0.5 * d);
      });
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); });
    const ro = new ResizeObserver(measure);
    measure(); io.observe(o); ro.observe(document.body); raf = requestAnimationFrame(frame);
    addEventListener('resize', measure); document.fonts?.ready.then(measure);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('resize', measure); };
  }, []);
  return (<section id="projects" ref={outer} className="relative">
    <div ref={stick} className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pb-6 pt-20">
      <h2 data-split className="display px-6 text-accent text-[7.2vw] md:px-12 md:text-[4.5vw]"><SplitText text="Projects" /></h2>
      <div className="flex min-h-0 flex-1 items-center">
        <div ref={track} className="relative flex w-max items-center gap-[4vw] px-[calc(50vw-min(37vw,380px))] will-change-transform">
          {projects.map(p => <ProjectCard key={p.id} p={p} onOpen={(pr, r) => setOpen({ p: pr, r })} />)}
        </div>
      </div>
      <div className="mx-6 mr-24 h-px bg-ink/20 md:mx-12 md:mr-28"><span ref={bar} className="block h-px origin-left bg-accent" style={{ transform: 'scaleX(0)' }} /></div>
    </div>
    {open && <PageTransition project={open.p} from={open.r} onClose={() => setOpen(null)} />}</section>);
}
