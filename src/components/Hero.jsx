import { motion } from '../lib/motion'

// ── Framer Motion variants ───────────────────────────────────────────────────

/** Container: staggers children with 0.1s between each */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

/** Each child: fades up 24px into place */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

/** Thin decorative line — slides in from left */
const lineReveal = {
  hidden: { scaleX: 0, originX: 0 },
  show:   {
    scaleX: 1,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.05 },
  },
}

// ── Component ────────────────────────────────────────────────────────────────

/**
 * Hero — full viewport, dark bg + grain texture.
 * No hero image. Asymmetric editorial layout.
 *
 * @param {{ onBeginAssessment: () => void }} props
 */
export default function Hero({ onBeginAssessment }) {
  return (
    <section
      className="grain relative flex flex-col justify-end overflow-hidden"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-black)',
        paddingBottom: 80,
        paddingTop: 64, // offset for fixed nav
      }}
    >
      {/* ── Abstract Background ──────────────────────────────────────────── */}
      {/* Subtle warm radial — no colour, just depth */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 70% 60% at 20% 55%, rgba(248,246,242,0.03) 0%, transparent 70%),
            radial-gradient(ellipse 50% 80% at 80% 20%, rgba(248,246,242,0.02) 0%, transparent 60%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* ── Thin vertical rule — editorial accent ────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '8.33%',   // 1-column offset at 1200px
          width: 1,
          backgroundColor: 'rgba(232,228,222,0.07)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="container-content relative" style={{ zIndex: 2 }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ maxWidth: 880 }}
        >
          {/* Label above headline */}
          <motion.p variants={fadeUp} className="label-mono mb-8" style={{ color: 'var(--color-gray-mid)' }}>
            Longevity Protocols — Est. 2025
          </motion.p>

          {/* Decorative line */}
          <motion.div
            variants={lineReveal}
            style={{
              height: 1,
              backgroundColor: 'var(--color-gray-dark)',
              marginBottom: 40,
              width: 64,
            }}
          />

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-white"
            style={{
              fontWeight: 300,
              fontSize: 'clamp(64px, 9vw, 112px)',
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              marginBottom: 36,
            }}
          >
            This Is Your
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Super Day.</em>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            variants={fadeUp}
            className="font-body"
            style={{
              fontWeight: 300,
              fontSize: 17,
              lineHeight: 1.7,
              color: 'var(--color-gray-mid)',
              maxWidth: 480,
              marginBottom: 52,
            }}
          >
            Physician-prescribed longevity protocols delivered to your door.
            Science-backed. Clinically monitored. Built around you.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-6"
          >
            {/* Primary CTA */}
            <button
              onClick={onBeginAssessment}
              className="btn-outline"
              style={{ padding: '16px 36px' }}
              aria-label="Begin your health assessment"
            >
              <span>Begin Your Health Assessment</span>
            </button>

            {/* Secondary text link */}
            <a
              href="#protocols"
              className="font-body flex items-center gap-2 no-underline transition-colors duration-200"
              style={{
                fontWeight: 400,
                fontSize: 13,
                letterSpacing: '0.04em',
                color: 'var(--color-gray-mid)',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-white)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-gray-mid)')}
            >
              Learn how it works
              <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>↓</span>
            </a>
          </motion.div>
        </motion.div>

        {/* ── Bottom-right editorial stat ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={{
            position: 'absolute',
            right: 32,
            bottom: 0,
            textAlign: 'right',
          }}
        >
          <p
            className="label-mono"
            style={{ color: 'var(--color-gray-dark)', marginBottom: 4 }}
          >
            Active protocols
          </p>
          <p
            className="font-display text-white"
            style={{ fontSize: 48, fontWeight: 300, lineHeight: 1, letterSpacing: '-0.02em' }}
          >
            04
          </p>
        </motion.div>
      </div>

      {/* ── Bottom border rule ───────────────────────────────────────────── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: 'var(--color-gray-dark)',
          transformOrigin: 'left',
        }}
      />
    </section>
  )
}
