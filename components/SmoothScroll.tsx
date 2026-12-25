'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { reduced, coarse } from '@/lib/animations';
export default function SmoothScroll() {
  useEffect(() => {
    if (reduced() || coarse()) return; // native touch scrolling is smoother
    const lenis = new Lenis({ anchors: true }); let raf = 0;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete (window as unknown as { __lenis?: Lenis }).__lenis; };
  }, []);
  return null;
}
