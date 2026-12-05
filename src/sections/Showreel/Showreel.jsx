import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import VideoCard from '../../components/video/VideoCard.jsx'
import VideoPlayer from '../../components/video/VideoPlayer.jsx'
import { featuredVideo, playableVideoAssets, videoCategories } from '../../data/videos.js'
import './Showreel.css'

function Showreel({ prefersReducedMotion }) {
  const [activeCategory, setActiveCategory] = useState('All Work')
  const [previewId, setPreviewId] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!selectedVideo || !dialog) return undefined

    dialog.showModal()
    const clearSelection = () => setSelectedVideo(null)
    dialog.addEventListener('close', clearSelection)

    return () => {
      dialog.removeEventListener('close', clearSelection)
      if (dialog.open) dialog.close()
    }
  }, [selectedVideo])

  const filteredVideos = activeCategory === 'All Work'
    ? playableVideoAssets
    : playableVideoAssets.filter((video) => video.categories.includes(activeCategory))

  const selectVideo = (video) => {
    setPreviewId(null)
    setSelectedVideo(video)
  }

  return (
    <section
      id="work"
      className="showreel-section"
      aria-labelledby="showreel-title"
    >
      <div className="showreel-section__inner">
        <motion.header
          className="showreel-section__heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
        >
          <p className="section-kicker"><span>06</span> SELECTED STORIES</p>
          <h2 id="showreel-title">EVERY FRAME TELLS <span>A STORY.</span></h2>
          <p>Creativity in motion. Stories beyond the ordinary.</p>
        </motion.header>

        <div className="showreel-feature">
          <div className="showreel-feature__player">
            <VideoPlayer video={featuredVideo} />
          </div>
          <div className="showreel-feature__caption">
            <p className="showreel-feature__eyebrow">FEATURED VIDEO / {featuredVideo.format}</p>
            <h3>{featuredVideo.title}</h3>
            <p>
              A portrait-led moment selected from the supplied video collection.
            </p>
            <span>{featuredVideo.fileName}</span>
          </div>
        </div>

        <div className="showreel-gallery">
          <div className="showreel-gallery__heading">
            <div>
              <p className="section-kicker"><span>01</span> THE VIDEO ARCHIVE</p>
              <h3>Stories, in every format.</h3>
            </div>
            <p>{filteredVideos.length} videos / actual supplied footage</p>
          </div>

          <div className="showreel-filters" role="group" aria-label="Filter videos by category">
            {['All Work', ...videoCategories].map((category) => (
              <button
                className={`showreel-filter${activeCategory === category ? ' is-active' : ''}`}
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category)
                  setPreviewId(null)
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div className="showreel-grid" layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredVideos.map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  index={index}
                  prefersReducedMotion={prefersReducedMotion}
                  isPreviewing={previewId === video.id}
                  onPreview={setPreviewId}
                  onSelect={selectVideo}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="showreel-dialog"
        aria-label={selectedVideo ? `Video player: ${selectedVideo.title}` : 'Video player'}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close()
        }}
      >
        {selectedVideo && (
          <div className="showreel-dialog__content">
            <div className="showreel-dialog__heading">
              <div>
                <p>{selectedVideo.categories[0]}</p>
                <h2>{selectedVideo.title}</h2>
              </div>
              <button
                className="showreel-dialog__close"
                type="button"
                aria-label="Close video player"
                onClick={() => dialogRef.current?.close()}
              >
                <X size={21} />
              </button>
            </div>
            <VideoPlayer key={selectedVideo.id} video={selectedVideo} />
            <p className="showreel-dialog__filename">{selectedVideo.fileName}</p>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default Showreel
