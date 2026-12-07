import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Education() {
  const { education } = PROFILE;

  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Education</span>
          <h2 className="section-title" id="education-heading">
            Academic Background
          </h2>
        </div>

        <motion.article
          className="education-card"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="edu-emblem" aria-hidden="true">
            <GraduationCap size={26} />
          </div>

          <div>
            <h3 className="edu-university">{education.university}</h3>
            <p className="edu-degree">{education.degree}</p>
            <div className="edu-meta-line">
              <span className="edu-meta-item">
                <MapPin size={15} aria-hidden="true" />
                Location: {education.location}
              </span>
              <span className="edu-meta-item">
                {education.cgpaNote}
              </span>
            </div>
          </div>

          <div className="edu-duration-pill">
            <Calendar size={16} aria-hidden="true" />
            <span>{education.duration}</span>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
