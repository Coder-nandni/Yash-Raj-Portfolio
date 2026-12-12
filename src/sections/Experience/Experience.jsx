import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ExperienceEntry from '../../components/experience/ExperienceEntry.jsx'
import CinematicText from '../../components/animations/CinematicText.jsx'
import WordReveal from '../../components/animations/WordReveal.jsx'
import experience from '../../data/experience.js'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

function Experience({ prefersReducedMotion }) {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !timelineRef.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.7,
          },
        },
      )
    }, sectionRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-section__inner">
        <motion.header
          className="experience-section__heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
        >
          <p className="section-kicker"><span>04</span> PROFESSIONAL EXPERIENCE</p>
          <CinematicText id="experience-title" prefersReducedMotion={prefersReducedMotion}>
            THE JOURNEY <span className="cinematic-text__accent">SO FAR.</span>
          </CinematicText>
          <WordReveal prefersReducedMotion={prefersReducedMotion}>
            Every experience adds a new perspective. Every project creates an opportunity to grow.
          </WordReveal>
        </motion.header>

        <div className="experience-timeline-wrap" ref={timelineRef}>
          <span className="experience-timeline__track" aria-hidden="true" />
          <span className="experience-timeline__progress" ref={lineRef} aria-hidden="true" />
          <ol className="experience-timeline" aria-label="Professional experience">
            {experience.map((entry, index) => (
              <ExperienceEntry
                key={entry.id}
                entry={entry}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Experience
