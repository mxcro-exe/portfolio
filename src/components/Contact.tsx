import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
} from 'lucide-react';
import { personal } from '../data/portfolioData';

type MessageChannel = 'whatsapp' | 'email' | 'telegram';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [channel, setChannel] = useState<MessageChannel>('whatsapp');

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio Inquiry] ${formState.subject || 'Opportunity for Naveen'}`;
    const body = `From: ${formState.name} (${formState.email})\n\nMessage:\n${formState.message}`;
    const phoneDigits = personal.phone.replace(/[^\d]/g, '');

    if (channel === 'whatsapp') {
      const text = encodeURIComponent(`${subject}\n\n${body}`);
      window.open(`https://wa.me/${phoneDigits}?text=${text}`, '_blank', 'noopener,noreferrer');
    } else if (channel === 'telegram') {
      const text = encodeURIComponent(`${subject}\n\n${body}`);
      window.open(
        `https://t.me/${personal.telegram.replace('@', '')}?text=${text}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };

  const getChannelLabel = () => {
    switch (channel) {
      case 'whatsapp':
        return 'WhatsApp';
      case 'telegram':
        return 'Telegram';
      default:
        return 'Email';
    }
  };

  const getChannelTarget = () => {
    switch (channel) {
      case 'whatsapp':
        return personal.phone;
      case 'telegram':
        return `@${personal.telegram.replace('@', '')}`;
      default:
        return personal.email;
    }
  };

  return (
    <section className="contact-clean-section" id="contact">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-clean">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2 className="section-title-clean">
            Let's Connect &amp; <span className="text-gradient">Collaborate</span>
          </h2>
          <div className="section-title-bar"></div>
          <p className="section-desc-clean">
            I am actively open for cybersecurity internships, offensive security research, and defensive engineering opportunities.
          </p>
        </div>

        <div className="contact-clean-grid">
          {/* Left: Direct Contact Pills */}
          <div className="contact-info-card">
            <h3 className="contact-info-title">Direct Reachability</h3>
            <p className="contact-info-sub">
              Reach out directly via WhatsApp, Discord, email, or dispatch a message below.
            </p>

            <div className="contact-pill-list">
              {/* WhatsApp */}
              <div className={`contact-info-item ${channel === 'whatsapp' ? 'contact-row-active' : ''}`}>
                <div className="info-icon-circle">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
                    <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.3-.778.98-.954 1.18-.176.2-.351.226-.653.075-.301-.15-1.272-.469-2.423-1.496-.897-.8-1.503-1.788-1.679-2.089-.176-.3-.019-.463.132-.613.136-.135.301-.351.452-.527.15-.176.2-.3.301-.501.1-.2.05-.376-.025-.526-.075-.15-.678-1.634-.929-2.238-.244-.589-.493-.509-.678-.519-.176-.01-.377-.01-.578-.01-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.512 1.079 2.913 1.23 3.114c.15.2 2.124 3.244 5.145 4.549.719.31 1.28.496 1.718.636.723.23 1.381.198 1.901.12.58-.088 1.78-.728 2.031-1.431.251-.703.251-1.305.176-1.431-.076-.126-.277-.201-.578-.351zM12.042 21.936c-1.815 0-3.593-.49-5.147-1.417l-.369-.219-3.827 1.004 1.021-3.73-.24-.383A9.907 9.907 0 0 1 2.14 12.012c0-5.467 4.45-9.914 9.909-9.914 2.645 0 5.132 1.031 6.999 2.9 1.867 1.868 2.894 4.354 2.893 7.001 0 5.468-4.45 9.915-9.909 9.915zM20.52 3.483C18.258 1.218 15.247 0 12.042 0 5.46 0 .101 5.358.099 11.942c0 2.105.549 4.159 1.594 5.973L0 24l6.262-1.642a11.905 11.905 0 0 0 5.779 1.49h.005c6.581 0 11.94-5.359 11.943-11.944 0-3.193-1.242-6.196-3.469-8.421z"/>
                  </svg>
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">WhatsApp</span>
                  <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="info-val-link">
                    {personal.phone}
                  </a>
                </div>
                <button
                  onClick={copyPhone}
                  className="btn-copy-contact"
                  title="Copy WhatsApp Number"
                  aria-label="Copy WhatsApp Number"
                >
                  {copiedPhone ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                </button>
              </div>

              {/* Discord */}
              <div className="contact-info-item">
                <div className="info-icon-circle">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-violet">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">Discord</span>
                  <span className="info-val-static font-mono">{personal.discord}</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(personal.discord);
                    setCopiedPhone(true);
                    setTimeout(() => setCopiedPhone(false), 2000);
                  }}
                  className="btn-copy-contact"
                  title="Copy Discord Username"
                  aria-label="Copy Discord Username"
                >
                  <Copy size={15} />
                </button>
              </div>

              {/* Telegram */}
              <div className={`contact-info-item ${channel === 'telegram' ? 'contact-row-active' : ''}`}>
                <div className="info-icon-circle">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">Telegram</span>
                  <a
                    href={`https://t.me/${personal.telegram.replace('@', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="info-val-link"
                  >
                    @{personal.telegram.replace('@', '')}
                  </a>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(personal.telegram.replace('@', ''));
                    setCopiedPhone(true);
                    setTimeout(() => setCopiedPhone(false), 2000);
                  }}
                  className="btn-copy-contact"
                  title="Copy Telegram Username"
                  aria-label="Copy Telegram Username"
                >
                  <Copy size={15} />
                </button>
              </div>

              {/* Email */}
              <div className={`contact-info-item ${channel === 'email' ? 'contact-row-active' : ''}`}>
                <div className="info-icon-circle">
                  <Mail size={18} className="text-accent" />
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">Direct Email</span>
                  <a href={`mailto:${personal.email}`} className="info-val-link">
                    {personal.email}
                  </a>
                </div>
                <button
                  onClick={copyEmail}
                  className="btn-copy-contact"
                  title="Copy Email"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                </button>
              </div>

              {/* Phone */}
              <div className="contact-info-item">
                <div className="info-icon-circle">
                  <Phone size={18} className="text-accent" />
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">Direct Phone</span>
                  <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="info-val-link">
                    {personal.phone}
                  </a>
                </div>
                <button
                  onClick={copyPhone}
                  className="btn-copy-contact"
                  title="Copy Phone"
                  aria-label="Copy Phone"
                >
                  {copiedPhone ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                </button>
              </div>

              {/* Location */}
              <div className="contact-info-item">
                <div className="info-icon-circle">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div className="info-text-col">
                  <span className="info-type-label">Location</span>
                  <span className="info-val-static">{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Availability Box */}
            <div className="contact-avail-box">
              <span className="avail-status-dot"></span>
              <div>
                <div className="avail-box-head">Current Status</div>
                <div className="avail-box-desc">{personal.availability}</div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="contact-form-clean-card">
            <h3 className="contact-form-title">Send a Direct Message</h3>

            {/* Channel Selector: WhatsApp / Email / Telegram */}
            <div className="contact-channel-selector" role="radiogroup" aria-label="Choose messaging channel">
              <button
                type="button"
                role="radio"
                aria-checked={channel === 'whatsapp'}
                onClick={() => setChannel('whatsapp')}
                className={`channel-btn ${channel === 'whatsapp' ? 'channel-btn-active' : ''}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.3-.778.98-.954 1.18-.176.2-.351.226-.653.075-.301-.15-1.272-.469-2.423-1.496-.897-.8-1.503-1.788-1.679-2.089-.176-.3-.019-.463.132-.613.136-.135.301-.351.452-.527.15-.176.2-.3.301-.501.1-.2.05-.376-.025-.526-.075-.15-.678-1.634-.929-2.238-.244-.589-.493-.509-.678-.519-.176-.01-.377-.01-.578-.01-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.512 1.079 2.913 1.23 3.114c.15.2 2.124 3.244 5.145 4.549.719.31 1.28.496 1.718.636.723.23 1.381.198 1.901.12.58-.088 1.78-.728 2.031-1.431.251-.703.251-1.305.176-1.431-.076-.126-.277-.201-.578-.351zM12.042 21.936c-1.815 0-3.593-.49-5.147-1.417l-.369-.219-3.827 1.004 1.021-3.73-.24-.383A9.907 9.907 0 0 1 2.14 12.012c0-5.467 4.45-9.914 9.909-9.914 2.645 0 5.132 1.031 6.999 2.9 1.867 1.868 2.894 4.354 2.893 7.001 0 5.468-4.45 9.915-9.909 9.915zM20.52 3.483C18.258 1.218 15.247 0 12.042 0 5.46 0 .101 5.358.099 11.942c0 2.105.549 4.159 1.594 5.973L0 24l6.262-1.642a11.905 11.905 0 0 0 5.779 1.49h.005c6.581 0 11.94-5.359 11.943-11.944 0-3.193-1.242-6.196-3.469-8.421z"/>
                </svg>
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={channel === 'email'}
                onClick={() => setChannel('email')}
                className={`channel-btn ${channel === 'email' ? 'channel-btn-active' : ''}`}
              >
                <Mail size={16} />
                <span>Email</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={channel === 'telegram'}
                onClick={() => setChannel('telegram')}
                className={`channel-btn ${channel === 'telegram' ? 'channel-btn-active' : ''}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                <span>Telegram</span>
              </button>
            </div>

            {/* Dynamic delivery target — changes with the selected channel */}
            <div className="channel-deliver-box">
              <span className="channel-deliver-label">Message will be delivered to</span>
              <span className="channel-deliver-value">
                <span className={`channel-deliver-mark mark-${channel}`}></span>
                {getChannelTarget()}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="clean-message-form">
              <div className="form-clean-row">
                <div className="form-field-group">
                  <label htmlFor="user-name">Your Name</label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="user-email">Your Email</label>
                  <input
                    id="user-email"
                    type="email"
                    required
                    placeholder="e.g. john@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field-group">
                <label htmlFor="user-subject">Subject</label>
                <input
                  id="user-subject"
                  type="text"
                  placeholder="Opportunity / Project Collaboration"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                />
              </div>

              <div className="form-field-group">
                <label htmlFor="user-message">Message</label>
                <textarea
                  id="user-message"
                  required
                  rows={4}
                  placeholder="Hi Naveen, we reviewed your cybersecurity portfolio and would like to talk..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                ></textarea>
              </div>

              <button type="submit" className="btn-send-message">
                <Send size={16} />
                <span>Send via {getChannelLabel()}</span>
              </button>

              {sent && (
                <div className="send-feedback-box">
                  <Check size={16} className="text-success" />
                  <span>{`${getChannelLabel()} opened with your pre-filled message — just hit send there!`}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
