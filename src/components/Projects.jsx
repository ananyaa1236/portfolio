import { useEffect, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.filterGroup === activeFilter;
  });

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="section-kicker">Featured Work</span>
            <h2 className="section-title" id="projects-heading">
              Things I&apos;ve Built
            </h2>
            <p className="section-subtitle">
              Turning ideas into digital experiences, one project at a time. Built applications,
              hackathon solutions, prototypes, and product concepts are clearly distinguished.
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by stage">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-pill ${activeFilter === filter.id ? 'is-active' : ''}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                <span className={`status-badge status-badge--${selectedProject.statusTone}`}>
                  {selectedProject.status}
                </span>
                <h3
                  id="project-modal-title"
                  style={{ fontSize: '1.45rem', marginTop: '0.55rem' }}
                >
                  {selectedProject.name}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {selectedProject.category}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-section">
              <h4>Overview</h4>
              <p>{selectedProject.description}</p>
            </div>

            <div className="modal-section">
              <h4>Problem Being Addressed</h4>
              <p>{selectedProject.problem}</p>
            </div>

            <div className="modal-section">
              <h4>Unique Selling Point (USP)</h4>
              <p>{selectedProject.usp}</p>
            </div>

            <div className="modal-section">
              <h4>{selectedProject.featuresLabel}</h4>
              <ul className="modal-feature-list">
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>{selectedProject.technologiesLabel}</h4>
              <div className="project-tags-wrap" style={{ marginTop: '0.45rem' }}>
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions" style={{ marginTop: '1.25rem' }}>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={14} />
                  Visit Live Demo
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={14} />
                  View GitHub Repository
                </a>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
