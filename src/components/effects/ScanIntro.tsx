import { useEffect, useState } from 'react';
import './ScanIntro.css';

type Box = { x: number; y: number; w: number; h: number; delay: number };
type Agent = { x: number; y: number; dx: number; dy: number; delay: number };

// blocurile marcate de fascicul
const targets = '.hero h1, .hero-typed, .hero-lead, .hero-description, .eyebrow, h2, .skills-row, .project, .cert';

// poziția fără transform-uri CSS (elementele sunt încă „zburate” în afară de animația de scroll)
function layoutRect(el: HTMLElement) {
  let left = 0;
  let top = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
    left += n.offsetLeft;
    top += n.offsetTop;
  }
  return { left: left - window.scrollX, top: top - window.scrollY, width: el.offsetWidth, height: el.offsetHeight };
}

// Intro: un fascicul de scanare trece peste pagină, „agenți” luminoși se împrăștie și
// încadrează blocurile vizibile. O singură dată pe sesiune.
export default function ScanIntro() {
  const [scene, setScene] = useState<{ boxes: Box[]; agents: Agent[] } | null>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('intro-seen')) return;
    } catch { /* fără sessionStorage: rulează de fiecare dată */ }

    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const boxes: Box[] = [...document.querySelectorAll<HTMLElement>(targets)]
      .map(layoutRect)
      .filter((r) => r.top < vh && r.top + r.height > 0 && r.width > 0)
      .map((r) => ({
        x: r.left - 6,
        y: r.top - 6,
        w: r.width + 12,
        h: r.height + 12,
        delay: 100 + (Math.max(0, r.top) / vh) * 1700, // exact când trece fasciculul
      }));

    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const agents: Agent[] = Array.from({ length: 28 }, () => ({
      x: rnd() * vw,
      y: rnd() * vh,
      dx: (rnd() - 0.5) * 260,
      dy: (rnd() - 0.5) * 200,
      delay: rnd() * 600,
    }));
    setScene({ boxes, agents });
    // flag-ul se pune la final, ca StrictMode (dublu efect în dev) să nu anuleze intro-ul
    const t = setTimeout(() => {
      try { sessionStorage.setItem('intro-seen', '1'); } catch { /* ignorat */ }
      setScene(null);
    }, 3200);
    return () => clearTimeout(t);
  }, []);

  if (!scene) return null;
  return (
    <div aria-hidden className="scan-overlay">
      <div className="scan-beam" />
      {scene.agents.map((a, i) => (
        <span
          key={i}
          className="agent"
          style={{ left: a.x, top: a.y, animationDelay: `${a.delay}ms`, '--dx': `${a.dx}px`, '--dy': `${a.dy}px` } as React.CSSProperties}
        />
      ))}
      {scene.boxes.map((b, i) => (
        <span key={i} className="scan-box" style={{ left: b.x, top: b.y, width: b.w, height: b.h, animationDelay: `${b.delay}ms` }} />
      ))}
    </div>
  );
}
