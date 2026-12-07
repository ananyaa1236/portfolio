import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Flag, Rocket } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/roadmap';

export default function Roadmap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = ROADMAP_STAGES[activeIndex];

  const handleKeyDown = (event, index) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index + 1) % ROADMAP_STAGES.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index - 1 + ROADMAP_STAGES.length) % ROADMAP_STAGES.length);
    }
  };

  return (
    <section className="section" id="journey" aria-labelledby="roadmap-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="section-kicker">2026–2030 Career Roadmap</span>
            <h2 className="section-title" id="roadmap-heading">
              My Journey Ahead
            </h2>
            <p className="section-subtitle">
              A five-stage roadmap guiding my growth from Computer Science fundamentals to full-time
              software engineering.
            </p>
          </div>

          <div className="roadmap-notice" role="note">
            <Compass size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>Future Career Plan — Planned Goals, Not Completed Experience</span>
          </div>
        </div>

        <div className="roadmap-shell">
          <div className="roadmap-stepper" role="tablist" aria-label="Career roadmap years">
            {ROADMAP_STAGES.map((stage, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={stage.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`roadmap-step-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  <span className="roadmap-year">{stage.year}</span>
                  <span className="roadmap-step-title">{stage.title}</span>
                  <span className="roadmap-step-tag">{stage.tag}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentStage.year}
            className="roadmap-detail-card"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div>
              <span className="roadmap-detail-year">
                {activeIndex === ROADMAP_STAGES.length - 1 ? (
                  <Rocket size={14} aria-hidden="true" />
                ) : (
                  <Flag size={14} aria-hidden="true" />
                )}
                {currentStage.year} • {currentStage.tag}
              </span>
              <h3 className="roadmap-detail-title">{currentStage.title}</h3>
              <p className="roadmap-detail-summary">{currentStage.summary}</p>
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                >
                  Previous Stage
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeIndex === ROADMAP_STAGES.length - 1}
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(ROADMAP_STAGES.length - 1, prev + 1))
                  }
                >
                  Next Stage
                </button>
              </div>
            </div>

            <ul className="roadmap-goals-list">
              {currentStage.goals.map((goal) => (
                <li key={goal} className="roadmap-goal-item">
                  <CheckCircle2
                    size={17}
                    style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.15rem' }}
                    aria-hidden="true"
                  />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
