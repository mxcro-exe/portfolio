import React from 'react';
import { X, ExternalLink, CheckCircle2, ShieldCheck, Download, Award } from 'lucide-react';
import { certifications } from '../data/portfolioData';

interface CertificateModalProps {
  certId: string | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certId, onClose }) => {
  if (!certId) return null;

  // Find the certificate
  const matched =
    certifications.find((c) => c.id === certId) ||
    certifications.find((c) => c.id.startsWith(certId)) ||
    certifications[0];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cert-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="cert-header-info">
            <div className="cert-badge-row">
              <span className="badge-verified">
                <ShieldCheck size={14} />
                <span>OFFICIALLY VERIFIED</span>
              </span>
              {matched.credentialId && (
                <span className="font-mono text-accent text-sm">ID: {matched.credentialId}</span>
              )}
            </div>
            <h3 className="cert-modal-title">{matched.name}</h3>
            <span className="cert-modal-org">{matched.issuer}</span>
          </div>

          <button onClick={onClose} className="modal-close-btn" aria-label="Close Certificate">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="cert-modal-body">
          {/* High-Resolution Certificate Document Image */}
          <div className="cert-image-frame">
            <img
              src={matched.image}
              alt={matched.name}
              className="cert-img-render"
            />
          </div>

          {/* Certificate Metadata & Breakdown */}
          <div className="cert-details-card">
            <div className="cert-meta-grid">
              <div>
                <span className="d-label">RECIPIENT:</span>
                <span className="d-val text-white font-bold">NAVEEN R</span>
              </div>
              <div>
                <span className="d-label">ISSUING ORGANIZATION:</span>
                <span className="d-val text-white">{matched.issuer}</span>
              </div>
              <div>
                <span className="d-label">ISSUE / EVENT DATE:</span>
                <span className="d-val text-accent font-mono">{matched.date}</span>
              </div>
              {matched.credentialId && (
                <div>
                  <span className="d-label">CREDENTIAL / CERTIFICATE ID:</span>
                  <span className="d-val font-mono text-accent">{matched.credentialId}</span>
                </div>
              )}
            </div>

            {matched.summary && (
              <p className="cert-modal-summary text-sm text-slate-300 mb-3 leading-relaxed">
                {matched.summary}
              </p>
            )}

            {matched.skills && matched.skills.length > 0 && (
              <div className="cert-highlights-box">
                <span className="highlights-heading">VERIFIED COMPETENCIES:</span>
                <ul>
                  {matched.skills.map((skill, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} className="text-success flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          {matched.verifyUrl && (
            <a
              href={matched.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Award size={15} />
              <span>Verify Online</span>
            </a>
          )}
          <a
            href={matched.image}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <ExternalLink size={15} />
            <span>Open High-Resolution</span>
          </a>
          <button onClick={onClose} className="btn btn-ghost">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
