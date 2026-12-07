import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, activeSection, hasResumePdf }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <a className="brand-link" href="#home" aria-label={`${PROFILE.fullName} home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span>
            {PROFILE.displayName}{' '}
            <span className="brand-sub">Singhal</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-desktop">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {hasResumePdf ? (
            <a
              href={PROFILE.resume.pdfPath}
              download={PROFILE.resume.downloadFilename}
              className="btn btn-primary btn-sm nav-resume-desktop"
            >
              <Download size={15} />
              Resume
            </a>
          ) : (
            <a href="#resume" className="btn btn-primary btn-sm nav-resume-desktop">
              <Download size={15} />
              Resume
            </a>
          )}

          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-navigation">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {hasResumePdf ? (
            <a
              href={PROFILE.resume.pdfPath}
              download={PROFILE.resume.downloadFilename}
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleLinkClick}
            >
              <Download size={16} />
              Download Resume
            </a>
          ) : (
            <a
              href="#resume"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleLinkClick}
            >
              <Download size={16} />
              View &amp; Download Resume
            </a>
          )}
        </div>
      )}
    </header>
  );
}
