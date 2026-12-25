'use client';
import { useEffect, useRef } from 'react';
// Scroll-driven decode: the real text holds the layout; unresolved letters show a random glyph on top, so nothing reflows.
const G = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&/<>*+=';
export default function Decode({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!, ch = Array.from(el.querySelectorAll<HTMLElement>('.dc'));
    let raf = 0, timer = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.1)));
      const n = Math.round(p * ch.length);
      ch.forEach((c, i) => { const s = i >= n; c.classList.toggle('s', s); if (s) c.dataset.g = G[(Math.random() * G.length) | 0]; });
      const busy = p < 1 && r.top < innerHeight && r.bottom > 0;
      if (busy && !timer) timer = window.setInterval(paint, 90);
      if (!busy && timer) { clearInterval(timer); timer = 0; }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); clearInterval(timer); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (<p ref={ref} className={className}><span className="sr-only">{text}</span><span aria-hidden>
    {text.split(' ').map((w, i) => (<span key={i}><span className="inline-block whitespace-nowrap">{w.split('').map((c, j) => <span key={j} className="dc">{c}</span>)}</span>{' '}</span>))}</span></p>);
}
