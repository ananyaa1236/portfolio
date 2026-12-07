import { motion } from 'framer-motion';
import { ArrowDownRight, Code2, Download, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero({ hasResumePdf }) {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-location">
            <span className="hero-location-dot" aria-hidden="true" />
            <MapPin size={14} aria-hidden="true" />
            <span>{PROFILE.shortLocation}</span>
          </div>

          <h1 className="hero-heading" id="hero-heading">
            Hi, I&apos;m {PROFILE.fullName}.
          </h1>

          <p className="hero-headline">{PROFILE.role}</p>
          <p className="hero-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>

          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowDownRight size={17} />
            </a>

            {hasResumePdf ? (
              <a
                href={PROFILE.resume.pdfPath}
                download={PROFILE.resume.downloadFilename}
                className="btn btn-secondary"
              >
                <Download size={16} />
                Download Resume
              </a>
            ) : (
              <a href="#resume" className="btn btn-secondary">
                <Download size={16} />
                Download Resume
              </a>
            )}
          </div>

          <div className="hero-social-row" aria-label="Social profiles">
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Ananya Singhal on GitHub"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Ananya Singhal on LinkedIn"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-identity-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-monogram-card" aria-label="AS developer identity card">
            <div className="monogram-canvas">
              <motion.div
                className="monogram-orbit"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              />

              <motion.div
                className="monogram-chip monogram-chip--tl"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <Code2 size={13} color="var(--accent)" />
                <span>CSE &apos;30</span>
              </motion.div>

              <div className="monogram-emblem" aria-label="AS Initials Logo">
                {PROFILE.initials}
              </div>

              <motion.div
                className="monogram-chip monogram-chip--br"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <Sparkles size={13} color="var(--accent)" />
                <span>AI &amp; Web</span>
              </motion.div>
            </div>

            <div className="identity-meta-list">
              <div className="identity-meta-row">
                <span className="identity-meta-label">University</span>
                <span className="identity-meta-val">{PROFILE.education.university}</span>
              </div>
              <div className="identity-meta-row">
                <span className="identity-meta-label">Degree</span>
                <span className="identity-meta-val">B.Tech CSE (Core)</span>
              </div>
              <div className="identity-meta-row">
                <span className="identity-meta-label">Long-Term Goal</span>
                <span className="identity-meta-val">SDE • {PROFILE.dreamCompany}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
