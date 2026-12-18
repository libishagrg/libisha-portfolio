import { CircleCheck, ExternalLink, FolderGit2 } from 'lucide-react';
import Section from './Section';
import ProjectVisual from './ProjectVisual';
import { projects } from '../data/portfolio';
import './Projects.css';

export default function Projects() {
  return (
    <Section id="projects" eyebrow="03. Projects" title="QA Projects">
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.title} className="project-card">
            {project.image ? (
              <img
                className="project-image"
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
              />
            ) : (
              <ProjectVisual variant={index} />
            )}

            <div className="project-body">
              <p className="project-type">{project.type}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <ul className="project-points">
                {project.points.map((point) => (
                  <li key={point}>
                    <CircleCheck size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="project-tech" aria-label="Tools used">
                {project.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="project-links">
                {project.githubUrl && (
                  <a
                    className="btn btn-outline btn-sm"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FolderGit2 size={16} aria-hidden="true" /> GitHub
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    className="btn btn-outline btn-sm"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} aria-hidden="true" /> {project.liveLabel || 'Live Demo'}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {!project.githubUrl && (
                  <span className="project-soon">Repository link coming soon</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
