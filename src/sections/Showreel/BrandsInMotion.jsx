import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import VideoPlayer from '../../components/video/VideoPlayer.jsx'
import WordReveal from '../../components/animations/WordReveal.jsx'
import CinematicText from '../../components/animations/CinematicText.jsx'
import videoAssets from '../../data/videos.js'
import campaignPhotoOne from '../../../creator-data/images/y1.jpeg'
import campaignPhotoTwo from '../../../creator-data/images/y2.jpeg'
import campaignPhotoThree from '../../../creator-data/images/y3.jpeg'
import campaignPhotoFour from '../../../creator-data/images/y4.jpeg'
import campaignPhotoFive from '../../../creator-data/images/IMG_8569.PNG'
import './BrandsInMotion.css'

gsap.registerPlugin(ScrollTrigger)

const sourceCampaignVideo = videoAssets.find((video) => video.id === 'img-2405')
const featuredCampaign = sourceCampaignVideo
  ? { ...sourceCampaignVideo, width: 1080, height: 1920 }
  : null

const campaignPhotos = [
  { src: campaignPhotoOne, fileName: 'y1.jpeg', alt: 'Yash Raj wearing a light blue traditional outfit in a bright corridor' },
  { src: campaignPhotoTwo, fileName: 'y2.jpeg', alt: 'Detail of the embroidered light blue traditional outfit' },
  { src: campaignPhotoThree, fileName: 'y3.jpeg', alt: 'Yash Raj in a light blue traditional outfit in a bright corridor' },
  { src: campaignPhotoFour, fileName: 'y4.jpeg', alt: 'Yash Raj wearing a burgundy shirt against a burnt orange backdrop' },
  { src: campaignPhotoFive, fileName: 'IMG_8569.PNG', alt: 'Yash Raj portrait in a light blue outfit in a corridor' },
]

const instagramReel = 'https://www.instagram.com/reel/DgQEaWNJWZJ/?gwpx=MXJqcmoyZDBqZGY0Ng=='

