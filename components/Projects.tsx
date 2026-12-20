'use client';
import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '@/data/projects';
import ProjectCard from './ProjectCard';
import PageTransition from './PageTransition';
import SplitText from './SplitText';
import { reduced } from '@/lib/animations';
// Vertical scroll drives a horizontal track (sticky pin). Lenis smooths the scroll and the track eases toward it.
export default function Projects() {
  const [open, setOpen] = useState<{ p: Project; r: DOMRect } | null>(null);
  const outer = useRef<HTMLElement>(null), stick = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = outer.current!, s = stick.current!, t = track.current!, b = bar.current!;
    if (reduced()) { s.style.overflowX = 'auto'; return; }
    let maxX = 0, top = 0, x = 0, raf = 0, vis = true;
    const measure = () => { maxX = Math.max(0, t.scrollWidth - innerWidth); o.style.height = maxX + innerHeight + 'px'; top = o.getBoundingClientRect().top + scrollY; };
    const frame = () => {
      raf = vis ? requestAnimationFrame(frame) : 0;
      const prog = maxX ? Math.min(1, Math.max(0, (scrollY - top) / maxX)) : 0, target = prog * maxX;
      x += (target - x) * 0.14; if (Math.abs(target - x) < 0.05) x = target;
      t.style.transform = `translate3d(${-x}px,0,0)`; b.style.transform = `scaleX(${prog})`;
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); });
    const ro = new ResizeObserver(measure);
    measure(); io.observe(o); ro.observe(document.body); raf = requestAnimationFrame(frame);
    addEventListener('resize', measure); document.fonts?.ready.then(measure);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('resize', measure); };
  }, []);
  return (<section id="projects" ref={outer} className="relative">
    <div ref={stick} className="sticky top-0 h-screen overflow-hidden">
      <div ref={track} className="flex h-full w-max items-center gap-[6vw] pl-6 pr-[12vw] will-change-transform md:pl-12">
        <div className="w-[min(88vw,980px)] shrink-0"><h2 data-split className="display text-accent text-[24vw] md:text-[14vw]"><span className="block"><SplitText text="Selected" /></span><span className="block"><SplitText text="work" /></span></h2>
          <p className="mt-6 text-xs uppercase tracking-wider text-accent/80">Keep scrolling →</p></div>
        {projects.map(p => <ProjectCard key={p.id} p={p} onOpen={(pr, r) => setOpen({ p: pr, r })} />)}
      </div>
      <div className="absolute inset-x-6 bottom-8 h-px bg-ink/20 md:inset-x-12"><span ref={bar} className="block h-px origin-left bg-accent" style={{ transform: 'scaleX(0)' }} /></div>
    </div>
    {open && <PageTransition project={open.p} from={open.r} onClose={() => setOpen(null)} />}</section>);
}
