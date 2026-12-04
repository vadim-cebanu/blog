import { type ReactNode, useEffect, useRef, useState } from 'react';
import { legal, links, profile } from '../../data/portfolio';
import '../Certs/CertViewer.css';
import './Legal.css';

// textele se deschid la adresele /#impressum și /#datenschutz
const pages = ['impressum', 'datenschutz'] as const;
type Page = (typeof pages)[number];

const fromHash = () => pages.find((p) => location.hash === `#${p}`) ?? null;

// un câmp necompletat apare evidențiat, ca să nu treacă neobservat
const field = (value: string, label: string): ReactNode => value || <mark>[{label}]</mark>;

function Address() {
  return (
    <p>
      {profile.name}
      <br />
      {field(legal.street, 'Straße und Hausnummer')}
      <br />
      {field(legal.city, 'PLZ und Ort')}
      <br />
      Deutschland
    </p>
  );
}

function Contact() {
  return (
    <p>
      E-Mail: {links.email ? <a href={`mailto:${links.email}`}>{links.email}</a> : field('', 'E-Mail')}
      {legal.phone && (
        <>
          <br />
          Telefon: {legal.phone}
        </>
      )}
    </p>
  );
}

function Impressum() {
  return (
    <>
      <h3>Angaben gemäß § 5 DDG</h3>
      <Address />
      <h3>Kontakt</h3>
      <Contact />
      <h3>Haftung für Links</h3>
      <p>
        Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese
        Inhalte ist stets der jeweilige Anbieter verantwortlich. Werden mir Rechtsverletzungen bekannt, entferne ich die
        betreffenden Links umgehend.
      </p>
      <h3>Urheberrecht</h3>
      <p>
        Die von mir erstellten Inhalte dieser Website unterliegen dem deutschen Urheberrecht. Logos und Marken Dritter
        gehören ihren jeweiligen Inhabern.
      </p>
    </>
  );
}

function Datenschutz() {
  return (
    <>
      <h3>1. Verantwortlicher</h3>
      <Address />
      <Contact />

      <h3>2. Aufruf der Website (Server-Logfiles)</h3>
      <p>
        Beim Aufruf dieser Website verarbeitet der Server technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit,
        aufgerufene Datei, Statuscode, übertragene Datenmenge, Referrer und User-Agent. Zweck ist die sichere und stabile
        Bereitstellung der Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Die
        Logfiles werden gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind.
      </p>

      <h3>3. Cloudflare</h3>
      <p>
        Diese Website nutzt Dienste der Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA, zur
        Auslieferung und Absicherung. Dabei wird insbesondere Ihre IP-Adresse verarbeitet. Rechtsgrundlage ist Art. 6
        Abs. 1 lit. f DSGVO. Eine Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework. Weitere
        Informationen: <a href="https://www.cloudflare.com/privacypolicy/">cloudflare.com/privacypolicy</a>
      </p>

      <h3>4. Cookies und Tracking</h3>
      <p>
        Ich setze keine Analyse- oder Marketing-Cookies und keine Tracking-Dienste ein. Schriften und Grafiken werden
        direkt von dieser Website geladen.
      </p>

      <h3>5. Kontaktaufnahme per E-Mail</h3>
      <p>
        Wenn Sie mir schreiben, verarbeite ich Ihre Angaben, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw.
        lit. f DSGVO). Die Daten werden gelöscht, sobald sie dafür nicht mehr erforderlich sind und keine gesetzlichen
        Aufbewahrungspflichten bestehen.
      </p>

      <h3>6. Externe Links</h3>
      <p>
        Links zu GitHub, LinkedIn und anderen Websites führen zu externen Anbietern. Erst beim Anklicken werden Daten an
        diese übertragen; es gelten deren Datenschutzerklärungen.
      </p>

      <h3>7. Ihre Rechte</h3>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Außerdem können Sie sich bei einer Aufsichtsbehörde
        beschweren, zum Beispiel bei der Landesbeauftragten für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159
        Hannover.
      </p>
    </>
  );
}

export default function Legal() {
  const [page, setPage] = useState<Page | null>(fromHash);
  const [closing, setClosing] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onHash = () => {
      setPage(fromHash());
      setClosing(false);
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (page && !ref.current?.open) ref.current?.showModal();
  }, [page]);

  if (!page) return null;

  const close = () => setClosing(true);
  const closed = () => {
    history.replaceState(null, '', location.pathname + location.search);
    setPage(null);
    setClosing(false);
  };
  const title = page === 'impressum' ? 'Impressum' : 'Datenschutzerklärung';

  return (
    <dialog
      ref={ref}
      className={closing ? 'viewer legal closing' : 'viewer legal'}
      aria-label={title}
      lang="de"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      onAnimationEnd={(e) => closing && e.target === e.currentTarget && closed()}
    >
      <div className="viewer-bar">
        <span>{title}</span>
        <button type="button" onClick={close} aria-label="Schließen">×</button>
      </div>
      <div className="legal-text">{page === 'impressum' ? <Impressum /> : <Datenschutz />}</div>
    </dialog>
  );
}
