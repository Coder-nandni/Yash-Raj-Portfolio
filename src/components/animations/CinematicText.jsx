import { Children, cloneElement, createElement, isValidElement } from 'react'
import { motion } from 'framer-motion'

function collectText(children) {
  return Children.toArray(children).map((child) => {
    if (typeof child === 'string' || typeof child === 'number') return String(child)
    if (isValidElement(child)) return collectText(child.props.children)
    return ''
  }).join('')
}

function animateText(children, reducedMotion, sequence) {
  return Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return String(child).split(/(\s+)/).map((part, partIndex) => {
        if (!part || /^\s+$/.test(part)) return part
        return (
          <span className="cinematic-text__word" key={`word-${sequence.value++}-${partIndex}`}>
            {[...part].map((letter, letterIndex) => {
              const key = `letter-${sequence.value++}-${letterIndex}`
              if (reducedMotion) return <span key={key}>{letter}</span>
              return (
                <motion.span
                  key={key}
                  variants={{
                    hidden: { opacity: 0, y: '0.42em', rotateX: -24 },
                    visible: { opacity: 1, y: 0, rotateX: 0 },
                  }}
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              )
            })}
          </span>
        )
      })
    }

    if (!isValidElement(child)) return child
    return cloneElement(child, {
      ...child.props,
      children: animateText(child.props.children, reducedMotion, sequence),
    })
  })
}

function CinematicText({ as = 'h2', className = '', children, prefersReducedMotion, ...props }) {
  const Tag = as
  const sequence = { value: 0 }
  const visual = animateText(children, prefersReducedMotion, sequence)

  return createElement(
    Tag,
    { ...props, className },
    createElement(
      motion.span,
      {
        className: 'cinematic-text__visual',
        'aria-hidden': true,
        initial: prefersReducedMotion ? false : 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.65 },
        variants: {
          hidden: {},
          visible: { transition: { staggerChildren: 0.018, delayChildren: 0.04 } },
        },
      },
      visual,
    ),
    createElement('span', { className: 'visually-hidden' }, collectText(children)),
  )
}

export default CinematicText
