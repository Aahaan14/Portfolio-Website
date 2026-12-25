import { coarse, reduced } from './animations';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
type Obj = { el: HTMLElement; depth: number; rot: number; lit: number; cx: number; cy: number; react: boolean };
type Rock = { el: HTMLElement; depth: number; x: number; y: number; vx: number; vy: number; rot: number; vr: number; size: number; on: boolean };
type Pt = { x: number; y: number; t: number; r: number; br: boolean; sat?: boolean };
type Star = { x: number; y: number; r: number; ph: number; big: boolean };
const BLACK = '#000000'; // must match the black blob fill in Hero.tsx so the spread merges seamlessly
const AGE_HOLD = 5000, AGE_FADE = 2500;

// One rAF loop drives: black-matter spread (from the hero blobs), object parallax, asteroids and the scroll zoom into the helmet.
export function createSpace(wrap: HTMLElement, root: HTMLElement) {
  const q = (s: string) => root.querySelector<HTMLElement>(s)!;
  const fine = !coarse() && matchMedia('(hover: hover)').matches, rm = reduced(), mobile = innerWidth < 768;
  const scene = q('[data-scene]'), astro = q('[data-astro]'), visor = q('[data-visor]'), glint = q('[data-glint]');
  const img = q('[data-astro-img]'), bloom = q('[data-bloom]'), copy = q('[data-copy]'), enter = q('[data-enter]');
  const cv = q('[data-trail]') as unknown as HTMLCanvasElement, ctx = cv.getContext('2d')!;
  const objs: Obj[] = Array.from(root.querySelectorAll<HTMLElement>('[data-obj]')).map(el => ({ el, depth: +(el.dataset.depth || 0), rot: +(el.dataset.rot || 0), lit: rm ? 1 : 0.3, cx: 0, cy: 0, react: el.dataset.react !== '0' }));
  const parts = Array.from(root.querySelectorAll<HTMLElement>('[data-part]')).map(el => ({ el, depth: +(el.dataset.depth || 0), amp: rm ? 0 : +(el.dataset.amp || 0), phase: +(el.dataset.phase || 0) }));
  const rocks: Rock[] = Array.from(root.querySelectorAll<HTMLElement>('[data-rock]')).map((el, i) => ({ el, depth: +(el.dataset.depth || 0.5), x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0, size: 0, on: !rm && fine && i < (mobile ? 4 : 8) }));
  // Black matter: touch a black blob, then it follows the cursor, spreading black wherever you move. Stars show only inside it. It fades when the cursor is still.
  const pts: Pt[] = [], stars: Star[] = [];
  let dirty = false, moved = false, hx = 0, hy = 0, lx = -1, ly = -1, lastMove = 0, brk = true, charge = 0, f = 0;
  let W = 0, H = 0, top = 0, span = 1, dx = 0, dy = 0, zmax = 20, bs = 0;
  let tx = innerWidth * 0.5, ty = innerHeight * 0.42, sx = tx, sy = ty;
  let raf = 0, visible = true, last = performance.now(), lastP = -1;
  const spawn = (r: Rock, initial: boolean) => {
    const dir = Math.random() < 0.5 ? 1 : -1, speed = (14 + Math.random() * 30) * (0.5 + r.depth), ang = (20 + Math.random() * 50) * Math.PI / 180;
    r.size = 14 + r.depth * 46 + Math.random() * 10; r.vx = Math.cos(ang) * speed * dir; r.vy = Math.sin(ang) * speed; r.vr = (Math.random() - 0.5) * 30; r.rot = Math.random() * 360;
    r.x = initial ? Math.random() * W : dir > 0 ? -r.size - Math.random() * 200 : W + r.size + Math.random() * 200; r.y = initial ? Math.random() * H : -r.size - Math.random() * H * 0.6;
    r.el.style.opacity = String(0.25 + r.depth * 0.6);
  };
  const resize = () => {
    W = innerWidth; H = root.clientHeight; lastP = -1; top = wrap.getBoundingClientRect().top + scrollY; span = Math.max(1, wrap.offsetHeight - H);
    const dpr = Math.min(devicePixelRatio || 1, 1.5); cv.width = fine ? W * dpr : 1; cv.height = fine ? H * dpr : 1; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    stars.length = 0; for (let i = 0; i < (mobile ? 0 : 240); i++) stars.push({ x: r() * W, y: r() * H, r: 0.6 + r() * 1.1, ph: r() * 6.28, big: i % 40 === 0 });
    const rr = root.getBoundingClientRect();
    objs.forEach(o => { o.el.style.transform = ''; const b = o.el.getBoundingClientRect(); o.cx = b.left - rr.left + b.width / 2; o.cy = b.top - rr.top + b.height / 2; });
    astro.style.transform = ''; const a = astro.getBoundingClientRect(), vx = a.left + a.width * 0.535, vy = a.top + a.height * 0.122;
    dx = W / 2 - vx; dy = H / 2 - vy; zmax = Math.hypot(W, H) / 2 / (a.height * 0.077) * 1.25; bs = Math.hypot(W, H) * 1.15;
    bloom.style.width = bloom.style.height = bs + 'px'; rocks.forEach(k => k.on && spawn(k, true));
    if (!fine) { tx = sx = W * 0.5; ty = sy = H * 0.4; }
  };
  const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; lastMove = performance.now(); if (!moved) { moved = true; hx = tx; hy = ty; sx = tx; sy = ty; lx = -1; } };
  const sparkle = (x: number, y: number, s: number) => { ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.18, y - s * 0.18); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.18, y + s * 0.18); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.18, y + s * 0.18); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.18, y - s * 0.18); ctx.closePath(); };
  const drawMatter = (now: number) => {
    if (f <= 0.001 || !pts.length) { if (dirty) { ctx.clearRect(0, 0, W, H); dirty = false; } if (f <= 0.001) pts.length = 0; return; }
    while (pts.length && now - pts[0].t > AGE_HOLD + AGE_FADE) pts.shift();
    ctx.clearRect(0, 0, W, H); dirty = true; ctx.beginPath();
    let pe: { x: number; y: number; r: number } | null = null;
    for (const t of pts) {
      const age = now - t.t, u = clamp((age - AGE_HOLD) / AGE_FADE), r = t.r * smooth(0, 260, age) * (1 - u * u * (3 - 2 * u)) * f;
      if (r < 0.5) { if (!t.sat) pe = null; continue; }
      ctx.moveTo(t.x + r, t.y); ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
      if (t.sat) continue;
      if (pe && !t.br) { // bridge neighbouring blobs so the spread reads as one connected mass
        const ax = t.x - pe.x, ay = t.y - pe.y, d = Math.hypot(ax, ay);
        if (d > 0.01 && d < (r + pe.r) * 2.2 + 8) { const nx = -ay / d, ny = ax / d;
          ctx.moveTo(pe.x + nx * pe.r, pe.y + ny * pe.r); ctx.lineTo(pe.x - nx * pe.r, pe.y - ny * pe.r); ctx.lineTo(t.x - nx * r, t.y - ny * r); ctx.lineTo(t.x + nx * r, t.y + ny * r); ctx.closePath(); }
      }
      pe = { x: t.x, y: t.y, r };
    }
    const light = document.documentElement.dataset.theme === 'light';
    ctx.fillStyle = light ? '#e4d6c3' : BLACK; ctx.fill();
    // Stars are painted with source-atop, so they only appear where black matter exists.
    ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = light ? '#a8491c' : '#ede6dc';
    for (let b = 0; b < 3; b++) {
      ctx.globalAlpha = f * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now / 650 + b * 2.1))); ctx.beginPath();
      stars.forEach((s, i) => { if (s.big || i % 3 !== b) return; ctx.moveTo(s.x + s.r, s.y); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); }); ctx.fill();
    }
    ctx.globalAlpha = f * 0.9; ctx.beginPath(); stars.forEach(s => { if (s.big) sparkle(s.x, s.y, 4 + s.r * 2); }); ctx.fill();
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  };
  const frame = (now: number) => {
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const p = rm ? 0 : clamp((scrollY - top) / span);
    if (!fine && p === lastP) return; // touch: repaint only while scrolling
    lastP = p;
    if (fine && !rm) {
      sx += (tx - sx) * 0.1; sy += (ty - sy) * 0.1;
      const moving = moved && now - lastMove < 220, live = p < 0.04;
      if (moved && live) {
        hx += (tx - hx) * 0.35; hy += (ty - hy) * 0.35; if (lx < 0) { lx = hx; ly = hy; }
        if (moving) { if (document.elementsFromPoint(tx, ty).some(e => e.hasAttribute('data-blob'))) charge = 1; else charge = Math.max(0, charge - dt * 0.45); }
        const d = Math.hypot(hx - lx, hy - ly);
        if (moving && charge > 0 && d > 12) {
          const n = Math.min(10, Math.floor(d / 12));
          for (let i = 1; i <= n; i++) {
            const k = i / n, x = lx + (hx - lx) * k, y = ly + (hy - ly) * k;
            pts.push({ x, y, t: now, r: (44 + Math.random() * 34) * (0.55 + 0.45 * charge), br: brk }); brk = false;
            if (Math.random() < 0.6) { const a = Math.random() * 6.283, o = 30 + Math.random() * 40; pts.push({ x: x + Math.cos(a) * o, y: y + Math.sin(a) * o, t: now, r: 14 + Math.random() * 22, br: true, sat: true }); }
          }
          lx = hx; ly = hy; while (pts.length > 360) pts.shift();
        } else if (!moving || charge <= 0) { lx = hx; ly = hy; brk = true; }
      }
      f = moving && charge > 0 && live ? f + (1 - f) * Math.min(1, dt * 8) : Math.max(0, f - dt / 1.7);
      drawMatter(now);
    }
    const mx = fine ? (sx / W - 0.5) : 0, my = fine ? (sy / H - 0.5) : 0, reach = Math.max(W, H);
    objs.forEach(o => {
      const near = o.react ? 1 - smooth(reach * 0.1, reach * 0.5, Math.hypot(sx - o.cx, sy - o.cy)) : 1;
      o.lit += ((rm ? 1 : near) - o.lit) * 0.1;
      if (o.react) o.el.style.opacity = String(0.8 + 0.2 * o.lit);
      o.el.style.transform = `translate3d(${-mx * o.depth * 46}px,${-my * o.depth * 34}px,0) rotate(${o.rot}deg) scale(${1 + 0.04 * o.lit})`;
    });
    rocks.forEach(r => {
      if (!r.on) { r.el.style.display = 'none'; return; }
      r.x += r.vx * dt; r.y += r.vy * dt; r.rot += r.vr * dt;
      if (r.y > H + r.size || r.x < -r.size - 260 || r.x > W + r.size + 260) spawn(r, false);
      r.el.style.width = r.el.style.height = r.size + 'px';
      r.el.style.transform = `translate3d(${r.x - mx * r.depth * 30}px,${r.y - my * r.depth * 22}px,0) rotate(${r.rot}deg)`;
    });
    scene.style.opacity = String(1 - smooth(0.28, 0.6, p)); scene.style.transform = `scale(${1 + 0.3 * smooth(0, 0.6, p)})`;
    copy.style.opacity = String(1 - smooth(0, 0.16, p)); copy.style.transform = `translate3d(0,${-p * 120}px,0)`;
    const z = ease(clamp((p - 0.08) / 0.8)), scl = Math.exp(Math.log(zmax) * z);
    astro.style.transform = `translate3d(${dx * z + mx * 24 * (1 - z)}px,${dy * z + my * 18 * (1 - z)}px,0) rotate(${-7 * (1 - z)}deg) scale(${scl}) perspective(900px) rotateY(${mx * 24 * (1 - z)}deg)`;
    // Layers drift apart for depth and reassemble exactly as the zoom starts, so the visor stays aligned.
    const k = 1 - z;
    if (fine) parts.forEach(o => { o.el.style.transform = `translate3d(${mx * o.depth * k}px,${(my * o.depth * 0.6 + (rm ? 0 : Math.sin(now / 1100 + o.phase) * o.depth * 0.12)) * k}px,0) rotate(${Math.sin(now / 1400 + o.phase) * o.amp * k}deg)`; });
    visor.style.opacity = String(smooth(0.38, 0.62, p)); glint.style.opacity = String(1 - smooth(0.8, 0.97, p)); img.style.opacity = String(1 - smooth(0.58, 0.7, p)); img.style.visibility = p >= 0.7 ? 'hidden' : ''; scene.style.visibility = p >= 0.6 ? 'hidden' : '';
    enter.style.pointerEvents = p < 0.05 ? 'auto' : 'none';
    bloom.style.transform = `translate3d(${(W - bs) / 2}px,${(H - bs) / 2}px,0) scale(${Math.max(0.001, smooth(0.8, 0.99, p))})`;
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
  const vis = () => { if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const onResize = () => { if (fine || innerWidth !== W) resize(); }; // ignore the phone URL bar
  resize(); io.observe(wrap); raf = requestAnimationFrame(frame);
  addEventListener('resize', onResize); document.addEventListener('visibilitychange', vis);
  if (fine && !rm) addEventListener('pointermove', move, { passive: true });
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onResize); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', vis); };
}
