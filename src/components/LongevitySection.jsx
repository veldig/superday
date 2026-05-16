import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'
import ProductCard, { PRODUCTS, cardVariant } from './ProductCard'

// ── Animation variants ────────────────────────────────────────────────────────

const headlineVariant = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

const metaVariant = {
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
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * LongevitySection — Section 4.
 * White background. "ACTIVE PROTOCOLS" label.
 * Asymmetric two-column header, then 2×2 card grid.
 * Scroll-triggered entrance via IntersectionObserver.
 *
 * @param {{ onSubscribe?: () => void }} props
 */
export default function LongevitySection({ onSubscribe }) {
  const { ref: headerRef, inView: headerInView } = useInView({ threshold: 0.2 })
  const { ref: gridRef,   inView: gridInView   } = useInView({ threshold: 0.1 })

  return (
    <section
      id="protocols"
      className="section-padding"
      style={{ backgroundColor: 'var(--color-white)' }}
    >
      <div className="container-content">

        {/* ── Section header — asymmetric 2-column ───────────────────── */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? 'show' : 'hidden'}
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '0 48px',
            alignItems:          'flex-end',
            marginBottom:        72,
          }}
        >
          {/* Left: label + headline */}
          <div>
            <motion.p
              variants={metaVariant}
              className="font-mono"
              style={{
                fontSize:      11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color:         'var(--color-longevity)',
                marginBottom:  20,
              }}
            >
              Active Protocols
            </motion.p>

            <motion.h2
              variants={headlineVariant}
              className="font-display"
              style={{
                fontSize:      'clamp(44px, 5vw, 68px)',
                fontWeight:    300,
                letterSpacing: '-0.025em',
                lineHeight:    0.95,
                color:         'var(--color-black)',
              }}
            >
              Longevity,
              <br />
              <em style={{ fontStyle: 'italic', fontWeight: 300 }}>prescribed.</em>
            </motion.h2>
          </div>

          {/* Right: editorial pull copy + status */}
          <motion.div variants={metaVariant} style={{ paddingBottom: 6 }}>
            <p
              className="font-body"
              style={{
                fontSize:     16,
                fontWeight:   300,
                lineHeight:   1.7,
                color:        'var(--color-gray-dark)',
                marginBottom: 28,
              }}
            >
              Every protocol is physician-reviewed and shipped directly to your door.
              No waiting rooms. No guesswork. Just science aligned to your biology.
            </p>

            {/* Live status indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* Pulse dot */}
              <span style={{ position: 'relative', display: 'flex', width: 8, height: 8 }}>
                <span
                  style={{
                    position:        'absolute',
                    inset:           0,
                    borderRadius:    '50%',
                    backgroundColor: 'var(--color-longevity)',
                    opacity:         0.4,
                    animation:       'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
                  }}
                />
                <span
                  style={{
                    borderRadius:    '50%',
                    backgroundColor: 'var(--color-longevity)',
                    width:           8,
                    height:          8,
                    display:         'block',
                  }}
                />
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize:      10,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color:         'var(--color-longevity)',
                }}
              >
                Now available — accepting patients
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── 2×2 Product card grid ────────────────────────────────────── */}
        <motion.div
          ref={gridRef}
          variants={gridVariant}
          initial="hidden"
          animate={gridInView ? 'show' : 'hidden'}
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap:                 24,
          }}
        >
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onSubscribe={onSubscribe}
            />
          ))}
        </motion.div>

        {/* ── Bottom editorial footnote ─────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-mono"
          style={{
            fontSize:      10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color:         'var(--color-gray-mid)',
            marginTop:     36,
            textAlign:     'center',
          }}
        >
          All protocols require a physician consultation. Prices vary by state and protocol.
        </motion.p>
      </div>

      {/* Ping animation — injected inline to avoid global CSS keyframes */}
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
