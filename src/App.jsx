import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Hackathons from './components/Hackathons';
import Roadmap from './components/Roadmap';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PROFILE } from './data/profile';
import './App.css';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'hackathons', 'journey', 'contact'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('as-portfolio-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [hasResumePdf, setHasResumePdf] = useState(false);
  const [toastText, setToastText] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('as-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    fetch(PROFILE.resume.pdfPath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        setHasResumePdf(res.ok && contentType.toLowerCase().includes('application/pdf'));
      })
      .catch(() => {
        if (!cancelled) setHasResumePdf(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const showToast = (message) => {
    setToastText(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastText('');
    }, 2600);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        hasResumePdf={hasResumePdf}
      />

      <main id="main-content">
        <Hero hasResumePdf={hasResumePdf} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Hackathons />
        <Roadmap />
        <Resume hasResumePdf={hasResumePdf} onNotify={showToast} />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      {toastText && (
        <div className="toast" role="status" aria-live="polite">
          {toastText}
        </div>
      )}
    </MotionConfig>
  );
}
