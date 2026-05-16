import { useState } from 'react'
import { AnimatePresence, motion } from '../lib/motion'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import Check from 'lucide-react/dist/esm/icons/check.mjs'
import Lock from 'lucide-react/dist/esm/icons/lock.mjs'

// ── Category config ───────────────────────────────────────────────────────────

export const COMING_SOON_CATEGORIES = [
  {
    id:       'ed',
    name:     'Sexual Wellness',
    label:    'ED',
    teaser:   'Physician-prescribed protocols. Effective, discreet, and delivered to your door.',
    color:    'var(--color-ed)',
  },
  {
    id:       'weight',
    name:     'Weight Loss',
    label:    'GLP-1 / Metabolic',
    teaser:   'Semaglutide and metabolic protocols for lasting body composition change.',
    color:    'var(--color-weight)',
  },
  {
    id:       'testosterone',
    name:     'Testosterone',
    label:    'TRT',
    teaser:   'Hormone optimisation protocols calibrated to your bloodwork.',
    color:    'var(--color-testosterone)',
  },
  {
    id:       'antifungal',
    name:     'Anti-Fungal',
    label:    'Rx Protocol',
    teaser:   'Prescription-grade treatment for systemic and topical fungal conditions.',
    color:    'var(--color-antifungal)',
  },
]

// ── Variants ──────────────────────────────────────────────────────────────────

export const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ComingSoonCard — teaser card for an upcoming protocol category.
 * Dark bg (#111111), category color as 2px top border only.
 * Lock icon in category color. Email capture with local state.
 *
 * @param {{ category: object, index: number }} props
 */
export default function ComingSoonCard({ category, index }) {
  const [email,     setEmail]     = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused,   setFocused]   = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return
    setSubmitted(true)
  }

  return (
    <motion.article
      custom={index}
      variants={cardVariant}
      whileHover={{ scale: 1.01 }}
      transition={{ scale: { duration: 0.2, ease: 'easeOut' } }}
      style={{
        backgroundColor: '#111111',
        border:          '1px solid rgba(255,255,255,0.06)',
        borderTop:       `2px solid ${category.color}`,
        borderRadius:    2,
        display:         'flex',
        flexDirection:   'column',
        padding:         '32px 28px 28px',
        position:        'relative',
        overflow:        'hidden',
      }}
    >
      {/* ── Top row: lock icon + "Coming Soon" badge ─────────────────── */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          marginBottom:   28,
        }}
      >
        {/* Lock icon in category color */}
        <Lock
          size={16}
          strokeWidth={1.5}
          color={category.color}
          aria-hidden="true"
        />

        {/* Coming Soon badge */}
        <span
          className="font-mono"
          style={{
            fontSize:      9,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color:         category.color,
            border:        `1px solid ${category.color}`,
            borderRadius:  2,
            padding:       '4px 8px',
            opacity:       0.85,
          }}
        >
          Coming Soon
        </span>
      </div>

      {/* ── Protocol label ───────────────────────────────────────────── */}
      <span
        className="font-mono"
        style={{
          fontSize:      9,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color:         'var(--color-gray-dark)',
          marginBottom:  10,
        }}
      >
        {category.label}
      </span>

      {/* ── Category name ────────────────────────────────────────────── */}
      <h3
        className="font-display"
        style={{
          fontSize:      'clamp(28px, 2.8vw, 38px)',
          fontWeight:    300,
          letterSpacing: '-0.02em',
          lineHeight:    1.0,
          color:         'var(--color-white)',
          marginBottom:  14,
          flex:          0,
        }}
      >
        {category.name}
      </h3>

      {/* ── Teaser line ──────────────────────────────────────────────── */}
      <p
        className="font-body"
        style={{
          fontSize:     14,
          fontWeight:   300,
          lineHeight:   1.6,
          color:        'var(--color-gray-mid)',
          marginBottom: 28,
          flex:         1,
        }}
      >
        {category.teaser}
      </p>

      {/* ── Divider ──────────────────────────────────────────────────── */}
      <div
        style={{
          height:          1,
          backgroundColor: 'rgba(255,255,255,0.07)',
          marginBottom:    22,
        }}
      />

      {/* ── Email capture ────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {submitted ? (
          /* Confirmation state */
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{
              display:    'flex',
              alignItems: 'center',
              gap:        10,
            }}
          >
            <div
              style={{
                width:           24,
                height:          24,
                borderRadius:    '50%',
                border:          `1px solid ${category.color}`,
                display:         'flex',
                alignItems:      'center',
                justifyContent:  'center',
                flexShrink:      0,
              }}
            >
              <Check size={12} strokeWidth={2} color={category.color} />
            </div>
            <span
              className="font-mono"
              style={{
                fontSize:      10,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color:         'var(--color-gray-mid)',
              }}
            >
              You're on the list
            </span>
          </motion.div>
        ) : (
          /* Input form */
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {/* Email input */}
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                value={email}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                aria-label={`Notify me about ${category.name} protocols`}
                style={{
                  width:         '100%',
                  padding:       '12px 0',
                  background:    'transparent',
                  border:        'none',
                  borderBottom:  `1px solid ${focused ? 'var(--color-white)' : 'rgba(255,255,255,0.15)'}`,
                  borderRadius:  0,
                  color:         'var(--color-white)',
                  fontFamily:    'var(--font-body)',
                  fontWeight:    300,
                  fontSize:      13,
                  outline:       'none',
                  transition:    'border-color 0.2s ease',
                  boxSizing:     'border-box',
                }}
              />
            </div>

            {/* Submit button — full-width outline on dark */}
            <button
              type="submit"
              style={{
                display:         'flex',
                alignItems:      'center',
                justifyContent:  'center',
                gap:             8,
                width:           '100%',
                padding:         '12px 0',
                background:      'transparent',
                border:          '1px solid rgba(255,255,255,0.25)',
                borderRadius:    2,
                cursor:          'pointer',
                color:           'var(--color-white)',
                fontFamily:      'var(--font-mono)',
                fontSize:        10,
                letterSpacing:   '0.14em',
                textTransform:   'uppercase',
                transition:      'border-color 0.2s ease, background 0.2s ease',
                position:        'relative',
                overflow:        'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = category.color
                e.currentTarget.style.color       = category.color
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                e.currentTarget.style.color       = 'var(--color-white)'
              }}
            >
              Notify Me
              <ArrowRight size={11} strokeWidth={1.5} />
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* ── Subtle category color bleed — bottom-right glow ──────────── */}
      {/* Rule-compliant: not a fill, not on more than 20% of card area */}
      <div
        aria-hidden="true"
        style={{
          position:     'absolute',
          bottom:       -40,
          right:        -40,
          width:        120,
          height:       120,
          borderRadius: '50%',
          background:   category.color,
          opacity:      0.04,
          pointerEvents:'none',
          filter:       'blur(32px)',
        }}
      />
    </motion.article>
  )
}
