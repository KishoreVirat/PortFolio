import { motion } from 'framer-motion'
import { FiMapPin, FiCode, FiUsers, FiTrendingUp } from 'react-icons/fi'
import Section from './Section'
import { profile } from '../data/portfolio'

const highlights = [
  {
    icon: <FiCode />,
    title: 'Component-Driven Development',
    text: 'Reusable React.js components with clean, maintainable architecture.',
  },
  {
    icon: <FiTrendingUp />,
    title: 'Performance & Reliability',
    text: 'Measurable improvements to UI performance and stability.',
  },
  {
    icon: <FiUsers />,
    title: 'Agile Collaboration',
    text: 'Sprints, code reviews, and daily standups for timely delivery.',
  },
  {
    icon: <FiMapPin />,
    title: 'Based in Chennai',
    text: 'Frontend Developer at ISC Global Solution.',
  },
]

export default function About() {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <p>{profile.summary}</p>
          <p>
            I enjoy turning complex requirements into intuitive, responsive
            interfaces — from invoice management platforms to ticketing systems —
            while continuously sharpening my craft across the modern frontend
            ecosystem.
          </p>
          <a href="#contact" className="btn btn-primary">
            Let's Connect
          </a>
        </motion.div>

        <motion.div
          className="about-list"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          {highlights.map((h) => (
            <div key={h.title} className="about-item">
              <span className="icon">{h.icon}</span>
              <div>
                <h4>{h.title}</h4>
                <span>{h.text}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
