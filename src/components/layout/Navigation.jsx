import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERTISE', href: '#expertise' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
]

function Navigation({ onUnavailableSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let frameId = 0
    const updateScrollState = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
      })
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateScrollState)
    }
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const visibleSections = new Map()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.set(`#${entry.target.id}`, entry.intersectionRatio)
        else visibleSections.delete(`#${entry.target.id}`)
      })

      const current = [...visibleSections.entries()].sort((first, second) => second[1] - first[1])[0]
      if (current) setActiveHref(current[0])
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] })

    links.forEach(({ href }) => {
      const section = document.getElementById(href.slice(1))
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <a className="site-header__logo" href="#home" aria-label="Yash Raj home" onClick={closeMenu}>
        YR<span>.</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => {
          const isActive = activeHref === link.href
          return (
            <a
              key={link.href}
              href={link.href}
              className={isActive ? 'is-active' : ''}
              aria-current={isActive ? 'location' : undefined}
              onClick={onUnavailableSection}
            >
              {link.label}
            </a>
          )
        })}
      </nav>

      <a className="site-header__availability" href="#contact" onClick={onUnavailableSection}>
        <span />
        AVAILABLE FOR PROJECTS
      </a>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
          >
            {links.map((link, index) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => {
                    onUnavailableSection(event)
                    closeMenu()
                  }}
                >
                  <span>0{index + 1}</span>
                  {link.label}
                </a>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navigation
