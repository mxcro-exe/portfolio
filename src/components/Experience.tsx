import React from 'react';
import { Briefcase, Calendar, MapPin, Award, CheckCircle2, Eye } from 'lucide-react';
import { experience } from '../data/portfolioData';

interface ExperienceProps {
  onViewCertificate: (certType: 'eduphoenix' | 'nux') => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onViewCertificate }) => {
  return (
    <section className="experience-clean-section" id="experience">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">CAREER MILESTONES</span>
          <h2 className="section-title-clean">
            Internships &amp; <span className="text-gradient">Industry Experience</span>
          </h2>
          <div className="section-title-bar"></div>
          <p className="section-desc-clean">
            Practical training and internship programs focused on Linux systems, vulnerability management, and cybersecurity fundamentals.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="exp-cards-container">
          {experience.map((item, idx) => (
            <div key={item.id} className={`exp-card-clean reveal reveal-delay-${(idx % 4) + 1}`}>
              <div className="exp-card-head">
                <div className="exp-role-title-wrap">
                  <span className="exp-type-badge">{item.type}</span>
                  <h3 className="exp-main-role">{item.role}</h3>
                  <h4 className="exp-company-name">{item.company}</h4>
                </div>

                <div className="exp-meta-pills">
                  <div className="meta-pill">
                    <Calendar size={14} className="text-accent" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="meta-pill">
                    <MapPin size={14} className="text-accent" />
                    <span>{item.location}</span>
                  </div>
                  {item.certNo && (
                    <div className="meta-pill font-mono">
                      <span>Cert ID: {item.certNo}</span>
                    </div>
                  )}
                </div>
              </div>

              <p className="exp-clean-desc">{item.description}</p>

              {/* Highlights */}
              <div className="exp-highlights-box">
                <span className="highlights-box-title">Key Responsibilities &amp; Learnings:</span>
                <ul className="exp-highlights-clean-list">
                  {item.highlights.map((hl, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div className="exp-tools-row">
                <span className="tools-title-mini">Applied Tools:</span>
                {item.tools.map((tool) => (
                  <span key={tool} className="exp-tool-badge">
                    {tool}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className="exp-footer-clean">
                <button
                  onClick={() =>
                    onViewCertificate(item.id === 'eduphoenix' ? 'eduphoenix' : 'nux')
                  }
                  className="btn-exp-cert"
                >
                  <Award size={16} />
                  <span>View Verified Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
