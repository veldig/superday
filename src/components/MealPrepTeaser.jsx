import { motion } from '../lib/motion'
import { useInView } from '../hooks/useInView'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import Check from 'lucide-react/dist/esm/icons/check.mjs'

// ── Image sources (Unsplash — plated healthy food) ────────────────────────────

const IMAGE_MAIN = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=82'
const IMAGE_SECONDARY = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'

// ── Feature list ──────────────────────────────────────────────────────────────

const FEATURES = [
  'Chef-prepared, portion-controlled',
  'Weekly rotating menus',
  'Macro & calorie calibrated',
  'Medically aligned to your protocol',
  'Delivered fresh — completely hassle-free',
]

// ── Variants ──────────────────────────────────────────────────────────────────

const imageMain = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show:   {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

const imageSecondary = {
  hidden: { opacity: 0, x: 16 },
  show:   {
    opacity: 1, x: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.12 },
  },
}

const featureListVariant = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}

const featureItem = {
  hidden: { opacity: 0, x: -10 },
  show:   {
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const rightVariant = {
  hidden: { opacity: 0, y: 28 },
  show:   {
    opacity: 1, y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * MealPrepTeaser — Section 8.
 * MEDVi-inspired: food imagery left, label + headline + features + CTA right.
 * Warm, aspirational tone. White background.
 * Signature: images stagger in while right content fades up simultaneously.
 *
 * @param {{ onJoinWaitlist?: () => void }} props
 */
export default function MealPrepTeaser({ onJoinWaitlist }) {
  const { ref: leftRef,  inView: leftInView  } = useInView({ threshold: 0.2 })
  const { ref: rightRef, inView: rightInView } = useInView({ threshold: 0.15 })

  return (
    <section
      id="meal-prep"
      className="section-padding"
      style={{ backgroundColor: 'var(--color-white)', overflow: 'hidden' }}
    >
      <div className="container-content">
        <div
          className="stack-mobile"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '0 64px',
            alignItems:          'center',
          }}
        >

          {/* ── Left column: images + feature list ───────────────────── */}
          <div ref={leftRef}>

            {/* Main food image */}
            <motion.div
              variants={imageMain}
              initial="hidden"
              animate={leftInView ? 'show' : 'hidden'}
              style={{
                borderRadius:    2,
                overflow:        'hidden',
                marginBottom:    16,
                aspectRatio:     '4 / 3',
                backgroundColor: 'var(--color-gray-light)', // fallback while loading
              }}
            >
              <img
                src={IMAGE_MAIN}
                alt="Chef-prepared healthy meal — grilled protein with fresh vegetables"
                loading="lazy"
                style={{
                  width:      '100%',
                  height:     '100%',
                  objectFit:  'cover',
                  display:    'block',
                }}
              />
            </motion.div>

            {/* Secondary image — half-width, right-aligned for stagger */}
            <motion.div
              variants={imageSecondary}
              initial="hidden"
              animate={leftInView ? 'show' : 'hidden'}
              className="meal-img-secondary"
              style={{
                borderRadius:    2,
                overflow:        'hidden',
                aspectRatio:     '16 / 9',
                backgroundColor: 'var(--color-gray-light)',
                marginLeft:      'auto',
                width:           '78%',
                marginBottom:    32,
              }}
            >
              <img
                src={IMAGE_SECONDARY}
                alt="Macro-balanced salad bowl — precision nutrition"
                loading="lazy"
                style={{
                  width:     '100%',
                  height:    '100%',
                  objectFit: 'cover',
                  display:   'block',
                }}
              />
            </motion.div>

            {/* Feature list below images — MEDVi style */}
            <div style={{ paddingLeft: 4 }}>
              <p
                className="font-body"
                style={{
                  fontSize:     13,
                  fontWeight:   500,
                  color:        'var(--color-black)',
                  marginBottom: 14,
                  letterSpacing: '0.01em',
                }}
              >
                Meal prep made simple
              </p>

              <motion.ul
                ref={leftRef}
                variants={featureListVariant}
                initial="hidden"
                animate={leftInView ? 'show' : 'hidden'}
                style={{
                  listStyle: 'none',
                  padding:   0,
                  margin:    0,
                  display:   'flex',
                  flexDirection: 'column',
                  gap:       10,
                }}
              >
                {FEATURES.map((feat) => (
                  <motion.li
                    key={feat}
                    variants={featureItem}
                    style={{
                      display:    'flex',
                      alignItems: 'center',
                      gap:        10,
                    }}
                  >
                    {/* Check icon — DM Mono feel, minimal */}
                    <div
                      style={{
                        width:           18,
                        height:          18,
                        borderRadius:    '50%',
                        border:          '1px solid var(--color-gray-light)',
                        backgroundColor: 'var(--color-gray-light)',
                        display:         'flex',
                        alignItems:      'center',
                        justifyContent:  'center',
                        flexShrink:      0,
                      }}
                    >
                      <Check size={10} strokeWidth={2.5} color="var(--color-gray-dark)" />
                    </div>
                    <span
                      className="font-body"
                      style={{
                        fontSize:   13,
                        fontWeight: 300,
                        color:      'var(--color-gray-dark)',
                        lineHeight: 1.4,
                      }}
                    >
                      {feat}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>

          {/* ── Right column: label + headline + copy + CTA ──────────── */}
          <motion.div
            ref={rightRef}
            variants={rightVariant}
            initial="hidden"
            animate={rightInView ? 'show' : 'hidden'}
          >
            {/* Section label */}
            <p
              className="font-mono"
              style={{
                fontSize:      11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color:         'var(--color-gray-mid)',
                marginBottom:  24,
              }}
            >
              Precision Nutrition
            </p>

            {/* Main headline */}
            <h2
              className="font-display"
              style={{
                fontSize:      'clamp(40px, 4.5vw, 60px)',
                fontWeight:    300,
                letterSpacing: '-0.025em',
                lineHeight:    1.0,
                color:         'var(--color-black)',
                marginBottom:  28,
              }}
            >
              Eat for the life
              <br />
              <em style={{ fontStyle: 'italic', fontWeight: 300 }}>
                you're building.
              </em>
            </h2>

            {/* Divider */}
            <div
              style={{
                height:          1,
                backgroundColor: 'var(--color-gray-light)',
                marginBottom:    28,
                width:           48,
              }}
            />

            {/* Body copy — warm, aspirational */}
            <p
              className="font-body"
              style={{
                fontSize:     17,
                fontWeight:   300,
                lineHeight:   1.7,
                color:        'var(--color-gray-dark)',
                marginBottom: 16,
              }}
            >
              Your prescription protocol works harder when your nutrition
              is aligned. Super Day Meals delivers chef-prepared, medically
              informed food — designed to complement your longevity protocol
              at every meal.
            </p>

            <p
              className="font-body"
              style={{
                fontSize:     15,
                fontWeight:   300,
                lineHeight:   1.7,
                color:        'var(--color-gray-mid)',
                marginBottom: 44,
              }}
            >
              Weekly rotating menus. Macro-calibrated. Delivered fresh.
              No planning, no guesswork — just food that works as hard as
              you do.
            </p>

            {/* Coming Soon callout badge */}
            <div
              style={{
                display:      'inline-flex',
                alignItems:   'center',
                gap:          10,
                border:       '1px solid var(--color-gray-light)',
                borderRadius: 2,
                padding:      '10px 16px',
                marginBottom: 32,
              }}
            >
              {/* Pulsing dot */}
              <span style={{ position: 'relative', display: 'flex', width: 6, height: 6 }}>
                <span
                  style={{
                    position:        'absolute',
                    inset:           0,
                    borderRadius:    '50%',
                    backgroundColor: 'var(--color-gray-mid)',
                    opacity:         0.4,
                    animation:       'ping 2.5s cubic-bezier(0,0,0.2,1) infinite',
                  }}
                />
                <span
                  style={{
                    borderRadius:    '50%',
                    backgroundColor: 'var(--color-gray-mid)',
                    width:           6,
                    height:          6,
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
                  color:         'var(--color-gray-mid)',
                }}
              >
                Launching Q4 2025 — Limited spots
              </span>
            </div>

            {/* CTA — black fill on white section */}
            <div>
              <button
                onClick={onJoinWaitlist}
                className="btn-primary"
                aria-label="Join the meal prep waitlist"
              >
                <span
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  Join the Waitlist
                  <ArrowRight size={13} strokeWidth={1.5} />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ping keyframe — scoped inline */}
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
