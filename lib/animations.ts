import { animate, createTimeline, stagger } from 'animejs';
export { animate, createTimeline, stagger };
export const EASE = { out: 'outExpo', inOut: 'inOutQuart', soft: 'outCubic' };
export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarse = () => typeof window !== 'undefined' && matchMedia('(pointer: coarse)').matches;

// Stage bus: lets the intro timeline hand off to Navigation and Hero.
const done = new Set<string>();
export const emit = (s: string) => { done.add(s); window.dispatchEvent(new Event('stage:' + s)); };
export const onStage = (s: string, cb: () => void) => {
  if (done.has(s)) { cb(); return () => {}; }
  window.addEventListener('stage:' + s, cb, { once: true });
  return () => window.removeEventListener('stage:' + s, cb);
};

export function revealChars(root: Element, delay = 0) {
  const t = root.querySelectorAll('[data-ch]');
  if (reduced()) return animate(t, { opacity: [0, 1], duration: 300 });
  return animate(t, { translateY: ['110%', 0], duration: 900, ease: EASE.out, delay: stagger(35, { start: delay }) });
}
export function fadeUp(el: Element | Element[] | NodeListOf<Element> | HTMLCollection, delay = 0) {
  if (reduced()) return animate(el as any, { opacity: [0, 1], duration: 300 });
  return animate(el as any, { opacity: [0, 1], translateY: [24, 0], duration: 700, ease: EASE.out, delay: stagger(80, { start: delay }) });
}
export function onView(el: Element, fn: () => void, margin = '-12% 0px') {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fn(); io.disconnect(); } }, { rootMargin: margin });
  io.observe(el); return () => io.disconnect();
}
export function magnetic(el: HTMLElement, strength = 0.35) {
  if (reduced() || coarse()) return () => {};
  const move = (e: PointerEvent) => { const r = el.getBoundingClientRect();
    animate(el, { translateX: (e.clientX - r.left - r.width / 2) * strength, translateY: (e.clientY - r.top - r.height / 2) * strength, duration: 400, ease: EASE.soft }); };
  const leave = () => animate(el, { translateX: 0, translateY: 0, duration: 800, ease: 'outElastic(1, .6)' });
  el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
  return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
}
export function bindHover(el: HTMLElement, onIn: () => void, onOut: () => void) {
  if (reduced() || coarse()) return () => {};
  el.addEventListener('pointerenter', onIn); el.addEventListener('pointerleave', onOut);
  return () => { el.removeEventListener('pointerenter', onIn); el.removeEventListener('pointerleave', onOut); };
}
export function projectCard(card: HTMLElement) {
  if (reduced() || coarse()) return () => {};
  const $ = (s: string) => card.querySelector(s) as HTMLElement;
  const prev = $('[data-preview]'), title = $('[data-title]'), meta = $('[data-meta]'), num = $('[data-num]');
  const move = (e: PointerEvent) => { const r = card.getBoundingClientRect();
    animate(prev, { translateX: ((e.clientX - r.left) / r.width - 0.5) * 18, translateY: ((e.clientY - r.top) / r.height - 0.5) * 18, scale: 1.04, duration: 600, ease: EASE.soft }); };
  const enter = () => { animate(title, { translateX: 16, duration: 500, ease: EASE.out }); animate(meta, { opacity: 1, translateY: 0, duration: 500, ease: EASE.out }); animate(num, { translateX: 12, duration: 500, ease: EASE.out }); };
  const leave = () => { animate(prev, { translateX: 0, translateY: 0, scale: 1, duration: 700, ease: EASE.out });
    animate(title, { translateX: 0, duration: 500, ease: EASE.out }); animate(meta, { opacity: 0, translateY: 8, duration: 400, ease: EASE.out }); animate(num, { translateX: 0, duration: 500, ease: EASE.out }); };
  card.addEventListener('pointermove', move); card.addEventListener('pointerenter', enter); card.addEventListener('pointerleave', leave);
  return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave); };
}
export function parallax(el: HTMLElement, speed: number) {
  if (reduced()) return () => {};
  let raf = 0;
  const tick = () => { raf = 0; el.style.transform = `translate3d(0,${window.scrollY * speed}px,0)`; };
  const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener('scroll', on, { passive: true });
  return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
}
export const insetFromRect = (r: DOMRect) => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`;
export function expandDetail(el: HTMLElement, from: DOMRect) {
  const tl = createTimeline({ defaults: { ease: EASE.inOut } });
  if (reduced()) return tl.add(el, { opacity: [0, 1], duration: 250 });
  return tl.add(el, { clipPath: [insetFromRect(from), 'inset(0px 0px 0px 0px)'], duration: 800 })
    .add(el.querySelectorAll('[data-in]'), { opacity: [0, 1], translateY: [30, 0], duration: 600, ease: EASE.out, delay: stagger(60) }, '-=300');
}
export function collapseDetail(el: HTMLElement, to: DOMRect, done: () => void) {
  if (reduced()) return animate(el, { opacity: 0, duration: 200, onComplete: done });
  return animate(el, { clipPath: ['inset(0px 0px 0px 0px)', insetFromRect(to)], duration: 650, ease: EASE.inOut, onComplete: done });
}

// Scroll text animation that runs both ways: in when an element enters from below, out again when it is scrolled back below the fold.
export function scrollReveal(els: HTMLElement[]) {
  const rm = reduced(), on = new Set<Element>();
  const show = (el: HTMLElement, i: number) => {
    if (el.hasAttribute('data-split')) revealChars(el, i * 60);
    else if (rm) animate(el, { opacity: [0, 1], duration: 300 });
    else animate(el, { opacity: [0, 1], translateY: [40, 0], duration: 800, ease: EASE.out, delay: i * 80 });
  };
  const hide = (el: HTMLElement) => {
    if (el.hasAttribute('data-split')) { const c = el.querySelectorAll('[data-ch]'); if (rm) animate(c, { opacity: 0, duration: 200 }); else animate(c, { translateY: '110%', duration: 450, ease: 'inQuad', delay: stagger(12) }); }
    else if (rm) animate(el, { opacity: 0, duration: 200 });
    else animate(el, { opacity: 0, translateY: 40, duration: 450, ease: 'inQuad' });
  };
  const io = new IntersectionObserver(entries => {
    let i = 0;
    entries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top).forEach(e => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) { if (!on.has(el)) { on.add(el); show(el, i++); } }
      else if (on.has(el) && e.boundingClientRect.top > innerHeight * 0.5) { on.delete(el); hide(el); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}
