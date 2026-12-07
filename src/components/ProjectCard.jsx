import { motion } from 'framer-motion';
import { Award, ExternalLink, Eye, Github } from 'lucide-react';

function ProjectIllustrativePreview({ type, name }) {
  switch (type) {
    case 'safar':
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative architecture diagram for ${name}`}
        >
          <rect x="130" y="14" width="100" height="30" rx="8" fill="#6d4aff" />
          <text x="180" y="33" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
            Safar Orchestrator
          </text>
          <path d="M180 44 L180 62 M70 62 L290 62 M70 62 L70 78 M180 62 L180 78 M290 62 L290 78" stroke="#8b74f7" strokeWidth="1.8" fill="none" />
          <rect x="20" y="78" width="100" height="44" rx="9" fill="#ffffff" stroke="#d1c6eb" />
          <text x="70" y="97" textAnchor="middle" fill="#181326" fontSize="10" fontWeight="700">Itinerary</text>
          <text x="70" y="111" textAnchor="middle" fill="#6d6487" fontSize="8.5">Multilingual Plan</text>
          <rect x="130" y="78" width="100" height="44" rx="9" fill="#ffffff" stroke="#d1c6eb" />
          <text x="180" y="97" textAnchor="middle" fill="#181326" fontSize="10" fontWeight="700">Budget AI</text>
          <text x="180" y="111" textAnchor="middle" fill="#6d6487" fontSize="8.5">Cost Optimizer</text>
          <rect x="240" y="78" width="100" height="44" rx="9" fill="#ecfdf5" stroke="#6ee7b7" />
          <text x="290" y="97" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Governance</text>
          <text x="290" y="111" textAnchor="middle" fill="#047857" fontSize="8.5">Human Approval</text>
        </svg>
      );

    case 'civic':
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative interface preview for ${name}`}
        >
          <rect x="24" y="14" width="312" height="122" rx="12" fill="#ffffff" stroke="#d1c6eb" />
          <rect x="40" y="28" width="120" height="14" rx="4" fill="#6d4aff" opacity="0.16" />
          <rect x="40" y="52" width="175" height="32" rx="7" fill="#faf8ff" stroke="#e7e1f4" />
          <text x="52" y="71" fill="#181326" fontSize="9.5" fontWeight="600">Streetlight Issue #104</text>
          <rect x="228" y="52" width="92" height="32" rx="16" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="274" y="71" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">Resolved</text>
          <rect x="40" y="92" width="175" height="32" rx="7" fill="#faf8ff" stroke="#e7e1f4" />
          <text x="52" y="111" fill="#181326" fontSize="9.5" fontWeight="600">Water Supply Report</text>
          <rect x="228" y="92" width="92" height="32" rx="16" fill="#efeafd" stroke="#d7ccfa" />
          <text x="274" y="111" textAnchor="middle" fill="#6d4aff" fontSize="9.5" fontWeight="700">In Review</text>
        </svg>
      );

    case 'neednest':
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative theme concept diagram for ${name}`}
        >
          <rect x="28" y="20" width="94" height="110" rx="12" fill="#ffffff" stroke="#d1c6eb" />
          <circle cx="75" cy="54" r="18" fill="#efeafd" />
          <text x="75" y="58" textAnchor="middle" fill="#6d4aff" fontSize="11" fontWeight="700">01</text>
          <text x="75" y="92" textAnchor="middle" fill="#181326" fontSize="9.5" fontWeight="700">Theme</text>
          <text x="75" y="106" textAnchor="middle" fill="#6d6487" fontSize="8.5">Challenge</text>
          <path d="M126 75 L146 75" stroke="#6d4aff" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="148" y="20" width="94" height="110" rx="12" fill="#6d4aff" />
          <text x="195" y="68" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">NeedNest</text>
          <text x="195" y="88" textAnchor="middle" fill="#efeafd" fontSize="8.5">Hackathon Build</text>
          <path d="M246 75 L266 75" stroke="#6d4aff" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="268" y="20" width="66" height="110" rx="12" fill="#fffbeb" stroke="#fde68a" />
          <text x="301" y="66" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800">Top 5</text>
          <text x="301" y="86" textAnchor="middle" fill="#b45309" fontSize="8.5">2nd Theme</text>
        </svg>
      );

    case 'proofkeep':
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative workflow preview for ${name}`}
        >
          <rect x="30" y="24" width="84" height="102" rx="10" fill="#ffffff" stroke="#d1c6eb" />
          <line x1="44" y1="48" x2="100" y2="48" stroke="#d7ccfa" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="64" x2="90" y2="64" stroke="#e7e1f4" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="80" x2="96" y2="80" stroke="#e7e1f4" strokeWidth="4" strokeLinecap="round" />
          <text x="72" y="108" textAnchor="middle" fill="#6d4aff" fontSize="9" fontWeight="700">OCR Scan</text>
          <path d="M122 75 L142 75" stroke="#8b74f7" strokeWidth="2" />
          <rect x="148" y="24" width="182" height="102" rx="12" fill="#ffffff" stroke="#d1c6eb" />
          <text x="164" y="48" fill="#181326" fontSize="10.5" fontWeight="700">Digital Warranty Vault</text>
          <rect x="164" y="60" width="150" height="22" rx="6" fill="#efeafd" />
          <text x="174" y="74" fill="#6d4aff" fontSize="8.8" fontWeight="600">Coverage Active • Reminder Ready</text>
          <rect x="164" y="90" width="150" height="22" rx="6" fill="#faf8ff" stroke="#e7e1f4" />
          <text x="174" y="104" fill="#4c4463" fontSize="8.8" fontWeight="600">Claim Packet Checklist</text>
        </svg>
      );

    case 'refind':
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative visual search preview for ${name}`}
        >
          <rect x="28" y="22" width="106" height="106" rx="12" fill="#ffffff" stroke="#6d4aff" strokeDasharray="5 4" />
          <circle cx="81" cy="64" r="20" fill="#efeafd" stroke="#6d4aff" strokeWidth="1.5" />
          <line x1="95" y1="78" x2="108" y2="91" stroke="#6d4aff" strokeWidth="2.5" strokeLinecap="round" />
          <text x="81" y="112" textAnchor="middle" fill="#6d4aff" fontSize="9" fontWeight="700">Image Query</text>
          <path d="M142 75 L168 75" stroke="#8b74f7" strokeWidth="2" />
          <rect x="176" y="22" width="156" height="30" rx="8" fill="#ffffff" stroke="#d1c6eb" />
          <text x="190" y="40" fill="#181326" fontSize="9" fontWeight="600">Visual Match • Embedding</text>
          <rect x="176" y="60" width="156" height="30" rx="8" fill="#ffffff" stroke="#d1c6eb" />
          <text x="190" y="78" fill="#4c4463" fontSize="9" fontWeight="600">Similar Silhouette &amp; Tone</text>
          <rect x="176" y="98" width="156" height="30" rx="8" fill="#efeafd" stroke="#d7ccfa" />
          <text x="190" y="116" fill="#6d4aff" fontSize="9" fontWeight="700">Ranked Discovery Results</text>
        </svg>
      );

    case 'cupidly':
    default:
      return (
        <svg
          className="project-preview-svg"
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Illustrative interactive experience preview for ${name}`}
        >
          <rect x="26" y="20" width="308" height="110" rx="14" fill="#ffffff" stroke="#d1c6eb" />
          <rect x="44" y="38" width="128" height="74" rx="10" fill="#efeafd" stroke="#d7ccfa" />
          <text x="108" y="68" textAnchor="middle" fill="#6d4aff" fontSize="11" fontWeight="700">Couple Games</text>
          <text x="108" y="86" textAnchor="middle" fill="#5b4b8a" fontSize="8.5">Shared Play &amp; Prompts</text>
          <rect x="188" y="38" width="128" height="32" rx="9" fill="#faf8ff" stroke="#e7e1f4" />
          <text x="252" y="58" textAnchor="middle" fill="#181326" fontSize="9.2" fontWeight="600">Virtual Hearts &amp; Hugs</text>
          <rect x="188" y="80" width="128" height="32" rx="9" fill="#faf8ff" stroke="#e7e1f4" />
          <text x="252" y="100" textAnchor="middle" fill="#181326" fontSize="9.2" fontWeight="600">Shared Moments</text>
        </svg>
      );
  }
}

export default function ProjectCard({ project, onOpenDetails, index }) {
  const statusClass = `status-badge status-badge--${project.statusTone || 'concept'}`;

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
    >
      <div className="project-preview">
        <span className="project-preview-label">Illustrative Preview</span>
        <ProjectIllustrativePreview type={project.previewType} name={project.name} />
      </div>

      <div className="project-body">
        <div className="project-meta-top">
          <span className="project-category">{project.category}</span>
          <span className={statusClass}>{project.status}</span>
        </div>

        <h3 className="project-title">{project.name}</h3>

        {project.achievement && (
          <div className="project-achievement-pill">
            <Award size={15} aria-hidden="true" />
            <span>{project.achievement}</span>
          </div>
        )}

        <p className="project-desc">{project.description}</p>

        <div className="project-detail-box">
          <div className="project-detail-row">
            <strong>Problem:</strong> {project.problem}
          </div>
          <div className="project-detail-row">
            <strong>USP:</strong> {project.usp}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: '0.76rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: '0.45rem',
            }}
          >
            {project.technologiesLabel}
          </div>
          <div className="project-tags-wrap">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={14} />
              GitHub
            </a>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onOpenDetails(project)}
          >
            <Eye size={14} />
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
