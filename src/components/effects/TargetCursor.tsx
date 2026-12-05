import { useEffect, useRef } from 'react';
import './TargetCursor.css';

const CLICKABLE = 'a, button';
const SIZE = 36;

// “target” cursor: a dot at the mouse and four corners that snap onto links and buttons
export default function TargetCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // mouse only; on touch everything stays normal
    if (!matchMedia('(pointer: fine)').matches) return;
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let x = -100, y = -100, fx = x, fy = y, fw = SIZE, fh = SIZE, frame = 0, last = performance.now();
    let target: Element | null = null;

    const aim = (el: Element | null) => {
      target = el?.closest(CLICKABLE) ?? null;
      root.classList.toggle('cursor-hover', !!target);
    };

    const move = (e: PointerEvent) => {
      // on the first move the target appears right under the mouse, it does not fly in from the corner
      if (x < 0) [fx, fy] = [e.clientX, e.clientY];
      // the normal cursor disappears only after the first move, so the page is never left without one
      root.classList.add('has-cursor');
      x = e.clientX;
      y = e.clientY;
      // the dot moves immediately, without waiting for the next frame
      dot.current!.style.transform = `translate(${x}px, ${y}px)`;
      aim(e.target as Element);
    };

    // when scrolling without movement, the target must not stay stuck to a link that moved away
    const scroll = () => aim(document.elementFromPoint(x, y));

    const click = () => {
      const wave = document.createElement('span');
      wave.className = 'cursor-wave';
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;
      wave.onanimationend = () => wave.remove();
      document.body.append(wave);
    };

    const step = (time: number) => {
      frame = requestAnimationFrame(step);
      // same speed regardless of how many frames per second the browser manages
      const ease = calm ? 1 : 1 - Math.exp(-Math.max(0, time - last) / 40);
      last = time;
      let tx = x, ty = y, tw = SIZE, th = SIZE;
      if (target?.isConnected) {
        const r = target.getBoundingClientRect();
        [tx, ty, tw, th] = [r.left + r.width / 2, r.top + r.height / 2, r.width + 14, r.height + 14];
      }
      fx += (tx - fx) * ease;
      fy += (ty - fy) * ease;
      fw += (tw - fw) * ease;
      fh += (th - fh) * ease;
      const box = frameBox.current!.style;
      box.transform = `translate(${fx}px, ${fy}px)`;
      // the size is written only when it actually changes (otherwise the page recalculates for nothing)
      if (Math.abs(tw - fw) > 0.5 || Math.abs(th - fh) > 0.5 || box.width !== `${tw}px`) {
        if (Math.abs(tw - fw) <= 0.5) fw = tw;
        if (Math.abs(th - fh) <= 0.5) fh = th;
        box.width = `${fw}px`;
        box.height = `${fh}px`;
      }
    };

    addEventListener('pointermove', move);
    addEventListener('pointerdown', click);
    addEventListener('scroll', scroll, { passive: true });
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', click);
      removeEventListener('scroll', scroll);
      root.classList.remove('has-cursor', 'cursor-hover');
    };
  }, []);

  return (
    <div className="target-cursor" aria-hidden="true">
      <div ref={frameBox} className="cursor-frame"><i /></div>
      <div ref={dot} className="cursor-dot"><i /></div>
    </div>
  );
}
