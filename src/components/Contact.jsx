import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedKey, setCopiedKey] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);

  const copyText = async (value, key, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify?.(`${label} copied to clipboard`);
      setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      onNotify?.(`Copy manually: ${value}`);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before preparing your message.',
      });
      return;
    }

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${cleanSubject}`);
    const mailtoBody = encodeURIComponent(
      `Hi Ananya,\n\n${cleanMessage}\n\nFrom: ${cleanName} (${cleanEmail})`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setStatusMessage({
      type: 'success',
      text: `Validation passed. Opening your email client to send this message to ${PROFILE.email}. (No backend server is configured, so messages are sent directly through your email app.)`,
    });
    onNotify?.('Opening your email draft...');
    window.location.href = mailtoUrl;
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Contact</span>
          <h2 className="section-title" id="contact-heading">
            Let&apos;s Build Something Together
          </h2>
          <p className="section-subtitle">
            I&apos;m always interested in connecting with people who enjoy technology, creativity
            and building meaningful things.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-list">
            <div className="contact-info-card">
              <div className="contact-info-left">
                <div className="contact-info-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-info-label">Email</span>
                  <a className="contact-info-value" href={`mailto:${PROFILE.email}`}>
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => copyText(PROFILE.email, 'email', 'Email')}
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                {copiedKey === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-left">
                <div className="contact-info-icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="contact-info-label">Phone</span>
                  <a className="contact-info-value" href={`tel:+91${PROFILE.phone}`}>
                    {PROFILE.phoneFormatted}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => copyText(PROFILE.phoneFormatted, 'phone', 'Phone number')}
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                {copiedKey === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-left">
                <div className="contact-info-icon" aria-hidden="true">
                  <Github size={18} />
                </div>
                <div>
                  <span className="contact-info-label">GitHub</span>
                  <a
                    className="contact-info-value"
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PROFILE.social.githubHandle}
                  </a>
                </div>
              </div>
              <a
                className="btn btn-ghost btn-sm"
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit
              </a>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-left">
                <div className="contact-info-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </div>
                <div>
                  <span className="contact-info-label">LinkedIn</span>
                  <a
                    className="contact-info-value"
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PROFILE.social.linkedinHandle}
                  </a>
                </div>
              </div>
              <a
                className="btn btn-ghost btn-sm"
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit
              </a>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-left">
                <div className="contact-info-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-info-label">Location</span>
                  <span className="contact-info-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>Send a Message</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Validates your message and opens a ready-to-send email draft to {PROFILE.email}.
              </p>
            </div>

            <div className="form-row-two">
              <div className="field-group">
                <label className="field-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`field-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`field-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="contact-subject">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`field-input ${errors.subject ? 'has-error' : ''}`}
                placeholder="Hackathon collaboration, project feedback, or hello"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className={`field-input ${errors.message ? 'has-error' : ''}`}
                placeholder="Share a bit about what you'd like to discuss..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            {statusMessage && (
              <div
                className={`form-status form-status--${statusMessage.type}`}
                role="status"
                aria-live="polite"
              >
                {statusMessage.text}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Compose Email Draft
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setFormData(INITIAL_FORM);
                  setErrors({});
                  setStatusMessage(null);
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
