import { backendSkills, devopsSkills, frontendSkills, securitySkills, type Skill } from '../../data/portfolio';
import SectionHeading from '../shared/SectionHeading';
import SkillIcon from '../shared/SkillIcon';
import './Skills.css';

const rows = [
  { color: 'skills-stack', skills: frontendSkills, reverse: false },
  { color: 'skills-stack', skills: [...backendSkills, ...devopsSkills], reverse: true },
  { color: 'skills-security', skills: securitySkills, reverse: false },
];

function Chip({ name, icon }: Skill) {
  return (
    <span className="skill">
      <span className="skill-icon">
        <SkillIcon name={icon} />
      </span>
      {name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading eyebrow="// 01 — capabilities" title="Build it. Ship it. Secure it." />
      <div className="skills-marquee">
        {rows.map((row, i) => (
          <div key={i} className={`skills-row ${row.color}`}>
            <div className={row.reverse ? 'skills-track reverse' : 'skills-track'}>
              {/* The second copy makes the loop continuous */}
              {[0, 1].map((copy) => (
                <div key={copy} className="skills-set" aria-hidden={copy === 1}>
                  {row.skills.map((s) => (
                    <Chip key={s.name} {...s} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
