// Sunete retro, generate în browser (fără fișiere audio).
import { useEffect, useState } from 'react';
import { navItems } from '../../data/portfolio';
import './Sounds.css';

type Kind = 'open' | 'close' | 'click' | 'section' | 'dot';
// sunetele de secțiune (la scroll) și de pe punctele din meniu sunt mai tari
const BOOST: Partial<Record<Kind, number>> = { section: 3, dot: 3 };
// o notă: [frecvență (Hz), întârziere (s), durată (s)]
type Note = [number, number, number];

const VOLUME = 0.05;
const notes: Record<Kind, Note[]> = {
  open: [[262, 0, 0.06], [330, 0.06, 0.06], [392, 0.12, 0.06], [523, 0.18, 0.12]],
  close: [[523, 0, 0.06], [392, 0.06, 0.06], [262, 0.12, 0.1]],
  click: [[988, 0, 0.035]],
  section: [[659, 0, 0.08], [988, 0.08, 0.2]],
  dot: [[784, 0, 0.09], [1175, 0.08, 0.18]],
};

let context: AudioContext | undefined;

function play(kind: Kind) {
  context ??= new AudioContext();
  void context.resume();
  const now = context.currentTime;
  for (const [frequency, delay, length] of notes[kind]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'square';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, now + delay);
    gain.gain.exponentialRampToValueAtTime(VOLUME * (BOOST[kind] ?? 1), now + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + length);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now + delay);
    oscillator.stop(now + delay + length + 0.02);
  }
}

// ce sunet merită un click, după elementul apăsat
function kindOf(target: Element): Kind | null {
  if (target.closest('.sound-toggle')) return null;
  if (target.matches('dialog') || target.closest('.viewer-bar button')) return 'close';
  if (target.closest('.cert-open, a[href="#impressum"], a[href="#datenschutz"]')) return 'open';
  const menu = target.closest('.mnav-toggle');
  if (menu) return menu.getAttribute('aria-expanded') === 'true' ? 'close' : 'open';
  return target.closest('a, button') ? 'click' : null;
}

export default function Sounds() {
  const [muted, setMuted] = useState(() => localStorage.getItem('muted') === '1');

  useEffect(() => {
    if (muted) return;
    const onClick = (e: Event) => {
      const kind = kindOf(e.target as Element);
      if (kind) play(kind);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.querySelector('dialog[open], .mnav.open')) play('close');
    };
    // secțiunea aflată la mijlocul ecranului (aceeași regulă ca în meniu)
    const current = () =>
      navItems.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight / 2).at(-1)?.id;
    let section = current();
    const onScroll = () => {
      const next = current();
      if (next === section) return;
      section = next;
      // browserul permite sunet abia după un click sau o tastă
      if (navigator.userActivation?.hasBeenActive ?? true) play('section');
    };
    addEventListener('scroll', onScroll, { passive: true });
    // mouse-ul intră pe un punct din meniu, pe un certificat sau pe un link de la proiecte și contact
    const onOver = (e: PointerEvent) => {
      const dot = (e.target as Element).closest('.dots-link, .cert, .project-link, .contact-item');
      if (!dot || dot.contains(e.relatedTarget as Node | null)) return;
      if (navigator.userActivation?.hasBeenActive ?? true) play('dot');
    };
    addEventListener('pointerover', onOver);
    // faza de captură: citim starea dinainte ca React s-o schimbe
    addEventListener('click', onClick, true);
    addEventListener('keydown', onKey, true);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('pointerover', onOver);
      removeEventListener('click', onClick, true);
      removeEventListener('keydown', onKey, true);
    };
  }, [muted]);

  const toggle = () => {
    localStorage.setItem('muted', muted ? '0' : '1');
    if (muted) play('open');
    setMuted(!muted);
  };

  return (
    <button type="button" className="glass sound-toggle" onClick={toggle} aria-pressed={!muted} aria-label="Sound">
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
