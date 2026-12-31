import { describe, expect, it, vi } from 'vitest'
import { profile } from '../../content/profile'
import { createTerminalExecutor } from './terminal-commands'

describe('createTerminalExecutor', () => {
  it('returns documented portfolio summaries and unknown command guidance', () => {
    const navigateTo = vi.fn()
    const openExternalUrl = vi.fn()
    const execute = createTerminalExecutor({ navigateTo, openExternalUrl })

    expect(execute('help')).toContain('Commands:')
    expect(execute('about')).toContain(profile.name)
    expect(execute('education')).toContain(profile.gpaValue)
    expect(execute('contact')).toBe(profile.email)
    expect(execute('unknown-cmd')).toBe(
      'Command not found: unknown-cmd. Type “help”.',
    )
    expect(navigateTo).not.toHaveBeenCalled()
    expect(openExternalUrl).not.toHaveBeenCalled()
  })

  it('navigates to project case studies, shortcuts, resume, and external profiles', () => {
    const navigateTo = vi.fn()
    const openExternalUrl = vi.fn()
    const execute = createTerminalExecutor({ navigateTo, openExternalUrl })

    expect(execute('lostfound')).toBe(
      'Opening Sri Lanka Smart Lost & Found case study…',
    )
    expect(navigateTo).toHaveBeenCalledWith('/projects/smart-lost-and-found-sl')

    expect(execute('hardware')).toBe('Opening Wasantha Hardware case study…')
    expect(navigateTo).toHaveBeenCalledWith('/projects/wasantha-hardware')

    expect(execute('resume')).toBe('Opening résumé…')
    expect(navigateTo).toHaveBeenCalledWith('/resume')

    expect(execute('github')).toBe('Opening GitHub profile…')
    expect(openExternalUrl).toHaveBeenCalledWith(profile.github)

    expect(execute('linkedin')).toBe('Opening LinkedIn profile…')
    expect(openExternalUrl).toHaveBeenCalledWith(profile.linkedin)
  })
})
