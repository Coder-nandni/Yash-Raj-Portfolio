import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Showreel from './Showreel.jsx'
import videoAssets, {
  featuredVideo,
  playableVideoAssets,
  videoCategories,
} from '../../data/videos.js'

describe('cinematic showreel', () => {
  it('renders the featured supplied video and all inventory posters without preloading the gallery videos', () => {
    const markup = renderToStaticMarkup(
      createElement(Showreel, { prefersReducedMotion: true }),
    )

    expect(markup).toContain('id="work"')
    expect(markup).toContain(featuredVideo.fileName)
    expect(markup).toContain(`src="${featuredVideo.src}"`)
    expect(markup).toContain('preload="none"')

    for (const video of playableVideoAssets) {
      expect(markup).toContain(video.poster)
      expect(markup).toContain(video.fileName)
    }

    expect(markup.match(/class="video-card"/g)).toHaveLength(playableVideoAssets.length)
    expect(videoAssets).toHaveLength(17)
    expect(playableVideoAssets).toHaveLength(16)
    expect(videoAssets.find((video) => video.id === 'img-2405')).toMatchObject({
      format: 'MOV',
      webPlayable: false,
    })
    expect(markup.match(/<video/g)).toHaveLength(1)
  })

  it('exposes only categories represented by inventoried videos', () => {
    expect(videoCategories).toEqual(
      expect.arrayContaining(['Reels', 'Cinematography', 'Event Coverage', 'Promotional Content']),
    )
    expect(videoCategories).not.toContain('Photography')
  })
})
