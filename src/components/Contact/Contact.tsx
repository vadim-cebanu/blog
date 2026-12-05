import github from 'devicon/icons/github/github-original.svg';
import linkedin from 'devicon/icons/linkedin/linkedin-original.svg';
import { links, navItems, profile } from '../../data/portfolio';
import SectionHeading from '../shared/SectionHeading';
import './Contact.css';

const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

// a contact is shown only if it is filled in src/data/portfolio.ts
const items = [
  { name: 'Email', href: links.email && `mailto:${links.email}`, icon: <Icon path="M3 6h18v12H3zM3 7l9 7 9-7" /> },
  { name: 'Phone', href: links.phone && `tel:${links.phone.replace(/\s/g, '')}`, icon: <Icon path="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /> },
  { name: 'GitHub', href: links.github, icon: <img className="contact-github" src={github} alt="" /> },
  { name: 'LinkedIn', href: links.linkedin, icon: <img src={linkedin} alt="" /> },
  { name: 'CV', href: links.cv, icon: <Icon path="M12 3v12M7 11l5 5 5-5M5 21h14" /> },
].filter((item) => item.href);

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <SectionHeading eyebrow="// 04 — contact" title="Let's work together." />
      <div className="contact-body">
        <p className="contact-lead">Open to new opportunities. Send a message or take a look at my work.</p>
        <p className="contact-location">{profile.location}</p>
        <p className="contact-status"><i />{profile.availability}</p>
        <div className="contact-list">
          {items.map((item) => (
            <a key={item.name} className="contact-item" href={item.href}>
              {item.icon}
              {item.name}
            </a>
          ))}
        </div>
      </div>
      <footer>
        <div className="footer-grid">
          <div>
            <p className="footer-brand"><span className="green">~/</span>{profile.domain}</p>
            <p>{profile.title}. Build it, ship it, secure it.</p>
          </div>
          <div>
            <p className="footer-title">Pages</p>
            <ul>
              {navItems.map((n) => (
                <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-title">Contact</p>
            <ul>
              {links.email && <li><a href={`mailto:${links.email}`}>{links.email}</a></li>}
              {links.phone && <li><a href={`tel:${links.phone.replace(/\s/g, '')}`}>{links.phone}</a></li>}
              <li>{profile.location}</li>
              <li><a href={links.github}>GitHub</a> · <a href={links.linkedin}>LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {profile.name} </span>
          <span>
            <a href="#impressum">Impressum</a> · <a href="#datenschutz">Datenschutz</a>
          </span>
        </div>
      </footer>
    </section>
  );
}
