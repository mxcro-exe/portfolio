import React from 'react';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, Eye, Calendar, Building2 } from 'lucide-react';
import { certifications } from '../data/portfolioData';

interface CertificationsProps {
  onViewCertificate: (certId: string) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onViewCertificate }) => {
  return (
    <section className="certifications-clean-section" id="certifications">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean reveal">
          <span className="section-eyebrow">VERIFIED CREDENTIALS</span>
          <h2 className="section-title-clean">
            Certifications &amp; <span className="text-gradient">Accreditations</span>
          </h2>
          <div className="section-title-bar"></div>
          <p className="section-desc-clean">
            Officially verified cybersecurity, AI, and technical credentials. Click any certificate to inspect full credentials and official documentation.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certs-clean-grid">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className={`cert-minimal-card reveal reveal-delay-${(idx % 4) + 1}`}
              onClick={() => onViewCertificate(cert.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onViewCertificate(cert.id);
                }
              }}
            >
              <div className="cert-card-left-glow"></div>

              <div className="cert-card-content">
                <div className="cert-top-badge-row">
                  <span className="cert-verified-pill">
                    <ShieldCheck size={14} className="text-success" />
                    <span>VERIFIED CREDENTIAL</span>
                  </span>
                  {cert.credentialId && (
                    <span className="cert-id-tag font-mono">ID: {cert.credentialId}</span>
                  )}
                </div>

                {/* Main Name as requested */}
                <h3 className="cert-display-name">{cert.name}</h3>

                {/* Organization & Date */}
                <div className="cert-issuer-row">
                  <div className="issuer-item">
                    <Building2 size={15} className="text-accent" />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="issuer-item">
                    <Calendar size={14} className="text-accent" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Click CTA Indicator */}
                <div className="cert-click-prompt">
                  <Eye size={15} />
                  <span>Click to view official certificate &amp; details</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
