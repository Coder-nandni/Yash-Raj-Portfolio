import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import BrandsInMotion from './BrandsInMotion.jsx'

describe('brands in motion campaign', () => {
  it('renders the supplied local video, Instagram link, and all five supplied photographs', () => {
    const markup = renderToStaticMarkup(
      createElement(BrandsInMotion, { prefersReducedMotion: true }),
    )

    expect(markup).toContain('BRANDS IN MOTION')
    expect(markup).toContain('STORIES THAT CONNECT')
    expect(markup).toContain('CREATE.')
    expect(markup).toContain('href="https://www.instagram.com/reel/DgQEaWNJWZJ/?gwpx=MXJqcmoyZDBqZGY0Ng=="')
    expect(markup).toContain('IMG_2405.MOV')
    expect(markup).toContain('/assets/yash/videos/IMG_2405.MOV')
    expect(markup).toContain('data-src="/assets/yash/videos/IMG_2405.MOV"')
    expect(markup).toContain('preload="none"')
    expect(markup.match(/class="brands-motion__card"/g)).toHaveLength(5)
  })
})
