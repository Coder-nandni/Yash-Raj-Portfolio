import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Aperture, Compass, Clapperboard, TrendingUp } from 'lucide-react'
import CinematicText from '../../components/animations/CinematicText.jsx'
import WordReveal from '../../components/animations/WordReveal.jsx'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

const stats = [
  { value: 2, suffix: '+', label: 'PROFESSIONAL EXPERIENCE', aria: '2 plus years of professional experience' },
  { value: 10, suffix: 'Cr+', label: 'CUMULATIVE INSTAGRAM VIEWS', aria: '10 crore plus cumulative Instagram views' },
  { value: 30, suffix: 'K+', label: 'COMBINED INSTAGRAM FOLLOWERS', aria: '30 thousand plus combined Instagram followers' },
  { value: 50, suffix: 'K+', label: 'REEL VIEWS*', aria: '50 thousand plus reel views, not an average' },
]

const process = [
  {
    title: 'STRATEGY',
    description: 'Understanding the audience and planning meaningful content.',
    icon: Compass,
  },
  {
    title: 'STORYTELLING',
    description: 'Turning ideas into engaging visual narratives.',
    icon: Aperture,
  },
  {
    title: 'PRODUCTION',
    description: 'Creating content through shooting, cinematography and editing.',
    icon: Clapperboard,
  },
  {
    title: 'IMPACT',
    description: 'Publishing and managing content designed to build engagement and brand visibility.',
    icon: TrendingUp,
  },
]

gsap.registerPlugin(ScrollTrigger)

function About({ prefersReducedMotion }) {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)
  const processRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    let connectorMatchMedia

    const context = gsap.context(() => {
      const countNodes = gsap.utils.toArray('.about__stat-value', statsRef.current)
      const countTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      countNodes.forEach((node, index) => {
        const counter = { value: 0 }
        const target = Number(node.dataset.value)
        const suffix = node.dataset.suffix

        countTimeline.to(
          counter,
          {
            value: target,
            duration: 1.15,
            ease: 'power2.out',
            onUpdate: () => {
              node.textContent = `${Math.round(counter.value)}${suffix}`
            },
            onComplete: () => {
              node.textContent = `${target}${suffix}`
            },
          },
          index * 0.12,
        )
      })

      const steps = gsap.utils.toArray('.about__process-step', processRef.current)
      const connectors = gsap.utils.toArray('.about__process-connector', processRef.current)

      gsap.fromTo(
        steps,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      )

      connectorMatchMedia = gsap.matchMedia()
      connectorMatchMedia.add(
        {
          mobile: '(max-width: 680px)',
          desktop: '(min-width: 681px)',
        },
        ({ conditions }) => {
          const vertical = conditions.mobile
          const scale = vertical ? 'scaleY' : 'scaleX'
          const transformOrigin = vertical ? 'top center' : 'left center'

          gsap.fromTo(
            connectors,
            { [scale]: 0 },
            {
              [scale]: 1,
              duration: 0.6,
              stagger: 0.16,
              ease: 'power2.out',
              transformOrigin,
              scrollTrigger: {
                trigger: processRef.current,
                start: 'top 78%',
                once: true,
              },
            },
          )
        },
      )
    }, sectionRef)

    return () => {
      connectorMatchMedia?.revert()
      context.revert()
    }
  }, [prefersReducedMotion])

  const updatePhotoParallax = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return
    const bounds = sectionRef.current?.getBoundingClientRect()
    if (!bounds) return
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    sectionRef.current.style.setProperty('--about-pointer-x', x.toFixed(3))
    sectionRef.current.style.setProperty('--about-pointer-y', y.toFixed(3))
  }

  const resetPhotoParallax = () => {
    sectionRef.current?.style.setProperty('--about-pointer-x', '0')
    sectionRef.current?.style.setProperty('--about-pointer-y', '0')
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section"
      aria-labelledby="about-title"
      onPointerMove={updatePhotoParallax}
      onPointerLeave={resetPhotoParallax}
    >
      <div className="about-section__inner">
        <div className="about-section__heading">
          <p className="section-kicker"><span>01</span> THE CREATIVE MIND</p>
          <CinematicText id="about-title" prefersReducedMotion={prefersReducedMotion}>
            THE MIND BEHIND <span className="cinematic-text__accent">THE FRAME.</span>
          </CinematicText>
        </div>

        <div className="about-story">
          <motion.figure
            className="about-story__figure"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="about-story__photo-frame">
              <span className="about-story__light" aria-hidden="true" />
              <img
                className="about-story__photo"
                src="/assets/yash/images/Yash_Raj_Photo_Under_2MB.jpg.jpeg"
                alt="Yash Raj in a seated portrait against a warm rust-orange backdrop"
                width="1024"
                height="1536"
                loading="lazy"
                decoding="async"
              />
              <span className="about-story__photo-mark" aria-hidden="true">YR / 01</span>
            </div>
            <figcaption>
              <span>CREATIVE PROFESSIONAL</span>
              <span>BAREILLY, INDIA</span>
            </figcaption>
          </motion.figure>

          <motion.div
            className="about-story__copy"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
          >
            <p className="about-story__overline">A LITTLE ABOUT ME</p>
            <h3>Hi, I’m <span>Yash Raj.</span></h3>
            <WordReveal className="about-story__lead" prefersReducedMotion={prefersReducedMotion}>
              I am a Digital Marketer, Content Creator, Social Media Manager, and PR Professional
              passionate about creating impactful digital experiences.
            </WordReveal>
            <p>
              My work combines creative storytelling, cinematic video production, social media
              strategy, public relations, and brand communication. From planning shoots and creating
              engaging reels to managing digital content and coordinating creative teams, I focus
              on transforming ideas into content that connects with audiences.
            </p>
            <p>
              I believe in creativity, consistency, and delivering quality work that helps
              individuals, businesses, and institutions build a strong digital presence.
            </p>
            <p className="about-story__closing">Let’s Create Something Impactful.</p>
          </motion.div>
        </div>

        <div className="about-stats" ref={statsRef} aria-label="Professional and social media highlights">
          {stats.map((stat) => (
            <div className="about-stats__item" key={stat.label}>
              <span
                className="about__stat-value"
                aria-label={stat.aria}
                data-value={stat.value}
                data-suffix={stat.suffix}
              >
                {prefersReducedMotion ? `${stat.value}${stat.suffix}` : `0${stat.suffix}`}
              </span>
              <span className="about-stats__label">{stat.label}</span>
            </div>
          ))}
          <p className="about-stats__note">* Reel views; not an average.</p>
        </div>

        <div className="about-process">
          <div className="about-process__heading">
            <p className="section-kicker"><span>02</span> A CREATIVE APPROACH</p>
            <CinematicText as="h3" prefersReducedMotion={prefersReducedMotion}>
              HOW I TURN IDEAS <span className="cinematic-text__accent">INTO IMPACT.</span>
            </CinematicText>
            <WordReveal prefersReducedMotion={prefersReducedMotion}>
              Four connected stages, shaped around the story and its audience.
            </WordReveal>
          </div>
          <ol className="about-process__steps" ref={processRef} aria-label="Creative approach">
            {process.map((step, index) => {
              const Icon = step.icon

              return (
                <li className="about__process-step" key={step.title}>
                  <span className="about-process__number">0{index + 1}</span>
                  <span className="about-process__connector" aria-hidden="true" />
                  <span className="about-process__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </li>
              )
            })}
          </ol>
          <p className="about-process__note">
            A presentation of Yash’s creative approach, not a documented proprietary process.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
