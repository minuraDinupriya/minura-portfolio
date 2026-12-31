import { ArrowDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink } from '../components/ExternalLink'
import { Monogram } from '../components/Icons'
import { profile } from '../content/profile'
import { primaryNavItems, resumeDownload } from './site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  function closeMenu() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <header className="nav-shell">
        <Monogram />
        <nav className="desktop-nav" aria-label="Primary">
          {primaryNavItems.map(({ label, to }) => (
            <Link key={label} to={to} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="nav-resume" href={resumeDownload} download>
          Resume <ArrowDown size={13} />
        </a>
        <button
          type="button"
          className="menu-button"
          ref={triggerRef}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </header>
      <div
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
        id="mobile-menu"
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeMenu()
        }}
      >
        <div className="mobile-menu-top">
          <Monogram />
          <button
            type="button"
            ref={closeRef}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile">
          {primaryNavItems.map(({ label, to }, index) => (
            <Link
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              style={{ '--i': index } as React.CSSProperties}
            >
              <small>0{index + 1}</small>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mobile-social">
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>
    </>
  )
}
