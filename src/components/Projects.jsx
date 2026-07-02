import { motion } from 'framer-motion'
import { FiLayers, FiBarChart2, FiShield, FiMonitor } from 'react-icons/fi'
import Section from './Section'
import { projects } from '../data/portfolio'

const icons = [<FiLayers />, <FiBarChart2 />, <FiShield />, <FiMonitor />]

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Things I've built"
      title="Featured Projects"
      sub="A selection of academic and professional projects spanning blockchain, data, security, and frontend."
    >
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
          >
            <div className="project-head">
              <div className="project-icon">{icons[i % icons.length]}</div>
              <span className="project-period">{p.period}</span>
            </div>
            <h3>{p.title}</h3>
            <div className="sub">{p.subtitle}</div>
            <ul className="project-points">
              {p.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
            <div className="project-tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
