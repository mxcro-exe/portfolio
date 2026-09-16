import React, { useState, useEffect } from 'react';
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  FileText,
  Shield,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personal } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-clean" id="hero">
      <div className="container hero-clean-container">
        {/* Left Content Column */}
        <div className="hero-info-column reveal reveal-delay-1">
          {/* Availability Badge */}
          <div className="hero-avail-pill">
            <span className="avail-dot"></span>
            <span>{personal.availability}</span>
          </div>

          <h2 className="hero-greeting">Hi there, I'm</h2>
          <h1 className="hero-name-clean">
            {personal.name} <span className="hero-accent-dot">.</span>
          </h1>

          {/* Dynamic Animated Role */}
          <div className="hero-role-rotator">
            <span className="role-prefix">I am a </span>
            <span className="role-animated-text">{personal.roles[currentRoleIndex]}</span>
          </div>

          <p className="hero-clean-bio">{personal.bio}</p>

          {/* Location */}
          <div className="hero-location-row">
            <MapPin size={16} className="text-accent" />
            <span>{personal.location}</span>
          </div>

          {/* SOCIAL ICONS ROW with GitHub, LinkedIn, Instagram, Discord, WhatsApp, Email, Phone */}
          <div className="hero-socials-row">
            {/* GitHub */}
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>

            {/* LinkedIn */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>

            {/* Instagram */}
            <a
              href={personal.instagram}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title="Instagram Profile"
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>

            {/* Telegram */}
            <a
              href={`https://t.me/${personal.telegram.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title={`Telegram: @${personal.telegram.replace('@', '')}`}
              aria-label="Telegram"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>

            {/* Discord */}
            <a
              href={personal.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title={`Discord Profile: ${personal.discord}`}
              aria-label="Discord Profile"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href={personal.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              title={`WhatsApp: ${personal.phone}`}
              aria-label="WhatsApp"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.3-.778.98-.954 1.18-.176.2-.351.226-.653.075-.301-.15-1.272-.469-2.423-1.496-.897-.8-1.503-1.788-1.679-2.089-.176-.3-.019-.463.132-.613.136-.135.301-.351.452-.527.15-.176.2-.3.301-.501.1-.2.05-.376-.025-.526-.075-.15-.678-1.634-.929-2.238-.244-.589-.493-.509-.678-.519-.176-.01-.377-.01-.578-.01-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.512 1.079 2.913 1.23 3.114c.15.2 2.124 3.244 5.145 4.549.719.31 1.28.496 1.718.636.723.23 1.381.198 1.901.12.58-.088 1.78-.728 2.031-1.431.251-.703.251-1.305.176-1.431-.076-.126-.277-.201-.578-.351zM12.042 21.936c-1.815 0-3.593-.49-5.147-1.417l-.369-.219-3.827 1.004 1.021-3.73-.24-.383A9.907 9.907 0 0 1 2.14 12.012c0-5.467 4.45-9.914 9.909-9.914 2.645 0 5.132 1.031 6.999 2.9 1.867 1.868 2.894 4.354 2.893 7.001 0 5.468-4.45 9.915-9.909 9.915zM20.52 3.483C18.258 1.218 15.247 0 12.042 0 5.46 0 .101 5.358.099 11.942c0 2.105.549 4.159 1.594 5.973L0 24l6.262-1.642a11.905 11.905 0 0 0 5.779 1.49h.005c6.581 0 11.94-5.359 11.943-11.944 0-3.193-1.242-6.196-3.469-8.421z"/>
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="social-icon-btn"
              title={`Send Email to ${personal.email}`}
              aria-label="Email"
            >
              <Mail size={19} />
            </a>

            {/* Phone */}
            <a
              href={`tel:${personal.phone.replace(/\s+/g, '')}`}
              className="social-icon-btn"
              title={`Call ${personal.phone}`}
              aria-label="Phone"
            >
              <Phone size={19} />
            </a>
          </div>

          {/* Action CTAs */}
          <div className="hero-cta-row">
            <a href="#projects" className="btn-hero-primary">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            <a href="#contact" className="btn-hero-secondary">
              <span>Contact Me</span>
            </a>

            <a
              href={personal.resume || '#'}
              download
              className="btn-hero-outline"
              title="Download Resume PDF"
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Right Photo Column with Interactive Mouse Glow */}
        <div className="hero-photo-column reveal reveal-delay-2">
          <div
            className="photo-card-wrapper"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
              e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.setProperty('--mouse-x', '50%');
              e.currentTarget.style.setProperty('--mouse-y', '50%');
            }}
          >
            {/* Ambient Multi-Layer Cyber Glow */}
            <div className="photo-glow-bg"></div>
            <div className="photo-cursor-glow"></div>

            {/* Image Frame with High-Res Portrait and Neon Border */}
            <div className="photo-frame">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="profile-photo-img"
              />
              <div className="photo-corner-accent-tl"></div>
              <div className="photo-corner-accent-br"></div>
            </div>

            {/* Floating Info Badges */}
            <div className="photo-float-badge float-badge-left">
              <Shield size={15} className="text-accent" />
              <div>
                <div className="badge-title">Cybersecurity</div>
                <div className="badge-sub">Paavai College (2023–27)</div>
              </div>
            </div>

            <div className="photo-float-badge float-badge-right">
              <Sparkles size={15} className="text-accent" />
              <div>
                <div className="badge-title">CGPA: 7.83</div>
                <div className="badge-sub">Expo Runner-Up</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
