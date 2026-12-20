'use client';
import { useEffect, useRef, useState } from 'react';
import { onStage, fadeUp } from '@/lib/animations';
const items = [['About', '#about'], ['Work', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']];
export default function Navigation() {
  const ref = useRef<HTMLElement>(null); const [open, setOpen] = useState(false);
  useEffect(() => onStage('nav', () => { fadeUp(ref.current!.querySelectorAll('[data-nav]')); }), []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (<nav ref={ref} aria-label="Primary" className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 text-bone md:px-12">
    <a data-nav href="#top" className="text-sm font-bold uppercase tracking-wider opacity-0">Aahaan Singh</a>
    <ul className="hidden gap-8 text-sm uppercase tracking-wider md:flex">{items.map(([l, h]) => <li key={l} data-nav className="opacity-0"><a href={h} className="underline-offset-4 hover:underline">{l}</a></li>)}</ul>
    <button data-nav className="p-2 text-sm uppercase tracking-wider opacity-0 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}>{open ? 'Close' : 'Menu'}</button>
    {open && <ul id="menu" className="fixed inset-0 -z-10 flex flex-col justify-center gap-4 bg-ink px-6 md:hidden">{items.map(([l, h]) => <li key={l}><a href={h} onClick={() => setOpen(false)} className="display block py-2 text-[18vw]">{l}</a></li>)}</ul>}</nav>);
}
