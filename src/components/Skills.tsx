import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Code,
  Wrench,
  CheckCircle,
} from 'lucide-react';
import { skillsData, toolsList } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Offensive Security', 'Defensive & SOC', 'Applied Cryptography', 'Development & AI'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Offensive Security':
        return <ShieldAlert size={20} className="text-danger" />;
      case 'Defensive & SOC':
        return <ShieldCheck size={20} className="text-accent" />;
      case 'Applied Cryptography':
        return <Lock size={20} className="text-warning" />;
      default:
        return <Code size={20} className="text-success" />;
    }
  };

  const filteredClusters =
    activeTab === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeTab);

  return (
    <section className="skills-clean-section" id="skills">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">TECHNICAL CAPABILITIES</span>
          <h2 className="section-title-clean">
            Skills &amp; <span className="text-gradient">Security Toolchain</span>
          </h2>
          <div className="section-title-bar"></div>
          <p className="section-desc-clean">
            Practical offensive research, defensive engineering, and hands-on laboratory experience.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="skills-tab-nav reveal reveal-delay-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`skills-tab-btn ${activeTab === cat ? 'skills-tab-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-card-grid">
          {filteredClusters.map((cluster, idx) => (
            <div key={cluster.category} className={`skill-clean-card reveal reveal-delay-${(idx % 4) + 1}`}>
              <div className="skill-card-head">
                <div className="skill-card-icon-box">{getCategoryIcon(cluster.category)}</div>
                <h3 className="skill-card-category-title">{cluster.category}</h3>
              </div>

              <div className="skills-items-container">
                {cluster.skills.map((skill) => (
                  <div key={skill.name} className="skill-row-clean">
                    <div className="skill-row-top">
                      <span className="skill-clean-name">{skill.name}</span>
                      <span className="skill-clean-level">{skill.level}</span>
                    </div>
                    <p className="skill-clean-desc">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools Badges Cloud */}
        <div className="tools-cloud-card reveal reveal-delay-2">
          <div className="tools-cloud-header">
            <Wrench size={18} className="text-accent" />
            <span>PRIMARY SECURITY &amp; DEVELOPMENT TOOLS</span>
          </div>
          <div className="tools-badges-wrap">
            {toolsList.map((tool) => (
              <span key={tool} className="tool-clean-badge">
                <span className="tool-hash">#</span>
                <span>{tool}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
