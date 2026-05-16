import { motion } from '../lib/motion'
import { useScrolled } from '../hooks/useScrolled'

/**
 * Nav — Sticky, 64px tall.
 * Transparent on load → solid #0A0A0A on scroll.
 * Logo: "SUPER DAY" wordmark (Cormorant Garamond, white).
 * Right: outlined "GET STARTED" CTA.
 *
 * @param {{ onGetStarted: () => void }} props
 */
export default function Nav({ onGetStarted }) {
  const scrolled = useScrolled(24)

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ height: 64 }}
      animate={{
        backgroundColor: scrolled ? '#0A0A0A' : 'rgba(10,10,10,0)',
        borderBottomColor: scrolled ? 'rgba(58,56,48,0.4)' : 'rgba(58,56,48,0)',
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Bottom border line that fades in on scroll */}
      <div
        className="absolute inset-0 border-b transition-opacity duration-300"
        style={{
          borderColor: 'rgba(58,56,48,0.4)',
          opacity: scrolled ? 1 : 0,
        }}
      />

      <div
        className="container-content h-full flex items-center justify-between"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* ── Logo ─────────────────────────────────────────── */}
        <a
          href="/"
          aria-label="SUPER DAY — home"
          className="flex items-baseline gap-[6px] no-underline select-none"
        >
          <span
            className="font-display text-white"
            style={{
              fontWeight: 300,
              fontSize: 22,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            Super Day
          </span>
          <span
            className="font-mono"
            style={{
              fontSize: 9,
              letterSpacing: '0.12em',
              color: 'var(--color-gray-mid)',
              textTransform: 'uppercase',
              position: 'relative',
              top: -2,
            }}
          >
            ®
          </span>
        </a>

        {/* ── Right: Nav links + CTA ───────────────────────── */}
        <div className="flex items-center gap-8">
          {/* Ghost links — visible on wider screens */}
          <nav className="hidden md:flex items-center gap-7">
            {[
              { label: 'Protocols',   href: '#protocols'           },
              { label: 'Free Labs',   href: '#labs'                },
              { label: 'Coming Soon', href: '#expanding-protocols' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-mono text-white no-underline transition-colors duration-200"
                style={{
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gray-mid)',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-gray-mid)')}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* GET STARTED — outlined button */}
          <button
            onClick={onGetStarted}
            className="btn-outline"
            style={{ padding: '10px 22px' }}
            aria-label="Begin health assessment"
          >
            <span>Get Started</span>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
