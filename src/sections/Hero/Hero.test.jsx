import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Hero from './Hero.jsx'

describe('hero experience', () => {
  it('renders the requested identity, professional roles, and supplied portrait', () => {
    const markup = renderToStaticMarkup(
      createElement(Hero, {
        prefersReducedMotion: true,
        onUnavailableSection: () => {},
      }),
    )

    expect(markup).toContain('aria-label="Yash Raj"')
    expect(markup).toContain('DIGITAL MARKETER')
    expect(markup).toContain('CONTENT CREATOR')
    expect(markup).toContain('CINEMATOGRAPHER')
    expect(markup).toContain('/assets/yash/images/Yash_Raj_Photo_Under_2MB.jpg.jpeg')
    expect(markup).toContain('Turning Ideas Into')
  })

  it('renders both work and collaboration calls to action', () => {
    const markup = renderToStaticMarkup(
      createElement(Hero, {
        prefersReducedMotion: true,
        onUnavailableSection: () => {},
      }),
    )

    expect(markup).toContain('href="#work"')
    expect(markup).toContain('EXPLORE MY WORK')
    expect(markup).toContain('href="#contact"')
    expect(markup).toContain('LET’S COLLABORATE')
  })
})
