import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import './VideoCard.css'

function formatDuration(seconds) {
  const totalSeconds = Math.floor(seconds)
  const minutes = Math.floor(totalSeconds / 60)
  const remainder = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

function VideoCard({ video, index, prefersReducedMotion, isPreviewing, onPreview, onSelect }) {
  const handlePointerEnter = (event) => {
    if (
      !prefersReducedMotion
      && event.pointerType === 'mouse'
      && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      onPreview(video.id)
    }
  }

  const handlePointerLeave = () => {
    if (isPreviewing) onPreview(null)
  }

  return (
    <motion.article
      className="video-card"
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.52,
        delay: prefersReducedMotion ? 0 : (index % 4) * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <button
        className="video-card__button"
        type="button"
        onClick={() => onSelect(video)}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        aria-label={`Play video: ${video.title}`}
      >
        <span className="video-card__visual">
          <img
            className="video-card__poster"
            src={video.poster}
            alt=""
            loading="lazy"
            decoding="async"
            width="360"
            height="640"
          />
          {isPreviewing && (
            <video
              className="video-card__preview"
              src={video.src}
              muted
              loop
              autoPlay
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex="-1"
            />
          )}
          <span className="video-card__shade" aria-hidden="true" />
          <span className="video-card__play" aria-hidden="true">
            <Play size={22} fill="currentColor" />
          </span>
          <span className="video-card__duration">{formatDuration(video.durationSeconds)}</span>
        </span>
        <span className="video-card__details">
          <span className="video-card__category">{video.categories[0]}</span>
          <span className="video-card__title">{video.title}</span>
          <span className="video-card__filename">{video.fileName}</span>
        </span>
      </button>
    </motion.article>
  )
}

export default VideoCard
