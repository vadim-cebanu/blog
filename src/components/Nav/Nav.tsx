import { useEffect, useState } from 'react';
import { navItems } from '../../data/portfolio';
import MobileNav from './MobileNav';
import './Nav.css';

// the section in the middle of the screen
function useActiveSection() {
  const [active, setActive] = useState(navItems[0].id);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const passed = navItems.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight / 2);
      // at the end of the page the last section is active, even if it is short
      setActive((scrollY >= max - 2 ? navItems[navItems.length - 1] : (passed.at(-1) ?? navItems[0])).id);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return active;
}

// dots on the right edge
export default function Nav() {
  const active = useActiveSection();

  return (
    <>
    <MobileNav active={active} />
    <nav className="dots-nav" aria-label="Main">
      {navItems.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={active === id ? 'dots-link active' : 'dots-link'} aria-current={active === id ? 'true' : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
    </>
  );
}
