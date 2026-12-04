import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

/**
 * Calm scroll reveal for content below the fold: elements marked `data-reveal` slide in once when
 * they enter the viewport (data-reveal-from="up" for a vertical move). Content that is already
 * visible, prerendered HTML without JavaScript and reduced-motion visitors are never hidden.
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-reveal', 'in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const frame = requestAnimationFrame(() => {
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal=""]')) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue
        el.setAttribute('data-reveal', 'pending')
        observer.observe(el)
      }
    })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      // Never leave anything hidden behind when the page changes.
      for (const el of document.querySelectorAll('[data-reveal="pending"]')) el.setAttribute('data-reveal', 'in')
    }
  }, [pathname])
}
