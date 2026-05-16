import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'
import FlaskConical from 'lucide-react/dist/esm/icons/flask-conical.mjs'

// ── Animation variants ────────────────────────────────────────────────────────

/** Top rule — scales in from left */
const ruleLeft = {
  hidden: { scaleX: 0, originX: 0 },
  show:   { scaleX: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
}

/** Bottom rule — scales in from right */
const ruleRight = {
  hidden: { scaleX: 0, originX: 1 },
  show:   { scaleX: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } },
})

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.6, ease: 'easeOut', delay } },
})

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * LabsBanner — Section 5.
 * Full-width dark section. Grain texture.
 * Signature animation: dual rules reveal from opposing sides on scroll entry.
 *
 * @param {{ onGetStarted?: () => void }} props
 */
export default function LabsBanner({ onGetStarted }) {
  const { ref, inView } = useInView({ threshold: 0.25 })

  return (
    <section
      ref={ref}
      id="labs"
      className="grain"
      style={{
        backgroundColor: 'var(--color-black)',
        position:        'relative',
        overflow:        'hidden',
      }}
    >
      {/* ── Signature animation: top rule reveals left → right ───────── */}
      <motion.div
        variants={ruleLeft}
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

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div
        className="container-content"
        style={{ paddingTop: 96, paddingBottom: 96 }}
      >

        {/* ── Top meta row: label + quarterly stat ─────────────────────── */}
        <motion.div
          variants={fadeIn(0.1)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'space-between',
            marginBottom:    56,
          }}
        >
          {/* Left label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <FlaskConical
              size={14}
              strokeWidth={1.5}
              color="var(--color-gray-mid)"
            />
            <span
              className="font-mono"
              style={{
                fontSize:      10,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color:         'var(--color-gray-mid)',
              }}
            >
              Included with every active protocol
            </span>
          </div>

          {/* Right: editorial quarterly counter */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              className="font-display"
              style={{
                fontSize:      48,
                fontWeight:    300,
                letterSpacing: '-0.03em',
                lineHeight:    1,
                color:         'var(--color-white)',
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
                color:         'var(--color-gray-dark)',
              }}
            >
              × / year
            </span>
          </div>
        </motion.div>

        {/* ── Main headline — intentionally breaks the grid ────────────── */}
        {/*    "Free Labs" line 1, "Every Quarter." indented on line 2      */}
        <div style={{ marginBottom: 60 }}>
          <motion.h2
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="font-display"
            style={{
              fontSize:      'clamp(56px, 8vw, 104px)',
              fontWeight:    300,
              letterSpacing: '-0.03em',
              lineHeight:    0.93,
              color:         'var(--color-white)',
              display:       'block',
            }}
          >
            Free Labs
          </motion.h2>

          {/* Line 2 — offset right to break the grid */}
          <motion.span
            variants={fadeUp(0.25)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="font-display"
            style={{
              fontSize:      'clamp(56px, 8vw, 104px)',
              fontWeight:    300,
              fontStyle:     'italic',
              letterSpacing: '-0.03em',
              lineHeight:    0.93,
              color:         'var(--color-white)',
              display:       'block',
              paddingLeft:   'clamp(40px, 6vw, 120px)', // asymmetric indent
            }}
          >
            Every Quarter.
          </motion.span>
        </div>

        {/* ── Bottom row: sub-copy left, CTA right ─────────────────────── */}
        <motion.div
          variants={fadeUp(0.35)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr auto',
            alignItems:          'center',
            gap:                 48,
          }}
        >
          {/* Sub-copy — exact brief text */}
          <p
            className="font-body"
            style={{
              fontSize:   17,
              fontWeight: 300,
              lineHeight: 1.7,
              color:      'var(--color-gray-mid)',
              maxWidth:   520,
            }}
          >
            Every active subscription includes comprehensive bloodwork,
            reviewed by your physician. Your results. Your baseline.
            Tracked every three months.
          </p>

          {/* CTA — white outline on dark section */}
          <button
            onClick={onGetStarted}
            className="btn-outline"
            style={{ whiteSpace: 'nowrap', padding: '16px 36px' }}
            aria-label="Begin health assessment to access free labs"
          >
            <span>Claim Your Labs</span>
          </button>
        </motion.div>

        {/* ── What's included — 3 DM Mono pills ───────────────────────── */}
        <motion.div
          variants={fadeIn(0.5)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{
            display:   'flex',
            flexWrap:  'wrap',
            gap:       10,
            marginTop: 44,
          }}
        >
          {[
            'Comprehensive Metabolic Panel',
            'Complete Blood Count',
            'Hormone Panel',
            'Inflammation Markers',
            'Lipid Panel',
          ].map((item) => (
            <span
              key={item}
              className="font-mono"
              style={{
                fontSize:        10,
                letterSpacing:   '0.1em',
                textTransform:   'uppercase',
                color:           'var(--color-gray-dark)',
                border:          '1px solid var(--color-gray-dark)',
                borderRadius:    2,
                padding:         '6px 12px',
              }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Signature animation: bottom rule reveals right → left ──────── */}
      <motion.div
        variants={ruleRight}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        style={{
          height:          1,
          backgroundColor: 'var(--color-gray-dark)',
          position:        'absolute',
          bottom:          0,
          left:            0,
          right:           0,
        }}
      />
    </section>
  )
}
