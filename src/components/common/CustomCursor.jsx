import { useEffect, useRef } from 'react'

function CustomCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || reducedMotion.matches) return undefined

    document.body.classList.add('has-custom-cursor')
    let frameId = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY

    const updatePointer = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
    }

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      frameId = window.requestAnimationFrame(animateRing)
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })
    frameId = window.requestAnimationFrame(animateRing)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', updatePointer)
      window.cancelAnimationFrame(frameId)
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
