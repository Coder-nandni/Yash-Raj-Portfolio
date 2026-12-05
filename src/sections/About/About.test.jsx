import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import About from './About.jsx'

describe('about section', () => {
  it('renders the supplied portrait, biography, and requested metrics', () => {
    const markup = renderToStaticMarkup(
      createElement(About, { prefersReducedMotion: true }),
    )

    expect(markup).toContain('id="about"')
    expect(markup).toContain('/assets/yash/images/Yash_Raj_Photo_Under_2MB.jpg.jpeg')
    expect(markup).toContain('Hi, I’m')
    expect(markup).toContain('Social Media Manager, and PR Professional')
    expect(markup).toContain('2+')
    expect(markup).toContain('10Cr+')
    expect(markup).toContain('30K+')
    expect(markup).toContain('50K+')
    expect(markup).toContain('not an average')
  })

  it('renders all four creative approach stages', () => {
    const markup = renderToStaticMarkup(
      createElement(About, { prefersReducedMotion: true }),
    )

    for (const stage of ['STRATEGY', 'STORYTELLING', 'PRODUCTION', 'IMPACT']) {
      expect(markup).toContain(stage)
    }
    expect(markup).toContain('not a documented proprietary process')
  })
})
