import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import LinkedInIcon from './LinkedInIcon'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">Let's work together</div>
          {/* <h2>
            Have a project in mind? <br />
            <span className="gradient-text">Let's talk.</span>
          </h2> */}
          <p>
            I'm always open to discussing frontend opportunities, collaborations,
            or just connecting with fellow developers.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <FiMail /> Email Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-linkedin"
            >
              <LinkedInIcon className="linkedin-icon" /> LinkedIn
            </a>
          </div>
          <div className="contact-info">
            <a href={`mailto:${profile.email}`}>
              <FiMail /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <FiPhone /> {profile.phone}
            </a>
            <span>
              <FiMapPin /> {profile.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
