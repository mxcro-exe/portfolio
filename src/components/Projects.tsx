import React, { useState } from 'react';
import { Github, ExternalLink, Shield, Code, CheckCircle, FolderGit2 } from 'lucide-react';
import { projects } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Security Research & AI', 'Security Tool', 'Cryptography Research'];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="projects-clean-section" id="projects">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">PORTFOLIO WORK</span>
          <h2 className="section-title-clean">
            Featured <span className="text-gradient">Projects &amp; Systems</span>
          </h2>
          <div className="section-title-bar"></div>
          <p className="section-desc-clean">
            Real software systems engineered and published on GitHub. Focusing on offensive testing, endpoint telemetry, and cryptography.
          </p>
        </div>

        {/* Filter */}
        <div className="projects-filter-nav reveal reveal-delay-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`project-filter-btn ${filter === cat ? 'filter-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-clean-grid">
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className={`project-clean-card reveal reveal-delay-${(idx % 4) + 1}`}>
              {/* Card Header */}
              <div className="project-card-top">
                <span className="project-cat-tag">{project.category}</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github-link"
                  title="Open GitHub Repository"
                  aria-label="GitHub Repository"
                >
                  <Github size={18} />
                </a>
              </div>

              {/* Title & Subtitle */}
              <h3 className="project-clean-title">{project.title}</h3>
              <div className="project-clean-subtitle">{project.subtitle}</div>

              {/* Description */}
              <p className="project-clean-desc">{project.description}</p>

              {/* Key Highlights */}
              <div className="project-highlights-wrap">
                <span className="highlights-mini-title">Key Capabilities:</span>
                <ul className="project-highlights-list">
                  {project.highlights.map((hl, i) => (
                    <li key={i}>
                      <CheckCircle size={14} className="text-accent flex-shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Chips */}
              <div className="project-clean-tech-stack">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge-clean">
                    {t}
                  </span>
                ))}
              </div>

              {/* Card Action Link */}
              <div className="project-clean-footer">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-project-view"
                >
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
