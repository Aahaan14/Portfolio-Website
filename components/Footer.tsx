'use client';
import { useRef } from 'react';
import BlackHole from './BlackHole';
import { animate, reduced } from '@/lib/animations';
type L = { scrollTo: (t: number, o?: object) => void; stop: () => void; start: () => void };
// Click the black hole: zoom into it, cut to the end of the hero (inside the visor), then zoom back out of the visor to the hero.
export default function Footer() {
  const btn = useRef<HTMLButtonElement>(null), busy = useRef(false);
  const go = () => {
    if (busy.current) return; busy.current = true;
    const lenis = (window as unknown as { __lenis?: L }).__lenis, wrap = document.getElementById('top'), hole = btn.current?.querySelector<SVGElement>('[data-hole]');
    const jump = (y: number) => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); };
    if (!wrap || !hole || reduced()) { jump(0); busy.current = false; return; }
    const r = hole.getBoundingClientRect(); lenis?.stop();
    const ov = document.createElement('div'); ov.setAttribute('aria-hidden', 'true'); ov.style.cssText = 'position:fixed;inset:0;z-index:80;overflow:hidden';
    const c = hole.cloneNode(true) as SVGElement; c.removeAttribute('data-hole'); c.innerHTML = c.innerHTML.replace(/bh-ring/g, 'bh-ring-c').replace(/bh-soft/g, 'bh-soft-c'); // unique ids: the clone must not share paint servers with the original
    c.style.cssText += `;position:absolute;left:${r.left}px;top:${r.top}px;will-change:transform`;
    ov.appendChild(c); document.body.appendChild(ov); hole.style.visibility = 'hidden'; // only one black hole on screen while zooming
    const k = (Math.hypot(innerWidth, innerHeight) * 1.25) / (r.width * 44 / 120);
    animate(c, { scale: [1, k], duration: 1500, ease: 'inQuart', onComplete: () => {
      jump(wrap.getBoundingClientRect().top + scrollY + wrap.offsetHeight - innerHeight); // end of hero = visor fills the screen
      ov.style.background = '#000';
      const finish = () => { busy.current = false; };
      if (lenis) { lenis.start(); lenis.scrollTo(0, { duration: 3, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), lock: true, force: true, onComplete: finish }); } else { window.scrollTo({ top: 0, behavior: 'smooth' }); finish(); }
      animate(ov, { opacity: [1, 0], duration: 900, ease: 'outCubic', onComplete: () => { ov.remove(); hole.style.visibility = ''; } });
    } });
  };
  return (<footer className="flex flex-col items-center gap-3 bg-night px-6 pb-10 pt-16 text-xs uppercase tracking-wider text-bone/60">
    <button ref={btn} onClick={go} aria-label="Return to top" className="flex flex-col items-center gap-1 hover:text-bone"><BlackHole size={96} /><span>Return to top</span></button>
    <span>Aahaan Singh</span></footer>);
}
