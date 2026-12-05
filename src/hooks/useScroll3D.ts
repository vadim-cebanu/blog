import { useLayoutEffect } from 'react';

type Variant = (p: number, k: number) => string;

// p: -1 (leaving at the top) … 0 (in frame) … 1 (entering from the bottom). Only transform + opacity => compositor only, no layout.
const variants: Variant[] = [
  (p, k) => `perspective(1400px) rotateX(${p * -16 * k}deg) translateZ(${-Math.abs(p) * 220}px)`, // tilt
  (p, k) => `perspective(1400px) rotateY(${p * 20 * k}deg) translateX(${p * 6}%) translateZ(${-Math.abs(p) * 160}px)`, // side flip
  (p, k) => `perspective(1400px) scale(${1 - Math.abs(p) * 0.16}) rotateX(${p * 10 * k}deg) rotateZ(${p * -2.5 * k}deg)`, // zoom + tilt
  (p, k) => `perspective(1400px) rotateY(${p * -20 * k}deg) translateX(${p * -6}%) translateZ(${-Math.abs(p) * 160}px)`, // reverse flip
];

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

interface Item { el: HTMLElement; top: number; height: number; variant: Variant; hero: boolean; cur: number }

// 3D animations tied directly to the scroll position (continuous progress, not time-triggered)
export default function useScroll3D() {
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>('.hero-inner, .section, .contact-section'));
    const items: Item[] = els.map((el, i) => ({
      el, top: 0, height: 0, cur: 0, hero: el.classList.contains('hero-inner'),
      variant: variants[i % variants.length],
    }));
    items.forEach((it) => { it.el.style.willChange = 'transform, opacity'; });

    let vh = innerHeight;
    let k = innerWidth < 860 ? 0.6 : 1;
    let raf = 0;

    const measure = () => {
      vh = innerHeight;
      k = innerWidth < 860 ? 0.6 : 1;
      // measure without transform to get the real position in the document
      items.forEach((it) => { it.el.style.transform = 'none'; });
      items.forEach((it) => {
        const r = it.el.getBoundingClientRect();
        it.top = r.top + scrollY;
        it.height = r.height;
      });
      items.forEach((it) => { it.cur = NaN; });
      schedule();
    };

    const target = (it: Item) => {
      const top = it.top - scrollY;
      const bottom = top + it.height;
      if (it.hero) return clamp(-scrollY / (vh * 0.9)) * 1; // only leaves
      if (top > vh * 0.35) return clamp((top - vh * 0.35) / (vh * 0.65));
      if (bottom < vh * 0.65) return clamp(-(vh * 0.65 - bottom) / (vh * 0.65));
      return 0;
    };

    const frame = () => {
      raf = 0;
      let busy = false;
      for (const it of items) {
        const goal = target(it);
        const visible = it.top - scrollY < vh * 1.5 && it.top + it.height - scrollY > -vh * 0.5;
        if (!visible && !Number.isNaN(it.cur) && it.cur === goal) continue;
        // smooth interpolation => fluid motion even if the scroll jumps
        const next = Number.isNaN(it.cur) ? goal : it.cur + (goal - it.cur) * 0.18;
        it.cur = Math.abs(goal - next) < 0.0005 ? goal : next;
        if (it.cur !== goal) busy = true;
        const p = it.cur;
        if (p === 0) {
          it.el.style.transform = '';
          it.el.style.opacity = '';
        } else {
          it.el.style.transform = it.hero
            ? `perspective(1400px) rotateX(${-p * 14 * k}deg) translateZ(${-Math.abs(p) * 260}px) translateY(${-p * 6}%)`
            : it.variant(p, k);
          it.el.style.opacity = String(1 - Math.abs(p) * 0.65);
        }
      }
      if (busy) schedule();
    };

    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };

    measure();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', measure);
      ro.disconnect();
      items.forEach((it) => { it.el.style.transform = ''; it.el.style.opacity = ''; it.el.style.willChange = ''; });
    };
  }, []);
}
