import useReveal from '../hooks/useReveal';
import './Section.css';

/** Shared wrapper for every page section: heading + fade-in animation. */
export default function Section({ id, eyebrow, title, children, className = '' }) {
  const [ref, visible] = useReveal();

  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <header className="section-header">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
