import { useEffect, useRef, useState } from 'react'

/**
 * Triggers once when the element enters the viewport.
 * Used for section-entry animations (fade-in + 24px translateY).
 *
 * @param {{ threshold?: number, rootMargin?: string }} options
 * @returns {{ ref: React.RefObject, inView: boolean }}
 */
export function useInView({ threshold = 0.15, rootMargin = '0px' } = {}) {
  const ref     = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // fire once only
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, inView }
}
