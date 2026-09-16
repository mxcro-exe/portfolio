import React from 'react';
import { User, CheckCircle2, GraduationCap, Award, Briefcase, Terminal } from 'lucide-react';
import { aboutMe, education, personal } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        {/* Section Title */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">ABOUT ME</span>
          <h2 className="section-title-clean">
            Passionate About <span className="text-gradient">Securing the Digital Frontier</span>
          </h2>
          <div className="section-title-bar"></div>
        </div>

        <div className="about-grid">
          {/* Left Text Card */}
          <div className="about-text-card reveal reveal-delay-1">
            <h3 className="about-heading">
              B.E. Cybersecurity Student &amp; Security Practitioner
            </h3>

            <p className="about-p">{aboutMe.paragraph1}</p>
            <p className="about-p">{aboutMe.paragraph2}</p>

            <div className="about-key-points">
              <div className="key-point-item">
                <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                <div>
                  <strong>Kali Linux &amp; Toolchains:</strong> Comprehensive hands-on experience in penetration testing, network discovery, and vulnerability scanning.
                </div>
              </div>

              <div className="key-point-item">
                <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                <div>
                  <strong>Offensive Research &amp; RAT Analysis:</strong> Extensive testing and behavioral analysis of Remote Access Tools (mobile &amp; PC) to engineer better defenses.
                </div>
              </div>

              <div className="key-point-item">
                <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                <div>
                  <strong>AI &amp; Automation Integration:</strong> Daily power-user of modern AI tools to accelerate malware analysis, script generation, and forensic correlation.
                </div>
              </div>
            </div>
          </div>

          {/* Right Stats & Quick Facts Card */}
          <div className="about-stats-column reveal reveal-delay-2">
            <div className="stats-cards-grid">
              {aboutMe.stats.map((stat, idx) => (
                <div key={idx} className="stat-box">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Quick Education Snapshot */}
            <div className="about-edu-snapshot">
              <div className="edu-snap-header">
                <GraduationCap size={20} className="text-accent" />
                <div>
                  <h4 className="edu-snap-title">{education.institution}</h4>
                  <span className="edu-snap-sub">{education.degree} • {education.duration}</span>
                </div>
              </div>
              <div className="edu-snap-footer">
                <span className="cgpa-pill">CGPA: {education.cgpa} / 10.0</span>
                <span className="lang-pill">Languages: {personal.languages.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
