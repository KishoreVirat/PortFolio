import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, sub, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        {(eyebrow || title) && (
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
            {title && <h2 className="section-title">{title}</h2>}
            {sub && <p className="section-sub">{sub}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
