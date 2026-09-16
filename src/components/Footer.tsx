import React from 'react';
import { Shield, Github, Instagram, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { personal } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-clean-root">
      <div className="container">
        <div className="footer-clean-content">
          {/* Brand */}
          <div className="footer-clean-brand">
            <div className="footer-clean-logo">
              <Shield size={20} className="text-accent" />
              <span className="footer-clean-name">
                NAVEEN<span className="text-accent">.R</span>
              </span>
            </div>
            <p className="footer-clean-sub">
              Cybersecurity Scholar &amp; Ethical Hacker • Paavai Engineering College
            </p>
          </div>

          {/* Social Row */}
          <div className="footer-social-row">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href={personal.instagram}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="Instagram"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="social-icon-btn"
              title="Email"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

            <a
              href={`tel:${personal.phone.replace(/\s+/g, '')}`}
              className="social-icon-btn"
              title="Phone"
              aria-label="Phone"
            >
              <Phone size={18} />
            </a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="btn-scroll-top"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        <div className="footer-clean-bottom">
          <span>© {new Date().getFullYear()} {personal.name}. Built for professional cybersecurity showcase.</span>
          <span>Paavai Engineering College (2023–2027)</span>
        </div>
      </div>
    </footer>
  );
};
