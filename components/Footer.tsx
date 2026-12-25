'use client';
import { useEffect, useRef } from 'react';
import { createBlackHole } from '@/lib/blackhole';
import { reduced } from '@/lib/animations';
type L = { scrollTo: (t: number, o?: object) => void; stop: () => void; start: () => void };
// Click the black hole: the camera falls into it, then the page pulls back out of the astronaut's visor.
export default function Footer() {
  const cv = useRef<HTMLCanvasElement>(null), busy = useRef(false), stopFall = useRef<() => void>(() => {});
  useEffect(() => {
    const c = cv.current!, lite = matchMedia('(pointer: coarse)').matches, draw = createBlackHole(c, lite);
    c.dataset.gl = draw ? '1' : '';
    if (!draw) return;
    const dpr = lite ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
    let raf = 0, visible = false, prev = 0;
    const still = reduced();
    const frame = (now: number) => {
      const t = now / 1000;
      if (now - prev >= (lite ? 32 : 0)) { prev = now; draw(t, 19 + Math.sin(t * 0.45) * 1.4, 0.15 + Math.sin(t * 0.6) * 0.07, 0); } // slow breathing orbit
      raf = visible && !still ? requestAnimationFrame(frame) : 0; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
    io.observe(c);
    return () => { visible = false; cancelAnimationFrame(raf); io.disconnect(); stopFall.current(); };
  }, []);
  // One timeline on every device: fall into the hole (0–3.4s), cut to the visor, then pull back out to the hero (3 s).
  const go = () => {
    if (busy.current) return;
    const lenis = (window as unknown as { __lenis?: L }).__lenis, wrap = document.getElementById('top');
    const jump = (y: number) => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo({ top: y, behavior: 'instant' }); };
    if (!wrap || reduced()) { jump(0); return; }
    busy.current = true;
    const lite = matchMedia('(pointer: coarse)').matches, scale = lite ? 0.5 : 0.75;
    const big = document.createElement('canvas'); big.width = innerWidth * scale; big.height = innerHeight * scale;
    big.setAttribute('aria-hidden', 'true');
    big.style.cssText = 'position:fixed;inset:0;width:100%;height:100lvh;z-index:80;opacity:0;background:transparent;touch-action:none';
    const draw = createBlackHole(big, lite);
    document.body.appendChild(big); lenis?.stop();
    const block = (e: Event) => e.preventDefault(); // the reader cannot scroll mid-sequence
    addEventListener('wheel', block, { passive: false }); addEventListener('touchmove', block, { passive: false });
    let raf = 0, s = 0, prev = performance.now(), from = -1;
    const end = () => {
      cancelAnimationFrame(raf); removeEventListener('wheel', block); removeEventListener('touchmove', block);
      big.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext(); big.remove(); lenis?.start(); busy.current = false;
    };
    stopFall.current = end;
    const frame = (now: number) => {
      s += Math.min(now - prev, 50) / 1000; prev = now; // a slow frame delays the sequence instead of skipping a stage
      const p = Math.min(1, s / 3.4), e = p * p * (3 - 2 * p);
      big.style.opacity = String(Math.min(1, s / 0.5) * (1 - Math.min(1, Math.max(0, (s - 3.6) / 0.6))));
      if (s < 3.6) draw?.(now / 1000, 20 - 19.1 * e * e, 0.14 + Math.sin(e * Math.PI) * 0.3, 1);
      if (s >= 3.5) {
        if (from < 0) from = wrap.getBoundingClientRect().top + scrollY + wrap.offsetHeight - (wrap.firstElementChild as HTMLElement).clientHeight; // inside the visor
        const q = Math.min(1, Math.max(0, (s - 4) / 3)), k = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
        jump(from * (1 - k));
        if (q === 1) return end();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };
  return (<footer className="flex flex-col items-center gap-3 bg-night px-6 pb-10 pt-10 text-sm text-bone/70">
    <button onClick={go} aria-label="Return to top" className="flex flex-col items-center active:scale-[0.98] hover:text-bone">
      <canvas ref={cv} aria-hidden className="h-64 w-[min(88vw,520px)]" /><span>Return to top</span></button>
    <span>Aahaan Singh</span></footer>);
}
