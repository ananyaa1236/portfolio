import { motion } from 'framer-motion';
import {
  Atom,
  Boxes,
  Braces,
  BrainCircuit,
  Code,
  Cpu,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layout,
  Monitor,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const SKILL_ICONS = {
  Terminal,
  Braces,
  FileCode2,
  Layout,
  Code,
  Palette,
  Atom,
  Wrench,
  GitBranch,
  Github,
  MonitorCode: Monitor,
  Monitor,
  Cpu,
  Sparkles,
  BrainCircuit,
  Globe,
  Boxes,
};

export default function Skills() {
  return (
    <section className="section section-surface" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Skills &amp; Interests</span>
          <h2 className="section-title" id="skills-heading">
            My Technical Toolkit
          </h2>
          <p className="section-subtitle">
            Core languages, frontend technologies, developer tools, and technical focus areas I work
            with and continue deepening.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = SKILL_ICONS[category.icon] || Code;
            return (
              <motion.article
                key={category.id}
                className="skill-category-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className="skill-category-head">
                  <div className="skill-category-icon" aria-hidden="true">
                    <CategoryIcon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-category-title">{category.title}</h3>
                    <p className="skill-category-sub">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-items-grid">
                  {category.items.map((skill) => {
                    const ItemIcon = SKILL_ICONS[skill.icon] || Code;
                    return (
                      <div key={skill.name} className="skill-chip">
                        <ItemIcon size={15} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
