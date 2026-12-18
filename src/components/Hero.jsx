import { ArrowRight, Download, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import TestRunnerVisual from './TestRunnerVisual';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <p className="hero-greeting">Hi, I&apos;m {profile.name}.</p>
          <h1 id="hero-title" className="hero-title">
            Aspiring QA Engineer <span className="sr-only">|</span>{' '}
            <span className="hero-highlight">Ensuring Quality Through Testing.</span>
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={profile.resumeUrl} className="btn btn-outline" download>
              <Download size={18} aria-hidden="true" /> Download Resume
            </a>
          </div>

          <p className="hero-location">
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </p>
        </div>

        <TestRunnerVisual />
      </div>
    </section>
  );
}
