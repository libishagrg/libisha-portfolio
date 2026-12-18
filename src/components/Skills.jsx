import { Bot, ClipboardCheck, Gauge, Network, Wrench } from 'lucide-react';
import Section from './Section';
import { skillGroups } from '../data/portfolio';
import './Skills.css';

// Maps the "icon" value in data/portfolio.js to a Lucide icon
const ICONS = {
  manual: ClipboardCheck,
  automation: Bot,
  api: Network,
  performance: Gauge,
  tools: Wrench,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02. Skills" title="Technical Skills" className="section-alt">
      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = ICONS[group.icon] ?? Wrench;
          return (
            <article key={group.title} className="skill-card">
              <div className="skill-card-head">
                <span className="skill-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-tags">
                {group.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
