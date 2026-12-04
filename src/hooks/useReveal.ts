import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

/**
 * Calm scroll reveal for content below the fold: elements marked `data-reveal` slide in once when
 * they enter the viewport (data-reveal-from="up" for a vertical move). Content that is already
 * visible, prerendered HTML without JavaScript and reduced-motion visitors are never hidden.
 *
 * Positions come only from IntersectionObserver entries (computed after the browser's own layout),
 * never from getBoundingClientRect(): reading layout between attribute writes would force a fresh
 * layout per element right after hydration.
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const decided = new WeakSet<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target
          if (!decided.has(el)) {
            // First report: hide only what is still below the fold; leave the rest as it is.
            decided.add(el)
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) observer.unobserve(el)
            else el.setAttribute('data-reveal', 'pending')
            continue
          }
          if (!entry.isIntersecting) continue
          el.setAttribute('data-reveal', 'in')
          observer.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of document.querySelectorAll('[data-reveal=""]')) observer.observe(el)
    return () => {
      observer.disconnect()
      // Never leave anything hidden behind when the page changes.
      for (const el of document.querySelectorAll('[data-reveal="pending"]')) el.setAttribute('data-reveal', 'in')
    }
  }, [pathname])
}
