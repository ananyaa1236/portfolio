import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';

export default function Hackathons() {
  return (
    <section
      className="section section-surface"
      id="hackathons"
      aria-labelledby="hackathons-heading"
    >
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Hackathons &amp; Recognition</span>
          <h2 className="section-title" id="hackathons-heading">
            Building, Competing &amp; Learning
          </h2>
          <p className="section-subtitle">
            Every hackathon is an opportunity to turn an idea into something meaningful.
          </p>
        </div>

        <div className="achievements-timeline">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.article
              key={item.id}
              className="achievement-item"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="achievement-node" aria-hidden="true">
                <Trophy size={12} />
              </div>

              <div className="achievement-header">
                <span className="achievement-milestone">{item.milestoneLabel}</span>
                <div className="achievement-badges">
                  {item.badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`achievement-badge achievement-badge--${badge.tone}`}
                    >
                      <Award size={14} aria-hidden="true" />
                      {badge.label}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="achievement-project">Project: {item.project}</h3>
              <p className="achievement-desc">{item.description}</p>

              <ul className="achievement-points">
                {item.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.2rem' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {(item.eventName || item.date || item.organizer || item.liveUrl) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.5rem' }}>
                  {item.eventName && <span className="tech-tag">{item.eventName}</span>}
                  {item.date && <span className="tech-tag">{item.date}</span>}
                  {item.organizer && <span className="tech-tag">{item.organizer}</span>}
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={14} />
                      View Project Demo
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
