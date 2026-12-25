'use client';
import { useEffect, useRef } from 'react';
import { coarse, reduced } from '@/lib/animations';
// One constant cursor everywhere: a dot (the real pointer) inside a ring that trails it.
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (coarse() || reduced()) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, run = false, shown = false;
    const loop = () => { cx += (x - cx) * 0.16; cy += (y - cy) * 0.16; ring.current!.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (Math.abs(x - cx) + Math.abs(y - cy) > 0.2) raf = requestAnimationFrame(loop); else run = false; };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; dot.current!.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!shown) { shown = true; cx = x; cy = y; dot.current!.style.opacity = '1'; ring.current!.style.opacity = '1'; }
      if (!run) { run = true; raf = requestAnimationFrame(loop); } };
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  return (<div aria-hidden className="pointer-events-none [@media(pointer:coarse)]:hidden">
    <div ref={ring} className="fixed left-0 top-0 z-[70] opacity-0 will-change-transform"><div className="-ml-[17px] -mt-[17px] h-[34px] w-[34px] rounded-full border-[1.5px] border-bone shadow-[0_0_0_1px_rgba(25,0,25,0.55)]" /></div>
    <div ref={dot} className="fixed left-0 top-0 z-[71] opacity-0 will-change-transform"><div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-bone shadow-[0_0_0_1px_rgba(25,0,25,0.55)]" /></div></div>);
}
