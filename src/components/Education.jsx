import { GraduationCap } from 'lucide-react';
import Section from './Section';
import { education } from '../data/portfolio';
import './Education.css';

export default function Education() {
  return (
    <Section id="education" eyebrow="05. Education" title="Education">
      <div className="education-list">
        {education.map((item) => (
          <article key={item.school} className="education-card">
            <span className="education-icon">
              <GraduationCap size={24} aria-hidden="true" />
            </span>
            <div>
              <h3>{item.school}</h3>
              <p className="education-degree">{item.degree}</p>
              <p className="education-period">{item.period}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
