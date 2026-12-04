import { useState } from 'react';
import { certificates } from '../../data/portfolio';
import CertViewer, { type CertFiles } from './CertViewer';
import SectionHeading from '../shared/SectionHeading';
import './Certs.css';

// imaginile din src/assets/certs/ sunt găsite automat; PDF-urile nu se publică
const files = import.meta.glob<string>('../../assets/certs/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const find = (id: string) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((ext) => files[`../../assets/certs/${id}.${ext}`]).find(Boolean);

// cronologie orizontală; verified: false = punct gol și linie punctată
export default function Certs() {
  const [open, setOpen] = useState<CertFiles | null>(null);

  return (
    <section id="certs" className="section">
      <SectionHeading eyebrow="// 03 — credentials" title="Verified credentials" />
      <ol className="certs-line">
        {certificates.map((c) => {
          const image = find(c.file);
          return (
            <li key={c.name} className={c.verified ? 'cert' : 'cert pending'}>
              <small>{c.verified ? 'VERIFIED' : 'IN PROGRESS'}</small>
              <h3>{c.name}</h3>
              <p>{c.issuer}</p>
              {image && (
                <button type="button" className="cert-open" onClick={() => setOpen({ name: c.name, image })}>
                  view certificate
                </button>
              )}
              {/* linkul apare doar când există o adresă */}
              {c.verifyUrl && <a href={c.verifyUrl}>verify ↗</a>}
            </li>
          );
        })}
      </ol>
      {open && <CertViewer {...open} onClose={() => setOpen(null)} />}
    </section>
  );
}
