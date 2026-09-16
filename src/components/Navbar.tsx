import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar-root ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand */}
        <a href="#hero" className="navbar-brand">
          <div className="navbar-logo-icon">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="cyber-logo-svg">
              <defs>
                <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
                <linearGradient id="cyberFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.1" />
                </linearGradient>
                <filter id="cyberGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              
              {/* Outer Hexagonal Tech Crest */}
              <polygon
                points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
                fill="url(#cyberFill)"
                stroke="url(#cyberGrad)"
                strokeWidth="1.8"
                strokeLinejoin="round"
                className="logo-hex-outer"
              />
              
              {/* Inner Stylized Cyber N Monogram */}
              <path
                d="M12 24 V12 L24 24 V12"
                stroke="url(#cyberGrad)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="logo-n-path"
              />
              
              {/* Terminal Connection Nodes */}
              <circle cx="12" cy="12" r="1.6" fill="#00d4ff" />
              <circle cx="24" cy="24" r="1.6" fill="#c084fc" />
              <circle cx="18" cy="18" r="1.2" fill="#ffffff" filter="url(#cyberGlow)" />
            </svg>
          </div>
          <div className="navbar-logo-text">
            <span className="logo-name">NAVEEN<span className="text-accent">.R</span></span>
            <span className="logo-tag">CYBERSECURITY</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-item-link">
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Action */}
        <div className="navbar-cta-group">
          <a href="#contact" className="btn-nav-contact">
            <span>Get in Touch</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-drawer-btn"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get in Touch
          </a>
        </div>
      )}
    </nav>
  );
};
