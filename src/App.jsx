import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import CustomCursor from './components/common/CustomCursor.jsx'
import Navigation from './components/layout/Navigation.jsx'
import Preloader from './components/animations/Preloader.jsx'
import Hero from './sections/Hero/Hero.jsx'
import About from './sections/About/About.jsx'
import Expertise from './sections/Expertise/Expertise.jsx'
import Experience from './sections/Experience/Experience.jsx'
import BrandsInMotion from './sections/Showreel/BrandsInMotion.jsx'
import Showreel from './sections/Showreel/Showreel.jsx'
import Contact from './sections/Contact/Contact.jsx'
import useSmoothScroll from './hooks/useSmoothScroll.js'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useSmoothScroll(prefersReducedMotion)

  useEffect(() => () => window.clearTimeout(noticeTimer.current), [])

  const handleUnavailableSection = useCallback((event) => {
    const targetId = event.currentTarget.getAttribute('href')?.slice(1)
    if (!targetId || document.getElementById(targetId)) return

    event.preventDefault()
    const label = event.currentTarget.textContent.replace(/^\s*\d+\s*/, '').replace(/\s+/g, ' ').trim()
    setNotice(`${label} will be available in a later phase.`)
    window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 2400)
  }, [])

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <Preloader
            onComplete={() => setIsLoading(false)}
            prefersReducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
      <Navigation onUnavailableSection={handleUnavailableSection} />
      <main>
        <Hero
          prefersReducedMotion={prefersReducedMotion}
          onUnavailableSection={handleUnavailableSection}
        />
        <About prefersReducedMotion={prefersReducedMotion} />
        <Expertise prefersReducedMotion={prefersReducedMotion} />
        <Experience prefersReducedMotion={prefersReducedMotion} />
        <BrandsInMotion prefersReducedMotion={prefersReducedMotion} />
        <Showreel prefersReducedMotion={prefersReducedMotion} />
        <Contact prefersReducedMotion={prefersReducedMotion} />
      </main>
      <CustomCursor />
      <AnimatePresence>
        {notice && (
          <motion.div
            className="phase-notice"
            role="status"
            initial={{ opacity: 0, x: '-50%', y: 12 }}
            animate={{ opacity: 1, x: '-50%', y: 0 }}
            exit={{ opacity: 0, x: '-50%', y: 8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: 'easeOut',
            }}
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
