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
        <div className="footer-clean-content reveal">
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
              href={`https://t.me/${personal.telegram.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="Telegram"
              aria-label="Telegram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>

            <a
              href={personal.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title={`Discord Profile: ${personal.discord}`}
              aria-label="Discord Profile"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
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
