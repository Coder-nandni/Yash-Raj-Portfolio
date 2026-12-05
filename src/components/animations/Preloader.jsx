import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

function Preloader({ onComplete, prefersReducedMotion }) {
  const countRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const progress = { value: 0 }
    const tween = gsap.to(progress, {
      value: 100,
      duration: prefersReducedMotion ? 0.12 : 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(progress.value)).padStart(2, '0')
        }
      },
      onComplete,
    })
    const barTween = gsap.to(barRef.current, {
      scaleX: 1,
      duration: prefersReducedMotion ? 0.12 : 0.95,
      ease: 'power2.inOut',
    })

    return () => {
      tween.kill()
      barTween.kill()
    }
  }, [onComplete, prefersReducedMotion])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeInOut' }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="preloader__topline">
        <span>INDEPENDENT CREATIVE PORTFOLIO</span>
        <span className="preloader__counter" aria-hidden="true">
          <span ref={countRef}>00</span><i>%</i>
        </span>
      </div>
      <div className="preloader__identity">
        <span className="preloader__monogram">YR<span>.</span></span>
        <p>YASH RAJ</p>
        <h1>BEYOND <span>THE FRAME</span></h1>
      </div>
      <div className="preloader__track">
        <span ref={barRef} />
      </div>
      <div className="preloader__bottomline">
        <span>CREATIVE DIRECTION · DIGITAL STORIES</span>
        <span>BAREILLY, INDIA</span>
      </div>
    </motion.div>
  )
}

export default Preloader
