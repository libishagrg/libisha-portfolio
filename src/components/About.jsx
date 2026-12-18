import { GraduationCap, MapPin, Search, Target } from 'lucide-react';
import Section from './Section';
import { about, profile } from '../data/portfolio';
import './About.css';

const FACTS = [
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: GraduationCap, label: 'Education', value: 'IT student, King\u2019s College' },
  { icon: Search, label: 'Focus', value: 'Manual, Automation, API & Performance Testing' },
  { icon: Target, label: 'Looking for', value: 'QA Internship & Junior QA Engineer roles' },
];

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="About Me">
      <div className="about-grid">
        <div className="about-text">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ul className="about-facts">
          {FACTS.map(({ icon: Icon, label, value }) => (
            <li key={label}>
              <span className="fact-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
