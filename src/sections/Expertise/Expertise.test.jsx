import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Expertise from './Expertise.jsx'

describe('expertise section', () => {
  it('renders the complete set of twelve CV-grounded expertise cards', () => {
    const markup = renderToStaticMarkup(
      createElement(Expertise, { prefersReducedMotion: true }),
    )
    const titles = [
      'Social Media Management',
      'Content Strategy &amp; Planning',
      'Content Creation',
      'Reels &amp; Short-Form Video Production',
      'Video Shooting &amp; Editing',
      'Cinematography',
      'Creative Direction',
      'Digital Marketing',
      'Campaign Planning',
      'Event Branding &amp; Coverage',
      'Influencer &amp; Creator Collaborations',
      'Team Coordination',
    ]

    for (const title of titles) {
      expect(markup).toContain(title)
    }
    expect(markup.match(/class="expertise-card"/g)).toHaveLength(12)
  })
})
