import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Experience from './Experience.jsx'
import experience from '../../data/experience.js'

describe('professional experience section', () => {
  it('renders all six documented organizations and roles', () => {
    const markup = renderToStaticMarkup(
      createElement(Experience, { prefersReducedMotion: true }),
    )

    for (const entry of experience) {
      expect(markup).toContain(entry.organization)
      expect(markup).toContain(entry.role.replaceAll('&', '&amp;'))
      for (const responsibility of entry.responsibilities) {
        expect(markup).toContain(responsibility)
      }
    }

    expect(experience).toHaveLength(6)
  })

  it('shows only the duration documented by the CV', () => {
    const entriesWithDurations = experience.filter((entry) => entry.duration)

    expect(entriesWithDurations).toHaveLength(1)
    expect(entriesWithDurations[0]).toMatchObject({
      organization: 'DBS Global University',
      duration: '1-Week Project',
    })
  })
})
