import { useEffect, useRef } from 'react';
import './TargetCursor.css';

const CLICKABLE = 'a, button';
const SIZE = 36;

// cursor „țintă”: punct la mouse și patru colțuri care se prind pe linkuri și butoane
export default function TargetCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // doar cu mouse; pe touch rămâne totul normal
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
      // la prima mișcare ținta apare direct sub mouse, nu zboară din colț
      if (x < 0) [fx, fy] = [e.clientX, e.clientY];
      // cursorul normal dispare abia după prima mișcare, ca să nu rămână pagina fără niciunul
      root.classList.add('has-cursor');
      x = e.clientX;
      y = e.clientY;
      // punctul se mută imediat, fără să aștepte următorul cadru
      dot.current!.style.transform = `translate(${x}px, ${y}px)`;
      aim(e.target as Element);
    };

    // la scroll fără mișcare, ținta nu trebuie să rămână prinsă de un link care a plecat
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
      // aceeași viteză indiferent de câte cadre pe secundă reușește browserul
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
      // dimensiunea se scrie doar când chiar se schimbă (altfel recalculează pagina degeaba)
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
