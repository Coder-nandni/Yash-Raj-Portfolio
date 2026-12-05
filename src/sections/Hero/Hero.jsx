import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Hero.css'

const HeroScene = lazy(() => import('../../components/3d/HeroScene.jsx'))
const name = ['Y', 'A', 'S', 'H', '\u00a0', 'R', 'A', 'J']
const roles = ['DIGITAL MARKETER', 'CONTENT CREATOR', 'CINEMATOGRAPHER']

gsap.registerPlugin(ScrollTrigger)

function Hero({ prefersReducedMotion, onUnavailableSection }) {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const portraitRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion || !titleRef.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        titleRef.current.querySelectorAll('.hero__letter'),
        { yPercent: 115, opacity: 0, rotateX: -45 },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.055,
          delay: 0.12,
        },
      )

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 38, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.16 },
        )
        gsap.to(portraitRef.current, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      }
    }, heroRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  const updateParallax = (event) => {
    if (prefersReducedMotion || !heroRef.current || event.pointerType !== 'mouse') return
    const bounds = heroRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    heroRef.current.style.setProperty('--pointer-x', `${x.toFixed(3)}`)
    heroRef.current.style.setProperty('--pointer-y', `${y.toFixed(3)}`)
  }

  const resetParallax = () => {
    heroRef.current?.style.setProperty('--pointer-x', '0')
    heroRef.current?.style.setProperty('--pointer-y', '0')
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={updateParallax}
      onPointerLeave={resetParallax}
    >
      <Suspense fallback={<div className="hero-scene" aria-hidden="true" />}>
        <HeroScene eventSource={heroRef} prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      <div className="hero__ambient hero__ambient--left" />
      <div className="hero__ambient hero__ambient--right" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__portrait-wrap" ref={portraitRef}>
        <div className="hero__portrait-glow" />
        <img
          className="hero__portrait"
          src="/assets/yash/images/Yash_Raj_Photo_Under_2MB.jpg.jpeg"
          alt="Portrait of Yash Raj, seated against a warm rust-orange background"
          width="1024"
          height="1536"
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero__portrait-frame" aria-hidden="true" />
        <span className="hero__portrait-caption">THE PERSON BEHIND THE FRAME</span>
      </div>

      <div className="hero__content">
        <motion.div
          className="hero__eyebrow"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
        >
          <span className="hero__eyebrow-line" />
          <span>HELLO, I’M</span>
          <span className="hero__eyebrow-city">BAREILLY, INDIA</span>
        </motion.div>

        <h1 id="hero-title" className="hero__title" aria-label="Yash Raj">
          <span className="hero__title-visual" ref={titleRef} aria-hidden="true">
            {name.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className={`hero__letter${index > 4 ? ' hero__letter--accent' : ''}`}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <motion.div
          className="hero__roles"
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
          }}
        >
          {roles.map((role, index) => (
            <motion.span
              key={role}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              {role}
              {index < roles.length - 1 && <i aria-hidden="true">/</i>}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.84, ease: 'easeOut' }}
        >
          “Turning Ideas Into <span>Visual Stories.</span>”
        </motion.p>

        <motion.p
          className="hero__description"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.98, ease: 'easeOut' }}
        >
          Creating impactful digital experiences through storytelling, content production and
          creative strategy.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.08, ease: 'easeOut' }}
        >
          <a className="button button--primary" href="#work" onClick={onUnavailableSection}>
            <span>EXPLORE MY WORK</span>
            <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <a className="button button--secondary" href="#contact" onClick={onUnavailableSection}>
            <span>LET’S COLLABORATE</span>
            <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <div className="hero__side-note" aria-hidden="true">
        <span>STORYTELLING · STRATEGY · CINEMA</span>
        <span className="hero__side-rule" />
        <span>INDIA / 28.36°N 79.43°E</span>
      </div>

      <a
        className="hero__scroll"
        href="#about"
        aria-label="Scroll to discover"
        onClick={onUnavailableSection}
      >
        <span>SCROLL TO DISCOVER</span>
        <ArrowDownRight size={16} strokeWidth={1.4} aria-hidden="true" />
      </a>

      <div className="hero__index" aria-hidden="true">
        <span>01</span>
        <span>/</span>
        <span>01</span>
      </div>
    </section>
  )
}

export default Hero
