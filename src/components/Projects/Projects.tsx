import { useState } from 'react';
import github from 'devicon/icons/github/github-original.svg';
import { type IconName, links, projects } from '../../data/portfolio';
import SectionHeading from '../shared/SectionHeading';
import SkillIcon from '../shared/SkillIcon';
import './Projects.css';

// logo-ul oficial al fiecărui tag (tagurile fără logo oficial nu se afișează)
const tagIcons: Record<string, IconName> = {
  Linux: 'linux', SSH: 'ssh', NGINX: 'nginx', Angular: 'angular', Django: 'djangorest', DRF: 'djangorest',
  Docker: 'docker', Compose: 'docker', PostgreSQL: 'postgresql', JavaScript: 'javascript', Firebase: 'firebase',
};

function ProjectLogos({ tags }: { tags: string[] }) {
  // un singur logo, chiar dacă două taguri îl împart (Docker + Compose)
  const logos = new Map<IconName, string>();
  for (const tag of tags) {
    const icon = tagIcons[tag];
    if (icon && !logos.has(icon)) logos.set(icon, tag);
  }
  return (
    <div className="project-logos">
      {[...logos].map(([icon, tag]) => (
        <span key={icon} className="skill-icon" role="img" aria-label={tag} title={tag}>
          <SkillIcon name={icon} />
        </span>
      ))}
    </div>
  );
}

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

// rânduri mari, imaginea alternează stânga / dreapta
export default function Projects() {
  // pe ecrane mici: proiectul deschis prin atingere (null = toate închise)
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="projects" className="section">
      <SectionHeading eyebrow="// 02 — deployments" title="Projects in production" />
      <div className="projects-list">
        {projects.map((p, i) => (
          <article key={p.name} className={open === i ? 'project open' : 'project'}>
            <div className="screenshot">
              {p.screenshot ? <img src={p.screenshot} alt={`Screenshot: ${p.name}`} /> : `[SCREENSHOT: ${p.name}]`}
            </div>
            <div>
              <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>
                <button type="button" className="project-toggle" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  {p.name}
                </button>
              </h3>
              <p>{p.desc}</p>
              <ProjectLogos tags={p.tags} />
              <div className="project-links">
                <a className="project-link" href={p.source || links.github}>
                  <img src={github} alt="" />
                  Code
                </a>
                {p.demo && (
                  <a className="project-link" href={p.demo}>
                    View
                    <ArrowIcon />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
