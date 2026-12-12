import { motion } from 'framer-motion'
import expertise from '../../data/expertise.js'
import CinematicText from '../../components/animations/CinematicText.jsx'
import WordReveal from '../../components/animations/WordReveal.jsx'
import './Expertise.css'

function Expertise({ prefersReducedMotion }) {
  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    card.style.setProperty('--tilt-x', `${((x - 0.5) * 7).toFixed(2)}deg`)
    card.style.setProperty('--tilt-y', `${((0.5 - y) * 7).toFixed(2)}deg`)
    card.style.setProperty('--light-x', `${(x * 100).toFixed(1)}%`)
    card.style.setProperty('--light-y', `${(y * 100).toFixed(1)}%`)
  }

  const resetCard = (event) => {
    const card = event.currentTarget
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
    card.style.setProperty('--light-x', '50%')
    card.style.setProperty('--light-y', '50%')
  }

  return (
    <section
      id="expertise"
      className="expertise-section"
      aria-labelledby="expertise-title"
    >
      <div className="expertise-section__inner">
        <div className="expertise-section__heading">
          <p className="section-kicker"><span>03</span> WHAT I DO</p>
          <CinematicText id="expertise-title" prefersReducedMotion={prefersReducedMotion}>
            WHAT I BRING <span className="cinematic-text__accent">TO THE TABLE.</span>
          </CinematicText>
          <WordReveal prefersReducedMotion={prefersReducedMotion}>
            Creativity meets strategy. Every frame has a purpose.
          </WordReveal>
        </div>

        <motion.div
          className="expertise-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.065 } },
          }}
        >
          {expertise.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                className="expertise-grid__item"
                key={item.title}
                variants={{
                  hidden: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 22 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.56,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <article
                  className="expertise-card"
                  onPointerMove={handlePointerMove}
                  onPointerLeave={resetCard}
                  style={{ '--card-index': index }}
                >
                  <div className="expertise-card__topline">
                    <span className="expertise-card__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="expertise-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.45} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="expertise-card__accent" aria-hidden="true" />
                </article>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Expertise
