import { useEffect, useRef, useState } from 'react';
import './CertViewer.css';

export type CertFiles = { name: string; image: string };

type Props = CertFiles & { onClose: () => void };

// the certificate opened over the page; closes with ×, Esc or a click outside
export default function CertViewer({ name, image, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const close = () => setClosing(true);

  return (
    <dialog
      ref={ref}
      className={closing ? 'viewer closing' : 'viewer'}
      aria-label={name}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClose()}
    >
      <div className="viewer-bar">
        <span>{name}</span>
        <button type="button" onClick={close} aria-label="Close">×</button>
      </div>
      <img src={image} alt={name} />
    </dialog>
  );
}
