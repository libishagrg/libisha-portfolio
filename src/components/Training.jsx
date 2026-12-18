import { BookOpen } from 'lucide-react';
import Section from './Section';
import { training } from '../data/portfolio';
import './Training.css';

export default function Training() {
  return (
    <Section id="training" eyebrow="04. Training" title="Training & Learning" className="section-alt">
      <div className="training-card">
        <div className="training-head">
          <span className="training-icon">
            <BookOpen size={22} aria-hidden="true" />
          </span>
          <div>
            <h3>{training.title}</h3>
            <p className="training-org">
              {training.organization}
              {training.period && <span> · {training.period}</span>}
            </p>
          </div>
        </div>
        <p className="training-summary">{training.summary}</p>

        <ol className="timeline">
          {training.modules.map((module, i) => (
            <li key={module.title} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h4>{module.title}</h4>
                <p>{module.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
