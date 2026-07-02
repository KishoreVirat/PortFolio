import { motion } from 'framer-motion'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import LinkedInIcon from './LinkedInIcon'
import { profile, stats } from '../data/portfolio'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="hero-badge">
              <span className="dot" /> Available for opportunities
            </motion.div>
            <motion.h1 variants={item}>
              Hi, I'm <span className="gradient-text">{profile.name}</span>
            </motion.h1>
            <motion.div variants={item} className="hero-role">
              {profile.role}
            </motion.div>
            <motion.p variants={item} className="hero-tagline">
              {profile.tagline}
            </motion.p>
            <motion.div variants={item} className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Work <FiArrowRight />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in Touch
              </a>
            </motion.div>
            <motion.div variants={item} className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon className="linkedin-icon" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <FiMail />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="avatar-card"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="avatar-inner">
                <div className="avatar-ring">KK</div>
                <div className="avatar-name">{profile.name}</div>
                <div className="avatar-sub">{profile.location}</div>
                <div className="avatar-chips">
                  <span className="chip">React.js</span>
                  <span className="chip">JavaScript</span>
                  <span className="chip">REST APIs</span>
                  <span className="chip">UI/UX</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value gradient-text">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
