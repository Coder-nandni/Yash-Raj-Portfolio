import { motion } from 'framer-motion'

function ExperienceEntry({ entry, index, prefersReducedMotion }) {
  const side = index % 2 === 0 ? 'left' : 'right'

  return (
    <motion.li
      className={`experience-entry experience-entry--${side}`}
      initial={prefersReducedMotion ? false : { opacity: 0, x: side === 'left' ? -22 : 22, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="experience-entry__card">
        <div className="experience-entry__eyebrow">
          <span>{entry.location ? `${entry.location} / ` : ''}EXPERIENCE {String(index + 1).padStart(2, '0')}</span>
          {entry.duration && <span className="experience-entry__duration">{entry.duration}</span>}
        </div>
        <h3>{entry.organization}</h3>
        <p className="experience-entry__role">{entry.role}</p>
        <motion.ul
          className="experience-entry__responsibilities"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.07 } },
          }}
        >
          {entry.responsibilities.map((responsibility) => (
            <motion.li
              key={responsibility}
              variants={{
                hidden: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 8 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
            >
              {responsibility}
            </motion.li>
          ))}
        </motion.ul>
      </article>
      <span className="experience-entry__marker" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.li>
  )
}

export default ExperienceEntry
