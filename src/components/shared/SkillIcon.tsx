import angular from 'devicon/icons/angular/angular-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import kubernetes from 'devicon/icons/kubernetes/kubernetes-original.svg';
import linux from 'devicon/icons/linux/linux-original.svg';
import node from 'devicon/icons/nodejs/nodejs-original.svg';
import python from 'devicon/icons/python/python-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import css from 'devicon/icons/css3/css3-original.svg';
import djangorest from 'devicon/icons/django/django-plain.svg';
import firebase from 'devicon/icons/firebase/firebase-original.svg';
import html from 'devicon/icons/html5/html5-original.svg';
import javascript from 'devicon/icons/javascript/javascript-original.svg';
import nginx from 'devicon/icons/nginx/nginx-original.svg';
import postgresql from 'devicon/icons/postgresql/postgresql-original.svg';
import ssh from 'devicon/icons/ssh/ssh-original.svg';
import sass from 'devicon/icons/sass/sass-original.svg';
import tailwind from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import type { ReactNode } from 'react';
import type { IconName } from '../../data/portfolio';
import './SkillIcon.css';

// The "ic-*" classes are animated in SkillIcon.css

// Official logos (devicon package) + each one's animation
const logos = {
  html: [html, 'ic-float'],
  css: [css, 'ic-float'],
  javascript: [javascript, 'ic-beat'],
  typescript: [typescript, 'ic-beat'],
  sass: [sass, 'ic-wiggle'],
  tailwind: [tailwind, 'ic-float'],
  djangorest: [djangorest, 'ic-beat'],
  postgresql: [postgresql, 'ic-wiggle'],
  firebase: [firebase, 'ic-beat'],
  nginx: [nginx, 'ic-beat'],
  react: [react, 'ic-spin'],
  angular: [angular, 'ic-float'],
  python: [python, 'ic-flip'],
  node: [node, 'ic-beat'],
  docker: [docker, 'ic-float'],
  kubernetes: [kubernetes, 'ic-spin'],
  linux: [linux, 'ic-wiggle'],
  ssh: [ssh, 'ic-float'],
};

// Concepts without an official logo: drawn here
const drawings: Record<Exclude<IconName, keyof typeof logos>, ReactNode> = {
  pentest: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 1v5M12 18v5M1 12h5M18 12h5" />
      <circle className="ic-pulse" cx="12" cy="12" r="2.5" fill="currentColor" />
    </>
  ),
  cicd: (
    <>
      <g className="ic-spin">
        <path d="M20 12a8 8 0 0 1-14 5.300M4 12a8 8 0 0 1 14-5.300" />
        <path d="M18 2.500v4.200h-4.200M6 21.500v-4.200h4.200" />
      </g>
      <circle className="ic-pulse" cx="12" cy="12" r="2" fill="currentColor" />
    </>
  ),
  hardening: (
    <>
      <path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z" />
      <path className="ic-draw" pathLength="1" d="M8.500 12l2.500 2.500 4.500-5" />
    </>
  ),
  compliance: (
    <>
      <path d="M9 4H5v18h14V4h-4M9 2h6v4H9z" />
      <path className="ic-draw" pathLength="1" d="M8 11l1.500 1.500L12 10M14 12h2M8 17l1.500 1.500L12 16M14 18h2" />
    </>
  ),
};

export default function SkillIcon({ name }: { name: IconName }) {
  if (name in logos) {
    const [src, animation] = logos[name as keyof typeof logos];
    return <img src={src} className={`${animation} logo-${name}`} width="28" height="28" alt="" />;
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {drawings[name as keyof typeof drawings]}
    </svg>
  );
}
