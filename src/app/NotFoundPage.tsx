import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../content/profile'
import { usePageMetadata } from './use-page-metadata'

export function NotFoundPage() {
  usePageMetadata(
    `Page not found | ${profile.name}`,
    'This portfolio page is unavailable.',
  )

  return (
    <main className="not-found" id="main" tabIndex={-1}>
      <span>404 / LOST NODE</span>
      <h1>
        This route left
        <br />
        the system.
      </h1>
      <Link to="/">
        Return to portfolio <ArrowRight />
      </Link>
    </main>
  )
}
