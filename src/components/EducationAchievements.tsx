import React from 'react';
import { GraduationCap, Trophy, Award, CheckCircle, BookOpen } from 'lucide-react';
import { education, achievements } from '../data/portfolioData';

export const EducationAchievements: React.FC = () => {
  return (
    <section className="education-clean-section" id="education">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">ACADEMICS &amp; HONORS</span>
          <h2 className="section-title-clean">
            Education &amp; <span className="text-gradient">Achievements</span>
          </h2>
          <div className="section-title-bar"></div>
        </div>

        <div className="edu-achieve-grid">
          {/* Education Card */}
          <div className="clean-feature-card reveal reveal-delay-1">
            <div className="card-top-icon-row">
              <div className="feature-icon-box">
                <GraduationCap size={24} className="text-accent" />
              </div>
              <div>
                <span className="card-mini-tag">UNDERGRADUATE DEGREE</span>
                <h3 className="card-main-heading">{education.degree}</h3>
                <h4 className="card-sub-heading">{education.institution}</h4>
              </div>
            </div>

            {/* CGPA Bar */}
            <div className="cgpa-clean-card">
              <div className="cgpa-left-col">
                <span className="cgpa-text-label">Cumulative GPA</span>
                <span className="cgpa-text-val">{education.cgpa} <span className="cgpa-max">/ 10.0</span></span>
              </div>
              <div className="cgpa-right-col">
                <span className="cgpa-status-badge">First Class</span>
                <span className="cgpa-duration">{education.duration} • {education.location}</span>
              </div>
            </div>

            {/* Subjects */}
            <div className="edu-subjects-box">
              <span className="subjects-title">Key Academic Subjects:</span>
              <div className="subjects-chips-grid">
                {education.coreSubjects.map((sub) => (
                  <div key={sub} className="subject-chip">
                    <CheckCircle size={14} className="text-accent flex-shrink-0" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievement Card */}
          <div className="clean-feature-card reveal reveal-delay-2">
            <div className="card-top-icon-row">
              <div className="feature-icon-box icon-box-warning">
                <Trophy size={24} className="text-warning" />
              </div>
              <div>
                <span className="card-mini-tag">PROJECT EXPO COMPETITION</span>
                <h3 className="card-main-heading">{achievements[0].title}</h3>
                <h4 className="card-sub-heading">{achievements[0].organization}</h4>
              </div>
            </div>

            {/* Award highlight */}
            <div className="award-clean-highlight">
              <Award size={24} className="text-warning flex-shrink-0" />
              <div>
                <div className="award-clean-title">{achievements[0].award}</div>
                <p className="award-clean-desc">{achievements[0].description}</p>
              </div>
            </div>

            {/* Highlights breakdown */}
            <div className="achieve-meta-rows">
              <div className="achieve-meta-row">
                <span className="meta-label">Event:</span>
                <span className="meta-value">{achievements[0].event}</span>
              </div>
              <div className="achieve-meta-row">
                <span className="meta-label">Institution:</span>
                <span className="meta-value">{achievements[0].organization}</span>
              </div>
              <div className="achieve-meta-row">
                <span className="meta-label">Core Focus:</span>
                <span className="meta-value">Cybersecurity System Design &amp; Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
