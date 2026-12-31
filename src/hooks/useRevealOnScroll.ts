import { useEffect } from 'react'

/**
 * Observes elements matching `selector` and applies `visibleClass` as they
 * enter the viewport.
 */
export function useRevealOnScroll(
  selector = '.reveal',
  visibleClass = 'visible',
) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(visibleClass)
          }
        }
      },
      { threshold: 0.12 },
    )

    document
      .querySelectorAll(selector)
      .forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [selector, visibleClass])
}
