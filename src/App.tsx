import Certs from './components/Certs/Certs';
import Contact from './components/Contact/Contact';
import Hero from './components/Hero/Hero';
import Legal from './components/Legal/Legal';
import { LockIcon } from './components/shared/icons';
import MatrixRain from './components/effects/MatrixRain';
import Nav from './components/Nav/Nav';
import Projects from './components/Projects/Projects';
import TargetCursor from './components/effects/TargetCursor';
import Skills from './components/Skills/Skills';
import ScanIntro from './components/effects/ScanIntro';
import Scene3D from './components/effects/Scene3D';
import Sounds from './components/effects/Sounds';
import useScroll3D from './hooks/useScroll3D';
import useScrollAnimation from './hooks/useScrollAnimation';
import useTilt from './hooks/useTilt';

export default function App() {
  useScrollAnimation();
  useScroll3D();
  useTilt();

  return (
    <div className="page">
      <ScanIntro />
      <Scene3D />
      <MatrixRain />
      <Nav />
      <Sounds />
      <TargetCursor />
      <Legal />
      <Hero />
      <main className="container">
        <Skills />
        <Projects />
        <Certs />
        <Contact />
      </main>

      <div className="glass secure-badge">
        <LockIcon size={13} />
        Secure connection · TLS 1.3
      </div>
    </div>
  );
}
