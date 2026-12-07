import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#hackathons', label: 'Hackathons' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
                {PROFILE.fullName}
              </strong>
              <p className="footer-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </span>

          <div className="footer-actions">
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Ananya Singhal on GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Ananya Singhal on LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
