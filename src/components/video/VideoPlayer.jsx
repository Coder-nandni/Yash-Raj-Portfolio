import { useEffect, useRef, useState } from 'react'
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import './VideoPlayer.css'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const totalSeconds = Math.floor(seconds)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const remainder = totalSeconds % 60
  const clock = [minutes, remainder].map((part) => String(part).padStart(2, '0')).join(':')

  return hours ? `${String(hours).padStart(2, '0')}:${clock}` : clock
}

function VideoPlayer({ video, preload = 'none', lazy = false }) {
  const playerRef = useRef(null)
  const screenRef = useRef(null)
  const videoRef = useRef(null)
  const sourceAttachedRef = useRef(!lazy)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [aspectRatio, setAspectRatio] = useState(() => (
    video.width > 0 && video.height > 0 ? video.width / video.height : 16 / 9
  ))
  const [frameSize, setFrameSize] = useState(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const video = videoRef.current
    const updateFullscreen = () => {
      setFullscreen(document.fullscreenElement === playerRef.current)
    }

    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => {
      document.removeEventListener('fullscreenchange', updateFullscreen)
      video?.pause()
    }
  }, [])

  useEffect(() => {
    const player = playerRef.current
    const screen = screenRef.current
    if (!player || !screen) return undefined

    const updateFrameSize = () => {
      const availableWidth = player.clientWidth
      if (!availableWidth) return

      const computedMaxHeight = Number.parseFloat(window.getComputedStyle(screen).maxHeight)
      const maxHeight = Number.isFinite(computedMaxHeight)
        ? computedMaxHeight
        : window.innerHeight * 0.78
      const height = Math.min(maxHeight, availableWidth / aspectRatio)
      const width = height * aspectRatio

      setFrameSize((current) => (
        current
        && Math.abs(current.width - width) < 1
        && Math.abs(current.height - height) < 1
          ? current
          : { width, height }
      ))
    }

    updateFrameSize()
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateFrameSize)
    observer?.observe(player)
    window.addEventListener('resize', updateFrameSize)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateFrameSize)
    }
  }, [aspectRatio, fullscreen])

  const togglePlayback = async () => {
    const element = videoRef.current
    if (!element) return

    if (element.paused) {
      try {
        if (!sourceAttachedRef.current) {
          element.src = element.dataset.src || video.src
          element.removeAttribute('data-src')
          sourceAttachedRef.current = true
          element.load()
        }
        await element.play()
        setError('')
      } catch {
        setError('This video could not be played in your browser.')
      }
    } else {
      element.pause()
    }
  }

  const seek = (event) => {
    const nextTime = Number(event.currentTarget.value)
    if (!Number.isFinite(nextTime) || !videoRef.current) return
    videoRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const changeVolume = (event) => {
    const nextVolume = Number(event.currentTarget.value)
    if (!Number.isFinite(nextVolume) || !videoRef.current) return
    videoRef.current.volume = nextVolume
    videoRef.current.muted = nextVolume === 0
    setVolume(nextVolume)
    setMuted(nextVolume === 0)
  }

  const toggleMute = () => {
    const element = videoRef.current
    if (!element) return
    element.muted = !element.muted
    setMuted(element.muted)
  }

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else if (playerRef.current?.requestFullscreen) {
        await playerRef.current.requestFullscreen()
      } else {
        setError('Fullscreen is not available in this browser.')
      }
    } catch {
      setError('Fullscreen is not available in this browser.')
    }
  }

  return (
    <div className="video-player" ref={playerRef}>
      <div
        ref={screenRef}
        className={`video-player__screen${playing ? ' is-playing' : ''}`}
        style={{
          '--video-aspect-ratio': aspectRatio,
          width: frameSize ? `${frameSize.width}px` : '100%',
          height: frameSize ? `${frameSize.height}px` : 'auto',
        }}
      >
        <video
          ref={videoRef}
          src={lazy ? undefined : video.src}
          data-src={lazy ? video.src : undefined}
          poster={video.poster}
          preload={lazy ? 'none' : preload}
          playsInline
          aria-label={video.title}
          onLoadedMetadata={(event) => {
            const element = event.currentTarget
            setDuration(element.duration)
            if (element.videoWidth && element.videoHeight) {
              setAspectRatio(element.videoWidth / element.videoHeight)
            }
            setError('')
          }}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onVolumeChange={(event) => {
            setMuted(event.currentTarget.muted)
            setVolume(event.currentTarget.volume)
          }}
          onError={() => setError('This video could not be loaded. Please try again later.')}
        />
        <button
          className="video-player__center-play"
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <Pause size={27} fill="currentColor" /> : <Play size={27} fill="currentColor" />}
        </button>
        {error && <p className="video-player__error" role="alert">{error}</p>}
      </div>

      <div className="video-player__controls">
        <button
          className="video-player__control"
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <Pause size={19} /> : <Play size={19} />}
        </button>
        <input
          className="video-player__progress"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(currentTime, duration || 0)}
          onChange={seek}
          aria-label="Seek video"
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
          style={{ '--playback-progress': `${duration ? (currentTime / duration) * 100 : 0}%` }}
        />
        <span className="video-player__time" aria-live="off">
          {formatTime(currentTime)} <span>/</span> {formatTime(duration)}
        </span>
        <div className="video-player__volume">
          <button
            className="video-player__control"
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted || volume === 0 ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
          <input
            className="video-player__volume-range"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={muted ? 0 : volume}
            onChange={changeVolume}
            aria-label="Video volume"
            style={{ '--volume-level': `${(muted ? 0 : volume) * 100}%` }}
          />
        </div>
        <button
          className="video-player__control"
          type="button"
          onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          <Maximize size={19} />
        </button>
      </div>
    </div>
  )
}

export default VideoPlayer
