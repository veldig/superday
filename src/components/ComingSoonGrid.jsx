import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'
import ComingSoonCard, { COMING_SOON_CATEGORIES, cardVariant } from './ComingSoonCard'

// ── Variants ──────────────────────────────────────────────────────────────────

const headerVariant = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const subVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
}

const gridVariant = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

// ── Category color strip at top ───────────────────────────────────────────────

const COLOR_STRIP_ITEMS = [
  { label: 'ED',           color: 'var(--color-ed)'           },
  { label: 'Weight Loss',  color: 'var(--color-weight)'       },
  { label: 'Testosterone', color: 'var(--color-testosterone)' },
  { label: 'Anti-Fungal',  color: 'var(--color-antifungal)'   },
]

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ComingSoonGrid — Section 6.
 * White section background. Dark cards in 2×2 grid.
 * Category color = top border + lock icon + badge only.
 *
 * @param {{ onNotify?: (category: string, email: string) => void }} props
 */
export default function ComingSoonGrid({ onNotify }) {
  const { ref: headerRef, inView: headerInView } = useInView({ threshold: 0.2 })
  const { ref: gridRef,   inView: gridInView   } = useInView({ threshold: 0.08 })

  return (
    <section
      id="expanding-protocols"
      className="section-padding"
      style={{ backgroundColor: 'var(--color-white)' }}
    >
      <div className="container-content">

        {/* ── Section header ───────────────────────────────────────────── */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? 'show' : 'hidden'}
          style={{ marginBottom: 64 }}
        >
          {/* Category color strip — four thin lines, one per category */}
          <motion.div
            variants={subVariant}
            style={{
              display:       'flex',
              gap:           4,
              marginBottom:  24,
              width:         'fit-content',
            }}
          >
            {COLOR_STRIP_ITEMS.map(({ label, color }) => (
              <div
                key={label}
                title={label}
                style={{
                  width:           32,
                  height:          2,
                  backgroundColor: color,
                  borderRadius:    0,
                }}
              />
            ))}
          </motion.div>

          {/* Asymmetric two-column header */}
          <div
            className="stack-mobile"
            style={{
              display:             'grid',
              gridTemplateColumns: '1fr 1fr',
              gap:                 '0 48px',
              alignItems:          'flex-end',
            }}
          >
            {/* Left: label + headline */}
            <div>
              <motion.p
                variants={subVariant}
                className="font-mono"
                style={{
                  fontSize:      11,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color:         'var(--color-gray-mid)',
                  marginBottom:  20,
                }}
              >
                Expanding Protocols
              </motion.p>

              <motion.h2
                variants={headerVariant}
                className="font-display"
                style={{
                  fontSize:      'clamp(44px, 5vw, 68px)',
                  fontWeight:    300,
                  letterSpacing: '-0.025em',
                  lineHeight:    0.95,
                  color:         'var(--color-black)',
                }}
              >
                What's
                <br />
                <em style={{ fontStyle: 'italic', fontWeight: 300 }}>coming next.</em>
              </motion.h2>
            </div>

            {/* Right: editorial copy + total count */}
            <motion.div variants={subVariant} style={{ paddingBottom: 4 }}>
              <p
                className="font-body"
                style={{
                  fontSize:     16,
                  fontWeight:   300,
                  lineHeight:   1.7,
                  color:        'var(--color-gray-dark)',
                  marginBottom: 24,
                }}
              >
                We're expanding beyond longevity. Join the waitlist for any
                upcoming protocol and be the first to access it when it launches.
              </p>

              {/* Protocol count stat */}
              <div
                style={{
                  display:        'flex',
                  alignItems:     'baseline',
                  gap:            8,
                  paddingTop:     16,
                  borderTop:      '1px solid var(--color-gray-light)',
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize:      36,
                    fontWeight:    300,
                    letterSpacing: '-0.02em',
                    lineHeight:    1,
                    color:         'var(--color-black)',
                  }}
                >
                  04
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize:      10,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color:         'var(--color-gray-mid)',
                  }}
                >
                  protocols in development
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── 2×2 Coming Soon card grid ────────────────────────────────── */}
        <motion.div
          ref={gridRef}
          variants={gridVariant}
          initial="hidden"
          animate={gridInView ? 'show' : 'hidden'}
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap:                 20,
          }}
        >
          {COMING_SOON_CATEGORIES.map((category, i) => (
            <ComingSoonCard
              key={category.id}
              category={category}
              index={i}
              onNotify={onNotify}
            />
          ))}
        </motion.div>

        {/* ── Bottom footnote ──────────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="font-mono"
          style={{
            fontSize:      10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color:         'var(--color-gray-mid)',
            marginTop:     32,
            textAlign:     'center',
          }}
        >
          Waitlist positions are limited per protocol. No spam, ever.
        </motion.p>
      </div>
    </section>
  )
}
