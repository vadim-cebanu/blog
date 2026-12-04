import './SectionHeading.css';
export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
    </>
  );
}
