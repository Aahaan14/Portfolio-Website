'use client';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
// The new theme bleeds out of the button like ink (View Transitions API; older browsers switch instantly).
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => { try { if (localStorage.getItem('theme') === 'light') { document.documentElement.dataset.theme = 'light'; setLight(true); } } catch {} }, []);
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement, r = e.currentTarget.getBoundingClientRect(), next = !light;
    root.style.setProperty('--ix', `${r.left + r.width / 2}px`); root.style.setProperty('--iy', `${r.top + r.height / 2}px`);
    const apply = () => { root.dataset.theme = next ? 'light' : 'dark'; flushSync(() => setLight(next)); try { localStorage.setItem('theme', root.dataset.theme!); } catch {} };
    const d = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) apply(); else d.startViewTransition(apply);
  };
  return (<button onClick={flip} aria-label={`Switch to ${light ? 'dark' : 'light'} mode`} aria-pressed={light}
    className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-[55] flex h-12 w-12 items-center justify-center rounded-full bg-bone text-night shadow-[0_0_0_4px_rgba(224,122,63,0.35)] active:scale-95">
    {light ? <Moon size={20} /> : <Sun size={20} />}</button>);
}
