import { useState, useEffect } from 'react'

/**
 * Returns true once the page has scrolled past `threshold` pixels.
 * Used by Nav to switch from transparent → solid black.
 */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)

    // Set initial state in case page loads mid-scroll
    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
