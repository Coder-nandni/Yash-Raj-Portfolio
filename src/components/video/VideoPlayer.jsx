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

function VideoPlayer({ video }) {
  const playerRef = useRef(null)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const updateFullscreen = () => {
      setFullscreen(document.fullscreenElement === playerRef.current)
    }

    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => document.removeEventListener('fullscreenchange', updateFullscreen)
  }, [])

  const togglePlayback = async () => {
    const element = videoRef.current
    if (!element) return

    if (element.paused) {
      try {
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
      <div className={`video-player__screen${playing ? ' is-playing' : ''}`}>
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          aria-label={video.title}
          onLoadedMetadata={(event) => {
            setDuration(event.currentTarget.duration)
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
