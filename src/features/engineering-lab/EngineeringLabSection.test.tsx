// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { EngineeringLabSection } from './EngineeringLabSection'

afterEach(cleanup)

describe('EngineeringLabSection', () => {
  it('steps through the request lifecycle, resets state, and toggles technical details', async () => {
    const user = userEvent.setup()
    render(<EngineeringLabSection />)

    expect(screen.getByText('{ status: "waiting" }')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /Step through/ }))
    expect(
      screen.getByText('{ stage: "React Frontend", processing: true }'),
    ).toBeVisible()

    await user.click(screen.getByRole('button', { name: /Reset/ }))
    expect(screen.getByText('{ status: "waiting" }')).toBeVisible()

    const detailsButton = screen.getByRole('button', {
      name: /Show technical details/,
    })
    expect(detailsButton).toHaveAttribute('aria-expanded', 'false')
    await user.click(detailsButton)
    expect(detailsButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('01 — REQUEST')).toBeVisible()
  })

  it('advances immediately when starting the simulation and allows pausing', async () => {
    const user = userEvent.setup()
    render(<EngineeringLabSection />)

    await user.click(screen.getByRole('button', { name: /Start simulation/ }))
    expect(screen.getByText('PROCESSING')).toBeVisible()
    expect(
      screen.getByText('{ stage: "React Frontend", processing: true }'),
    ).toBeVisible()

    await user.click(screen.getByRole('button', { name: /Pause/ }))
    expect(screen.getByText('READY')).toBeVisible()
  })

  it('switches between architectural decision tabs with accessible pressed state', async () => {
    const user = userEvent.setup()
    render(<EngineeringLabSection />)

    const restTab = screen.getByRole('button', { name: /REST API design/ })
    expect(restTab).toHaveAttribute('aria-pressed', 'false')

    await user.click(restTab)
    expect(restTab).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByText(
        /Create clear contracts between frontend experiences and backend capabilities/,
      ),
    ).toBeVisible()
  })
})
