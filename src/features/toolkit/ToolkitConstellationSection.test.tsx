// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { ToolkitConstellationSection } from './ToolkitConstellationSection'

afterEach(cleanup)

describe('ToolkitConstellationSection', () => {
  it('updates selected state and displays real project links for mapped technologies', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ToolkitConstellationSection />
      </MemoryRouter>,
    )

    const constellation = screen.getByRole('group', {
      name: 'Technology constellation',
    })
    const springBootButton = within(constellation).getByRole('button', {
      name: 'Spring Boot',
    })
    const flutterButton = within(constellation).getByRole('button', {
      name: 'Flutter',
    })

    expect(springBootButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('link', { name: /TradeSphere/ })).toHaveAttribute(
      'href',
      '/projects/tradesphere',
    )

    await user.click(flutterButton)
    expect(flutterButton).toHaveAttribute('aria-pressed', 'true')
    expect(springBootButton).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('link', { name: /FocusPilot/ })).toHaveAttribute(
      'href',
      '/projects/focuspilot',
    )
  })
})
