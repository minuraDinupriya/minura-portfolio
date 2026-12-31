import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { FluidCursor } from '../components/FluidCursor'
import { SiteHeader } from './SiteHeader'

export function AppShell() {
  const { pathname, hash, key } = useLocation()
  const fragmentNavigationKey = hash ? key : undefined

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    }
  }, [pathname, hash, fragmentNavigationKey])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FluidCursor />
      <SiteHeader />
      <Outlet />
    </>
  )
}
