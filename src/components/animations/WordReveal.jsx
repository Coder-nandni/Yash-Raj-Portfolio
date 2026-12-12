import { Fragment } from 'react'
import { motion } from 'framer-motion'

function WordReveal({ as = 'p', children, className = '', prefersReducedMotion, ...props }) {
  const Tag = as
  const words = String(children).trim().split(/\s+/)

  return (
    <Tag className={className} {...props}>
      <motion.span
        className="word-reveal__visual"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.7 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.035 } },
        }}
      >
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span>
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 9 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: 'easeOut' }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </motion.span>
      <span className="visually-hidden">{children}</span>
    </Tag>
  )
}

export default WordReveal
