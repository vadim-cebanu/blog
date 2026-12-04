import { type CSSProperties, useEffect, useState } from 'react';
import { links, navItems, profile } from '../../data/portfolio';
import './MobileNav.css';

// meniul pentru ecrane înguste: bară sus și ecran plin cu tăietură diagonală
export default function MobileNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    // dacă fereastra se lărgește cu meniul deschis, pagina nu trebuie să rămână blocată
    const wide = matchMedia('(min-width: 861px)');
    const onWide = () => wide.matches && setOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const social = [
    ['GitHub', links.github],
    ['LinkedIn', links.linkedin],
    ['Email', links.email && `mailto:${links.email}`],
  ].filter(([, href]) => href);

  // --i = ordinea, pentru întârzierea în cascadă
  const order = (i: number) => ({ '--i': i }) as CSSProperties;

  return (
    <div className={open ? 'mnav open' : 'mnav'}>
      <a href="#home" className="mnav-name" onClick={close}>{profile.name}</a>
      <button type="button" className="mnav-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className="mnav-panel" aria-label="Main">
        {navItems.map(({ id, label }, i) => (
          <a key={id} href={`#${id}`} className={active === id ? 'mnav-link on' : 'mnav-link'} style={order(i)} onClick={close}>
            <small>0{i + 1}</small>
            {label}
          </a>
        ))}
        <div className="mnav-social" style={order(navItems.length)}>
          {social.map(([name, href]) => (
            <a key={name} href={href}>{name}</a>
          ))}
        </div>
      </nav>
    </div>
  );
}
