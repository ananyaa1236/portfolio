import { motion } from 'framer-motion';
import { Code2, Compass, Layers, Mic, PenTool, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';

const INTEREST_ICONS = {
  Code2,
  Sparkles,
  Layers,
  PenTool,
  Mic,
  Compass,
};

export default function About() {
  return (
    <section className="section section-surface" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">About Me</span>
          <h2 className="section-title" id="about-heading">
            {PROFILE.about.heading}
          </h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            {PROFILE.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="interests-grid" aria-label="Personal interests">
            {PROFILE.about.interests.map((item, index) => {
              const IconComponent = INTEREST_ICONS[item.icon] || Sparkles;
              return (
                <motion.article
                  key={item.title}
                  className="interest-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <motion.div
                    className="interest-icon"
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    <IconComponent size={18} aria-hidden="true" />
                  </motion.div>
                  <h3 className="interest-title">{item.title}</h3>
                  <p className="interest-desc">{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
