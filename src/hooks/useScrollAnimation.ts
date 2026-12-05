import { useLayoutEffect } from 'react';

const targets = [
  '.hero h1', '.hero-typed', '.hero-lead', '.hero-description',
  '.eyebrow', 'h2', '.skills-row', '.project > *', '.cert', '.contact-body', 'footer',
].join(',');

// Sets data-in on visible elements and removes it once they leave the screen completely
export default function useScrollAnimation() {
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const enter = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.setAttribute('data-in', '')),
      { rootMargin: '0px 0px -6% 0px' },
    );
    // separate threshold for leaving, so elements do not flicker at the edge
    const leave = new IntersectionObserver(
      (entries) => entries.forEach((e) => !e.isIntersecting && e.target.removeAttribute('data-in')),
      { rootMargin: '40px 0px' },
    );

    document.querySelectorAll<HTMLElement>(targets).forEach((el) => {
      el.dataset.animate = '';
      const index = Array.from(el.parentElement!.children).indexOf(el);
      el.style.setProperty('--delay', `${Math.min(index, 4) * 90}ms`);
      enter.observe(el);
      leave.observe(el);
    });

    return () => {
      enter.disconnect();
      leave.disconnect();
    };
  }, []);
}
