import { useEffect } from 'react'
import Lenis from 'lenis'

function useSmoothScroll(prefersReducedMotion) {
  useEffect(() => {
    if (prefersReducedMotion) return undefined

    const lenis = new Lenis({
      autoRaf: true,
      anchors: false,
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    })

    return () => lenis.destroy()
  }, [prefersReducedMotion])
}

export default useSmoothScroll
