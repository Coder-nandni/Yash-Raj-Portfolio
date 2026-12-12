import { useEffect, useRef } from 'react'

function CustomCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0
    let cursorEnabled = false
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY

    const animateRing = () => {
      const deltaX = targetX - ringX
      const deltaY = targetY - ringY
      ringX += deltaX * 0.2
      ringY += deltaY * 0.2

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }

      if (Math.abs(deltaX) + Math.abs(deltaY) > 0.2) {
        frameId = window.requestAnimationFrame(animateRing)
      } else {
        ringX = targetX
        ringY = targetY
        frameId = 0
      }
    }

    const updatePointer = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!frameId) frameId = window.requestAnimationFrame(animateRing)
    }

    const updateCursorAvailability = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches
      if (shouldEnable === cursorEnabled) return

      cursorEnabled = shouldEnable
      document.body.classList.toggle('has-custom-cursor', cursorEnabled)
      if (cursorEnabled) {
        const centerX = window.innerWidth / 2
        const centerY = window.innerHeight / 2
        cursorRef.current?.style.setProperty('transform', `translate3d(${centerX}px, ${centerY}px, 0)`)
        ringRef.current?.style.setProperty('transform', `translate3d(${centerX}px, ${centerY}px, 0)`)
        window.addEventListener('pointermove', updatePointer, { passive: true })
      } else {
        window.removeEventListener('pointermove', updatePointer)
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const subscribe = (mediaQuery) => {
      if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', updateCursorAvailability)
      else mediaQuery.addListener(updateCursorAvailability)
    }
    const unsubscribe = (mediaQuery) => {
      if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', updateCursorAvailability)
      else mediaQuery.removeListener(updateCursorAvailability)
    }

    subscribe(finePointer)
    subscribe(reducedMotion)
    updateCursorAvailability()

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', updatePointer)
      window.cancelAnimationFrame(frameId)
      unsubscribe(finePointer)
      unsubscribe(reducedMotion)
    }
  }, [])

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__dot" ref={cursorRef} />
      <span className="custom-cursor__ring" ref={ringRef} />
    </div>
  )
}

export default CustomCursor
