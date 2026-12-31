import { useEffect } from 'react'

/**
 * Progressively enhances matching elements with scroll-triggered reveals using
 * `data-revealed="true"` so dynamic React `className` updates never clear a
 * revealed element's visible state.
 */
export function useRevealOnScroll(selector = '.reveal') {
  useEffect(() => {
    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll(selector))
    if (!elements.length) return

    const markRevealed = (element: Element) => {
      element.setAttribute('data-revealed', 'true')
    }

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const element of elements) markRevealed(element)
      return
    }

    root.classList.add('reveal-enabled')

    const revealInView = () => {
      const viewportBottom = window.innerHeight * 0.98
      for (const element of elements) {
        if (element.hasAttribute('data-revealed')) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= viewportBottom) {
          markRevealed(element)
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            markRevealed(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -2% 0px' },
    )

    revealInView()
    for (const element of elements) {
      if (!element.hasAttribute('data-revealed')) {
        observer.observe(element)
      }
    }

    window.addEventListener('hashchange', revealInView)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', revealInView)
      root.classList.remove('reveal-enabled')
    }
  }, [selector])
}
