// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { ProjectsSection } from './ProjectsSection'

afterEach(cleanup)

describe('ProjectsSection', () => {
  it('lists all 5 projects directly and swaps the active showcase panel on click', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ProjectsSection />
      </MemoryRouter>,
    )

    const tablist = screen.getByRole('tablist', { name: 'Portfolio projects' })
    const tabs = within(tablist).getAllByRole('tab')
    expect(tabs).toHaveLength(5)
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('article', { name: 'TradeSphere' })).toBeVisible()

    const hardwareTab = within(tablist).getByRole('tab', {
      name: /Wasantha Hardware/,
    })
    await user.click(hardwareTab)

    expect(hardwareTab).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false')
    expect(
      screen.getByRole('article', { name: 'Wasantha Hardware' }),
    ).toBeVisible()
    expect(
      screen.getByRole('link', { name: /View case study/ }),
    ).toHaveAttribute('href', '/projects/wasantha-hardware')
  })

  it('supports keyboard roving focus and Prev/Next wrap-around navigation', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ProjectsSection />
      </MemoryRouter>,
    )

    const tablist = screen.getByRole('tablist', { name: 'Portfolio projects' })
    const tabs = within(tablist).getAllByRole('tab')
    const first = tabs[0]
    const second = tabs[1]
    const last = tabs[4]
    expect(first && second && last).toBeTruthy()

    first?.focus()
    await user.keyboard('{ArrowDown}')
    expect(second).toHaveFocus()
    expect(second).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{End}')
    expect(last).toHaveFocus()
    expect(last).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{Home}')
    expect(first).toHaveFocus()
    expect(first).toHaveAttribute('aria-selected', 'true')

    await user.click(screen.getByRole('button', { name: 'Previous project' }))
    expect(last).toHaveAttribute('aria-selected', 'true')
    await user.click(screen.getByRole('button', { name: 'Next project' }))
    expect(first).toHaveAttribute('aria-selected', 'true')
  })
})
