import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'

// ── Variants ──────────────────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 16 },
  show:   {
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  },
})

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.5, ease: 'easeOut', delay } },
})

const ruleReveal = {
  hidden: { scaleX: 0, originX: 0 },
  show:   { scaleX: 1, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } },
}

// ── Nav links ─────────────────────────────────────────────────────────────────

const LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact', href: '/contact' },
]

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Footer — Section 9.
 * Full black (#0A0A0A) + grain texture.
 * Logo + tagline left. Links right.
 * Legal disclaimer + copyright in bottom strip.
 */
export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.2 })

  return (
    <footer
      ref={ref}
      className="grain"
      style={{
        backgroundColor: 'var(--color-black)',
        position:        'relative',
      }}
    >
      {/* ── Top rule ─────────────────────────────────────────────────── */}
      <motion.div
        variants={ruleReveal}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        style={{
          height:          1,
          backgroundColor: 'var(--color-gray-dark)',
          position:        'absolute',
          top:             0,
          left:            0,
          right:           0,
        }}
      />

      {/* ── Main body ────────────────────────────────────────────────── */}
      <div
        className="container-content"
        style={{ paddingTop: 72, paddingBottom: 48 }}
      >
        {/* Logo + links row */}
        <div
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr auto',
            alignItems:          'flex-start',
            gap:                 48,
            marginBottom:        64,
          }}
        >
          {/* ── Left: logo wordmark + tagline ──────────────────────── */}
          <motion.div
            variants={fadeUp(0.05)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            {/* Logo */}
            <div
              style={{
                display:    'flex',
                alignItems: 'baseline',
                gap:        6,
                marginBottom: 16,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontWeight:    300,
                  fontSize:      28,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color:         'var(--color-white)',
                  lineHeight:    1,
                }}
              >
                Super Day
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize:      9,
                  letterSpacing: '0.1em',
                  color:         'var(--color-gray-dark)',
                  position:      'relative',
                  top:           -2,
                }}
              >
                ®
              </span>
            </div>

            {/* Tagline — exact text from brief */}
            <p
              className="font-mono"
              style={{
                fontSize:      11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color:         'var(--color-gray-mid)',
                lineHeight:    1,
              }}
            >
              Longevity, Prescribed.
            </p>
          </motion.div>

          {/* ── Right: nav links ───────────────────────────────────── */}
          <motion.nav
            variants={fadeUp(0.12)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            aria-label="Footer navigation"
            style={{
              display:       'flex',
              flexDirection: 'column',
              alignItems:    'flex-end',
              gap:           14,
            }}
          >
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono"
                style={{
                  fontSize:      10,
                  letterSpacing: '0.13em',
                  textTransform: 'uppercase',
                  color:         'var(--color-gray-mid)',
                  textDecoration:'none',
                  transition:    'color 0.2s ease',
                  lineHeight:    1,
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-gray-mid)')}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        </div>

        {/* ── Thin divider ─────────────────────────────────────────── */}
        <motion.div
          variants={fadeIn(0.2)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{
            height:          1,
            backgroundColor: 'rgba(58,56,48,0.4)',
            marginBottom:    28,
          }}
        />

        {/* ── Bottom strip: copyright left, legal right ─────────────── */}
        <motion.div
          variants={fadeIn(0.28)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: 'auto 1fr',
            gap:                 '0 48px',
            alignItems:          'flex-start',
          }}
        >
          {/* Copyright */}
          <p
            className="font-mono"
            style={{
              fontSize:      10,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color:         'var(--color-gray-dark)',
              whiteSpace:    'nowrap',
              lineHeight:    1.6,
            }}
          >
            © {new Date().getFullYear()} Super Day.
            <br />
            All rights reserved.
          </p>

          {/* Legal disclaimer — exact brief spec: DM Mono, 10px, gray */}
          <p
            className="font-mono"
            style={{
              fontSize:      10,
              letterSpacing: '0.08em',
              color:         'var(--color-gray-dark)',
              lineHeight:    1.75,
              maxWidth:      640,
            }}
          >
            Not a substitute for professional medical advice, diagnosis, or treatment.
            This website is for informational purposes only. All protocols require a
            licensed physician consultation. Individual results may vary. These
            statements have not been evaluated by the Food and Drug Administration.
            Products and protocols are not intended to diagnose, treat, cure, or
            prevent any disease.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
