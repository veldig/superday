import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'

// ── Variants ──────────────────────────────────────────────────────────────────

/** Signature: top rule scales left→right, bottom rule scales right→left */
const ruleFromLeft = {
  hidden: { scaleX: 0, originX: 0 },
  show:   { scaleX: 1, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } },
}
const ruleFromRight = {
  hidden: { scaleX: 0, originX: 1 },
  show:   { scaleX: 1, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } },
}

/** Headline drifts in from slightly left */
const headlineVariant = {
  hidden: { opacity: 0, x: -16, y: 12 },
  show:   {
    opacity: 1, x: 0, y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
}

/** Right column fades up */
const rightVariant = {
  hidden: { opacity: 0, y: 20 },
  show:   {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.22 },
  },
}

const labelVariant = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.5, delay: 0.05 } },
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * SupplementsTeaser — Section 7.
 * White bg. Minimal, editorial 2-column layout.
 * No imagery — typography does the work.
 * Signature: opposing horizontal rules reveal on scroll entry.
 *
 * @param {{ onJoinWaitlist?: () => void }} props
 */
export default function SupplementsTeaser({ onJoinWaitlist }) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section
      ref={ref}
      id="supplements"
      style={{
        backgroundColor: 'var(--color-white)',
        position:        'relative',
      }}
    >
      {/* ── Signature: top rule left → right ─────────────────────────── */}
      <motion.div
        variants={ruleFromLeft}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        style={{
          height:          1,
          backgroundColor: 'var(--color-gray-light)',
          position:        'absolute',
          top:             0,
          left:            0,
          right:           0,
        }}
      />

      <div
        className="container-content"
        style={{ paddingTop: 96, paddingBottom: 96 }}
      >

        {/* ── Section label ─────────────────────────────────────────────── */}
        <motion.p
          variants={labelVariant}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="font-mono"
          style={{
            fontSize:      10,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color:         'var(--color-gray-mid)',
            marginBottom:  48,
          }}
        >
          Coming Soon — Supplements
        </motion.p>

        {/* ── Two-column body ───────────────────────────────────────────── */}
        <div
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '0 80px',
            alignItems:          'flex-start',
          }}
        >
          {/* Left: large headline + edition note */}
          <div>
            <motion.h2
              variants={headlineVariant}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="font-display"
              style={{
                fontSize:      'clamp(52px, 6.5vw, 84px)',
                fontWeight:    300,
                letterSpacing: '-0.03em',
                lineHeight:    0.92,
                color:         'var(--color-black)',
              }}
            >
              Supplement
              <br />
              <em style={{ fontStyle: 'italic' }}>Stack.</em>
            </motion.h2>

            {/* Editorial footnote under headline */}
            <motion.p
              variants={labelVariant}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="font-mono"
              style={{
                fontSize:      9,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color:         'var(--color-gray-light)',
                marginTop:     28,
              }}
            >
              Release — Q3 2025
            </motion.p>
          </div>

          {/* Right: description + what's included + CTA */}
          <motion.div
            variants={rightVariant}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            style={{ paddingTop: 8 }}
          >
            <p
              className="font-body"
              style={{
                fontSize:     17,
                fontWeight:   300,
                lineHeight:   1.7,
                color:        'var(--color-gray-dark)',
                marginBottom: 36,
              }}
            >
              What you take matters as much as what you're prescribed.
              Our curated supplement stack is built to close the gaps
              your longevity protocol leaves open — sleep, cognition,
              gut health, and cellular repair.
            </p>

            {/* What's planned — slim list */}
            <div
              style={{
                display:       'flex',
                flexDirection: 'column',
                gap:           12,
                marginBottom:  40,
                paddingLeft:   0,
              }}
            >
              {[
                'NAD+ Precursors (NMN / NR)',
                'Omega-3 & Anti-Inflammatory',
                'Magnesium Glycinate',
                'Vitamin D3 + K2',
                'Gut & Microbiome Support',
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display:    'flex',
                    alignItems: 'center',
                    gap:        14,
                  }}
                >
                  {/* Thin em-dash bullet */}
                  <span
                    aria-hidden="true"
                    style={{
                      display:         'block',
                      width:           16,
                      height:          1,
                      backgroundColor: 'var(--color-gray-light)',
                      flexShrink:      0,
                    }}
                  />
                  <span
                    className="font-body"
                    style={{
                      fontSize:   14,
                      fontWeight: 300,
                      color:      'var(--color-gray-dark)',
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={onJoinWaitlist}
              className="btn-primary"
              aria-label="Join supplement stack waitlist"
            >
              <span
                style={{ display: 'flex', alignItems: 'center', gap: 10 }}
              >
                Join the Waitlist
                <ArrowRight size={13} strokeWidth={1.5} />
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── Signature: bottom rule right → left ──────────────────────── */}
      <motion.div
        variants={ruleFromRight}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        style={{
          height:          1,
          backgroundColor: 'var(--color-gray-light)',
          position:        'absolute',
          bottom:          0,
          left:            0,
          right:           0,
        }}
      />
    </section>
  )
}
