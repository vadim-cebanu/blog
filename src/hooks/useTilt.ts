import { useEffect } from 'react';

// Înclinare 3D + lumină sub cursor pe capturile de ecran. Ascultă pe .project (capturile
// au pointer-events: none pe desktop) și scrie doar variabile CSS (--rx --ry --mx --my).
export default function useTilt(max = 6) {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const reset = (shot: HTMLElement) => {
      shot.style.setProperty('--rx', '0deg');
      shot.style.setProperty('--ry', '0deg');
    };
    const onMove = (e: PointerEvent) => {
      const project = (e.target as Element).closest('.project');
      const shot = project?.querySelector<HTMLElement>('.screenshot');
      if (!shot) return;
      const r = shot.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      shot.style.setProperty('--mx', `${x * 100}%`);
      shot.style.setProperty('--my', `${y * 100}%`);
      shot.style.setProperty('--ry', `${(x - 0.5) * max * 2}deg`);
      shot.style.setProperty('--rx', `${(0.5 - y) * max * 2}deg`);
    };
    const onLeave = (e: PointerEvent) => {
      const shot = (e.target as Element).closest('.project')?.querySelector<HTMLElement>('.screenshot');
      if (shot) reset(shot);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onLeave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onLeave);
    };
  }, [max]);
}
