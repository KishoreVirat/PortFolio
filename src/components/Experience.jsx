import { motion } from 'framer-motion'
import Section from './Section'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Work Experience">
      <div className="timeline">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            className="timeline-item"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className="timeline-dot" />
            <div className="timeline-card">
              <div className="timeline-top">
                <div>
                  <div className="timeline-role">{job.role}</div>
                  <div className="timeline-company">
                    {job.company} · {job.location}
                  </div>
                </div>
                <span className="timeline-period">{job.period}</span>
              </div>
              <ul className="timeline-points">
                {job.points.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
