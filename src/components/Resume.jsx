import { useEffect, useState } from 'react';
import { Download, Eye, FileText, Info, Printer, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';

function ResumeDocumentSheet() {
  return (
    <div className="resume-sheet" aria-label="Editable resume template preview">
      <div className="resume-sheet-header">
        <div>
          <h3 className="resume-sheet-name">{PROFILE.fullName}</h3>
          <p className="resume-sheet-role">
            B.Tech CSE Student ({PROFILE.education.duration}) • {PROFILE.role.replace('.', '')}
          </p>
        </div>
        <div className="resume-sheet-contact">
          <span>{PROFILE.location}</span>
          <span>{PROFILE.email}</span>
          <span>{PROFILE.phoneFormatted}</span>
          <span>{PROFILE.social.githubHandle}</span>
          <span>{PROFILE.social.linkedinHandle}</span>
        </div>
      </div>

      <div>
        <h4 className="resume-block-title">Education</h4>
        <p className="resume-block-text">
          <strong>{PROFILE.education.university}</strong>, {PROFILE.education.location} —{' '}
          {PROFILE.education.degree} ({PROFILE.education.duration})
        </p>
      </div>

      <div>
        <h4 className="resume-block-title">Technical Toolkit</h4>
        <div style={{ display: 'grid', gap: '0.3rem' }}>
          {SKILL_CATEGORIES.map((category) => (
            <p key={category.id} className="resume-block-text">
              <strong>{category.title}:</strong>{' '}
              {category.items.map((item) => item.name).join(', ')}
            </p>
          ))}
        </div>
      </div>

      <div>
        <h4 className="resume-block-title">Projects &amp; Hackathon Builds</h4>
        <ul className="resume-list">
          <li>
            <strong>Safar AI (AI / Travel Technology):</strong> AI-powered multilingual travel
            assistant with itinerary planning, budget optimization, and human-approved governed
            booking workflows.
          </li>
          <li>
            <strong>Civic Resolved (Web Development):</strong> Web-based civic complaint management
            platform built with HTML, CSS, and JavaScript for structured issue submission and
            tracking.
          </li>
          <li>
            <strong>NeedNest (Hackathon Web Project):</strong> Theme-focused web application built
            during second hackathon.
          </li>
        </ul>
      </div>

      <div>
        <h4 className="resume-block-title">Hackathon Achievements</h4>
        <ul className="resume-list">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.id}>
              <strong>
                {item.milestoneLabel} ({item.project}):
              </strong>{' '}
              {item.badges.map((b) => b.label).join(' • ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Resume({ hasResumePdf, onNotify }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  const handlePrintTemplate = () => {
    onNotify?.('Opening print view so you can save this resume template as PDF.');
    window.print();
  };

  return (
    <section className="section section-surface" id="resume" aria-labelledby="resume-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Resume</span>
          <h2 className="section-title" id="resume-heading">
            {PROFILE.resume.heading}
          </h2>
          <p className="section-subtitle">
            An editable, verified resume template ready for updates—and structured to serve a PDF
            file automatically once added.
          </p>
        </div>

        <div className="resume-layout">
          <div className="resume-controls-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div className="skill-category-icon" aria-hidden="true">
                <FileText size={19} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.12rem' }}>Resume Status &amp; Controls</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Last updated: {PROFILE.resume.lastUpdated}
                </p>
              </div>
            </div>

            <div className="identity-meta-row">
              <span className="identity-meta-label">PDF File Status</span>
              <span className="identity-meta-val">
                {hasResumePdf ? 'public/resume.pdf ready' : 'Template active (PDF not added yet)'}
              </span>
            </div>

            <div className="resume-actions">
              {hasResumePdf ? (
                <>
                  <a
                    href={PROFILE.resume.pdfPath}
                    download={PROFILE.resume.downloadFilename}
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                    Download Resume
                  </a>
                  <a
                    href={PROFILE.resume.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Eye size={16} />
                    View Resume
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handlePrintTemplate}
                  >
                    <Printer size={16} />
                    Download Resume (Print PDF)
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setPreviewOpen(true)}
                  >
                    <Eye size={16} />
                    View Resume
                  </button>
                </>
              )}
            </div>

            <div className="resume-note-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '0.4rem',
                }}
              >
                <Info size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>How to add your PDF resume</span>
              </div>
              <p>
                Place your exported file at <code>public/resume.pdf</code>. Once added, both the{' '}
                <strong>Download Resume</strong> and <strong>View Resume</strong> buttons will
                automatically serve your PDF directly without needing code edits.
              </p>
            </div>
          </div>

          <ResumeDocumentSheet />
        </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewOpen(false);
            }
          }}
        >
          <div className="modal-panel" style={{ maxWidth: '760px' }}>
            <div className="modal-header">
              <div>
                <h3 id="resume-modal-title" style={{ fontSize: '1.3rem' }}>
                  Resume Template Preview
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Verified details only • Last updated {PROFILE.resume.lastUpdated}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview modal"
              >
                <X size={18} />
              </button>
            </div>

            <ResumeDocumentSheet />

            <div className="project-actions" style={{ marginTop: '1.15rem' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handlePrintTemplate}>
                <Printer size={14} />
                Print / Save as PDF
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPreviewOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
