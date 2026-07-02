import { motion } from 'framer-motion'
import Section from './Section'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="What I work with"
      title="Skills & Technologies"
      sub="A snapshot of the tools and technologies I use to build modern web experiences."
    >
      <div className="skills-grid">
        {skills.map((group, i) => (
          <motion.div
            key={group.title}
            className="skill-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <h3>
              <span className="bar" />
              {group.title}
            </h3>
            <div className="skill-tags">
              {group.items.map((item) => (
                <span key={item} className="skill-tag">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