function BrandsInMotion({ prefersReducedMotion }) {
  const sectionRef = useRef(null)
  const featureRef = useRef(null)
  const featureMaskRef = useRef(null)
  const galleryRef = useRef(null)
  const spotlightRef = useRef(null)
  const viewerRef = useRef(null)
  const pointerFrameRef = useRef(0)
  const pointerTargetRef = useRef({ x: 0, y: 0, card: null })
  const activeCardRef = useRef(null)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const context = gsap.context(() => {
      if (featureMaskRef.current) {
        gsap.fromTo(
          featureMaskRef.current,
          { xPercent: 0, autoAlpha: 1 },
          {
            xPercent: 102,
            autoAlpha: 1,
            duration: 1.1,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: featureRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        )
      }

      const cards = galleryRef.current?.querySelectorAll('.brands-motion__card-content')
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  useEffect(() => () => {
    if (pointerFrameRef.current) window.cancelAnimationFrame(pointerFrameRef.current)
  }, [])

  useEffect(() => {
    const marquee = sectionRef.current?.querySelector('.brands-motion__marquee')
    if (!marquee || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(([entry]) => {
      marquee.classList.toggle('is-in-view', entry.isIntersecting)
    })
    observer.observe(marquee)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const dialog = viewerRef.current
    if (!selectedImage || !dialog) return undefined

    dialog.showModal()
    document.body.classList.add('brands-image-viewer-open')
    const handleClose = () => setSelectedImage(null)
    dialog.addEventListener('close', handleClose)

    return () => {
      dialog.removeEventListener('close', handleClose)
      document.body.classList.remove('brands-image-viewer-open')
      if (dialog.open) dialog.close()
    }
  }, [selectedImage])

  const updatePointerEffects = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return
    if (viewerRef.current?.open) return

    pointerTargetRef.current = {
      x: event.clientX,
      y: event.clientY,
      card: event.target.closest?.('.brands-motion__card') || null,
    }
    if (pointerFrameRef.current) return

    pointerFrameRef.current = window.requestAnimationFrame(() => {
      pointerFrameRef.current = 0
      const section = sectionRef.current
      const spotlight = spotlightRef.current
      if (!section || !spotlight) return

      const { x: pointerX, y: pointerY, card } = pointerTargetRef.current
      const sectionBounds = section.getBoundingClientRect()
      spotlight.style.transform = `translate3d(${pointerX - sectionBounds.left}px, ${pointerY - sectionBounds.top}px, 0)`

      if (activeCardRef.current && activeCardRef.current !== card) {
        activeCardRef.current.style.setProperty('--campaign-tilt-x', '0deg')
        activeCardRef.current.style.setProperty('--campaign-tilt-y', '0deg')
        activeCardRef.current.classList.remove('is-pointer-active')
      }

      if (card) {
        const cardBounds = card.getBoundingClientRect()
        const x = (pointerX - cardBounds.left) / cardBounds.width
        const y = (pointerY - cardBounds.top) / cardBounds.height
        card.classList.add('is-pointer-active')
        card.style.setProperty('--campaign-tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`)
        card.style.setProperty('--campaign-tilt-y', `${((x - 0.5) * 5).toFixed(2)}deg`)
      }
      activeCardRef.current = card
    })
  }

  const resetPointerEffects = () => {
    if (pointerFrameRef.current) {
      window.cancelAnimationFrame(pointerFrameRef.current)
      pointerFrameRef.current = 0
    }
    if (activeCardRef.current) {
      activeCardRef.current.style.setProperty('--campaign-tilt-x', '0deg')
      activeCardRef.current.style.setProperty('--campaign-tilt-y', '0deg')
      activeCardRef.current.classList.remove('is-pointer-active')
      activeCardRef.current = null
    }
    if (spotlightRef.current) spotlightRef.current.style.removeProperty('transform')
  }

  if (!featuredCampaign) return null

  return (
    <section
      ref={sectionRef}
      id="brands-in-motion"
      className="brands-motion"
      aria-labelledby="brands-motion-title"
      onPointerMove={updatePointerEffects}
      onPointerLeave={resetPointerEffects}
    >
      <span ref={spotlightRef} className="brands-motion__spotlight" aria-hidden="true" />
      <div className="brands-motion__inner">
        <header className="brands-motion__heading">
          <p className="section-kicker"><span>05</span> CAMPAIGN STORIES</p>
          <CinematicText id="brands-motion-title" className="brands-motion__title" prefersReducedMotion={prefersReducedMotion}>
            BRANDS IN MOTION <span className="cinematic-text__accent">— STORIES THAT CONNECT</span>
          </CinematicText>
          <WordReveal as="h3" className="brands-motion__kinetic" prefersReducedMotion={prefersReducedMotion}>
            CREATE. CAPTURE. CONNECT.
          </WordReveal>
          <p className="brands-motion__intro">
            Real frames, one campaign story at a time.
          </p>
        </header>

        <div className="brands-motion__feature" ref={featureRef}>
          <div className="brands-motion__player">
            <VideoPlayer video={featuredCampaign} preload="none" lazy />
          </div>
          <div className="brands-motion__caption">
            <p className="brands-motion__eyebrow">FEATURED PROMOTIONAL VIDEO / MOV</p>
            <h3>{featuredCampaign.title}</h3>
            <p>The supplied local campaign video. Playback depends on HEVC support in the browser and device.</p>
            <span>{featuredCampaign.fileName}</span>
            <a className="brands-motion__instagram" href={instagramReel} target="_blank" rel="noopener noreferrer">
              WATCH ON INSTAGRAM <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <span ref={featureMaskRef} className="brands-motion__feature-mask" aria-hidden="true" />
        </div>

        <div className="brands-motion__gallery" ref={galleryRef}>
          <div className="brands-motion__gallery-heading">
            <div>
              <p className="brands-motion__eyebrow">CAMPAIGN PHOTOGRAPHS &amp; POSTS</p>
              <h3>Selected campaign frames.</h3>
            </div>
            <p>PHOTOGRAPHS / 05</p>
          </div>

          <div className="brands-motion__grid">
            {campaignPhotos.map((photo, index) => (
              <button
                className="brands-motion__card"
                key={photo.fileName}
                type="button"
                onClick={() => setSelectedImage(photo)}
                aria-label={`View full photograph: ${photo.alt}`}
              >
                <span className="brands-motion__card-content">
                  <span className="brands-motion__image-wrap">
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="brands-motion__image-shade" aria-hidden="true" />
                    <span className="brands-motion__image-meta">
                      <span>CAMPAIGN IMAGE</span>
                      <span>0{index + 1}</span>
                    </span>
                    <span className="brands-motion__image-action" aria-hidden="true">
                      VIEW FRAME <ArrowUpRight size={15} />
                    </span>
                  </span>
                  <span className="brands-motion__card-title">CAMPAIGN FRAME / 0{index + 1}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="brands-motion__marquee" aria-label="Campaign storytelling, visual production, brand collaboration">
        <div className="brands-motion__marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span className="brands-motion__marquee-copy" key={copy}>
              <span>CAMPAIGN STORYTELLING</span><i>✳</i>
              <span>VISUAL PRODUCTION</span><i>✳</i>
              <span>BRAND COLLABORATION</span><i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <dialog
        className="brands-motion__viewer"
        ref={viewerRef}
        aria-label={selectedImage ? `Full photograph: ${selectedImage.fileName}` : 'Campaign photograph viewer'}
        onClick={(event) => {
          if (event.target === viewerRef.current) viewerRef.current.close()
        }}
      >
        {selectedImage && (
          <figure>
            <button
              className="brands-motion__viewer-close"
              type="button"
              aria-label="Close image viewer"
              onClick={() => viewerRef.current?.close()}
            >
              <X size={21} />
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <figcaption>
              <span>CAMPAIGN FRAME / {selectedImage.fileName}</span>
              <span>{selectedImage.fileName}</span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}

export default BrandsInMotion
