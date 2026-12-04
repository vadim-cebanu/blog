// =============================================================
//  TOATE INFORMAȚIILE DIN PORTOFOLIU SUNT AICI.
//  Schimbă textul dintre ghilimele și salvează: pagina se
//  actualizează singură. Un câmp lăsat gol ('') = nesetat.
// =============================================================

// ---------- Date personale ----------
const BASE = import.meta.env.BASE_URL;

export const profile = {
  name: 'Vadim Cebanu',
  title: 'Fullstack Developer | DevSecOps Engineer',
  motto: 'Secure by default, shipped by design.',
  // textul mai lung de pe prima pagină
  description:
    'I build web applications with Angular, React and Django, and I take care of the infrastructure they run on. My work goes from the user interface and REST APIs to Docker containers, CI/CD pipelines and hardened Linux servers. Security is part of every step, from the first line of code to deployment.',
  role: 'fullstack developer (angular · react · django) → devsecops engineer',
  location: 'lower saxony, germany · open to uplengen area & remote',
  domain: 'vadimcebanu.dev',
  availability: 'Available · start by arrangement',
};

// ---------- Contact și linkuri ----------
export const links = {
  email: 'info@vadimcebanu.dev', // ex: 'nume@domeniu.de'
  phone: '+49 173 4001025',
  github: 'https://github.com/vadim-cebanu',
  linkedin: 'https://www.linkedin.com/in/cebanu-vadim/', // ex: 'https://www.linkedin.com/in/nume'
  cv: '', // pune PDF-ul în public/ și scrie BASE + 'cv.pdf'
};

// ---------- Impressum și Datenschutz ----------
// Cele goale apar evidențiate în text. phone este opțional.
export const legal = {
  street: '', // ex: 'Musterstraße 1'
  city: '', // ex: '26670 Uplengen'
  phone: '',
};

// ---------- Meniu ----------
// label = textul afișat (îl poți schimba); id = secțiunea din pagină (nu-l schimba)
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certs', label: 'Certificats' },
  { id: 'contact', label: 'Contact' },
];

// ---------- Skill-uri: nume + iconiță ----------
// icon: alege una dintre variantele de mai jos
export type IconName =
  | 'html' | 'css' | 'javascript' | 'typescript' | 'react' | 'angular' | 'sass' | 'tailwind'
  | 'python' | 'djangorest' | 'node' | 'postgresql' | 'firebase' | 'nginx' | 'docker' | 'kubernetes'
  | 'pentest' | 'cicd' | 'hardening' | 'compliance' | 'linux' | 'ssh';

export type Skill = { name: string; icon: IconName };

export const frontendSkills: Skill[] = [
  { name: 'HTML5', icon: 'html' },
  { name: 'CSS3', icon: 'css' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Angular', icon: 'angular' },
  { name: 'Sass', icon: 'sass' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
];

export const backendSkills: Skill[] = [
  { name: 'Python / Django', icon: 'python' },
  { name: 'Django REST', icon: 'djangorest' },
  { name: 'Node.js', icon: 'node' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Firebase', icon: 'firebase' },
  { name: 'NGINX', icon: 'nginx' },
];

export const devopsSkills: Skill[] = [
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'kubernetes' },
];

export const securitySkills: Skill[] = [
  { name: 'Penetration Testing', icon: 'pentest' },
  { name: 'CI/CD Security', icon: 'cicd' },
  { name: 'Server & Cloud Hardening', icon: 'hardening' },
  { name: 'Compliance', icon: 'compliance' },
  { name: 'Linux / SSH', icon: 'linux' },
];

// ---------- Proiecte ----------
// screenshot: pune imaginea în public/ și scrie '/nume.png'
// source: linkul repo-ului (gol = profilul tău GitHub)
// demo:   linkul aplicației live (gol = butonul live_demo nu apare)
export const projects = [
  { name: 'V-Server Setup', url: 'github: portfolio/v-server', desc: 'Hardened Ubuntu server: SSH key-only access, NGINX, documented end to end.', tags: ['Linux', 'SSH', 'NGINX', 'Hardening'], screenshot: BASE + 'projects/v-server.svg', source: 'https://github.com/vadim-cebanu/portfolio/tree/main/docs/projects/v-server', demo: '' },
  { name: 'Conduit Container', url: 'github: conduit', desc: 'Angular + Django + Postgres stack, fully dockerized and reproducible.', tags: ['Angular', 'Django', 'Docker', 'Compose'], screenshot: BASE + 'projects/conduit.jpg', source: 'https://github.com/vadim-cebanu/conduit', demo: '' },
  { name: 'OWASP Juice Shop', url: 'localhost:3000', desc: 'Offensive security practice: exploiting OWASP Top 10 vulnerabilities.', tags: ['OWASP', 'Pentest'], screenshot: BASE + 'projects/juice-shop.jpg', source: 'https://github.com/vadim-cebanu/portfolio/tree/main/docs/projects/juice-shop-master', demo: '' },
  { name: 'Coderr', url: 'coderr.vadimcebanu.dev', desc: 'Freelancer marketplace backend — offers, orders, reviews via REST.', tags: ['Django', 'DRF', 'PostgreSQL'], screenshot: BASE + 'projects/coderr.jpg', source: 'https://github.com/vadim-cebanu/CoderrBackend', demo: 'https://coderr.vadimcebanu.dev' },
  { name: 'Truck Signs API', url: 'github: truck-signs-api', desc: 'Containerized Django REST API with Postgres.', tags: ['Django', 'Docker', 'PostgreSQL'], screenshot: BASE + 'projects/truck-signs.jpg', source: 'https://github.com/vadim-cebanu/truck-signs-api', demo: '' },
  { name: 'Join', url: 'join.vadimcebanu.dev', desc: 'Kanban task manager with drag & drop and user login.', tags: ['JavaScript', 'Firebase'], screenshot: BASE + 'projects/join.jpg', source: 'https://github.com/vadim-cebanu/Join', demo: 'https://join.vadimcebanu.dev' },
];

// ---------- Certificate ----------
// file:      numele fișierului din src/assets/certs/ (fără extensie)
// verifyUrl: linkul de verificare (gol = nu apare)
export const certificates = [
  { name: 'Frontend Developer', file: 'frontend', issuer: 'Developer Akademie', verified: true, verifyUrl: '' },
  { name: 'Backend Developer', file: 'backend', issuer: 'Developer Akademie', verified: true, verifyUrl: '' },
  { name: 'DevSecOps Engineer', file: 'devsecops', issuer: 'Developer Akademie', verified: true, verifyUrl: '' },
];
