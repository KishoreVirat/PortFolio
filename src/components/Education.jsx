import { motion } from 'framer-motion'
import { FiAward, FiBookOpen, FiStar, FiGlobe } from 'react-icons/fi'
import Section from './Section'
import { education, certifications, leadership, languages } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" eyebrow="My background" title="Education & Achievements">
      <div className="extras-grid">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'grid', gap: 22 }}
        >
          <div className="panel">
            <h3>
              <FiBookOpen className="icon" /> Education
            </h3>
            <div className="edu-card">
              <h4>{education.degree}</h4>
              <div className="institute">{education.institute}</div>
              <div className="edu-meta">
                <span>{education.detail}</span>
                <span>{education.period}</span>
              </div>
            </div>
          </div>

          <div className="panel">
            <h3>
              <FiStar className="icon" /> Leadership & Extracurriculars
            </h3>
            <ul className="list-plain">
              {leadership.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h3>
              <FiGlobe className="icon" /> Languages
            </h3>
            <div className="lang-tags">
              {languages.map((lang) => (
                <span key={lang} className="skill-tag">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="panel panel--certifications"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3>
            <FiAward className="icon" /> Certifications
          </h3>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c}>
                <FiAward className="icon" />
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
