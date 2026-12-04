import { profile } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import './Hero.css';

function TypedTitle() {
  return (
    <div className="hero-typed">
      {useTypewriter(profile.title)}
      <span className="cursor" />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <h1>{profile.name}</h1>
        <TypedTitle />
        <p className="hero-lead">
          <span className="value">{profile.motto}</span>
        </p>
        <p className="hero-description">{profile.description}</p>
      </div>
      <div className="hero-status">
        <div className="hero-badge">
          <i />
          {profile.location}
        </div>
        <a className="hero-scroll" href="#skills" aria-label="Scroll down">
          scroll
          <b />
        </a>
      </div>
    </section>
  );
}
