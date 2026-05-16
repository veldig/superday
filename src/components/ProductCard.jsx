import { motion } from '../lib/motion'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'

// ── Framer Motion variants ────────────────────────────────────────────────────

/** Card entrance — stagger handled by parent container */
export const cardVariant = {
  hidden: { opacity: 0, y: 24 },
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

// ── Product data ──────────────────────────────────────────────────────────────

export const PRODUCTS = [
  {
    id:          'nad-injectable',
    index:       '01',
    name:        'NAD+ Injectable',
    tag:         'Cellular Energy',
    description: 'Subcutaneous delivery of cellular fuel. Supports mitochondrial function, DNA repair, and sustained energy at the source.',
    detail:      'Physician-prescribed. Shipped to your door.',
  },
  {
    id:          'sermorelin',
    index:       '02',
    name:        'Sermorelin',
    tag:         'Growth Hormone Peptide',
    description: 'Stimulates natural growth hormone release. Promotes lean mass, accelerated recovery, and deeper, more restorative sleep.',
    detail:      'Nightly subcutaneous protocol.',
  },
  {
    id:          'nad-liposomal',
    index:       '03',
    name:        'NAD+ Liposomal Liquid',
    tag:         'Oral Bioavailability',
    description: 'Oral NAD+ with liposomal encapsulation for superior absorption. Daily cellular maintenance without needles.',
    detail:      'Daily oral protocol.',
  },
  {
    id:          'metformin',
    index:       '04',
    name:        'Metformin',
    tag:         'Metabolic Longevity',
    description: 'The most studied longevity compound in modern medicine. Metabolic calibration for healthy biological aging.',
    detail:      'Oral. Once or twice daily.',
  },
]

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ProductCard — longevity protocol card.
 * White bg, 2px left border in --color-longevity.
 * Hover: scale(1.01), border deepens.
 *
 * @param {{ product: object, index: number, onSubscribe?: () => void }} props
 */
export default function ProductCard({ product, index, onSubscribe }) {
  return (
    <motion.article
      custom={index}
      variants={cardVariant}
      whileHover={{ scale: 1.01 }}
      transition={{ scale: { duration: 0.2, ease: 'easeOut' } }}
      style={{
        backgroundColor:  'var(--color-white)',
        border:           '1px solid var(--color-gray-light)',
        borderLeft:       '2px solid var(--color-longevity)',
        borderRadius:     2,
        display:          'flex',
        flexDirection:    'column',
        padding:          '36px 32px 28px',
        cursor:           'default',
        position:         'relative',
        overflow:         'hidden',
      }}
    >
      {/* ── Top row: number + tag ──────────────────────────────────── */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          marginBottom:   24,
        }}
      >
        {/* Product index */}
        <span
          className="font-mono"
          style={{
            fontSize:      10,
            letterSpacing: '0.14em',
            color:         'var(--color-longevity)',
            textTransform: 'uppercase',
          }}
        >
          {product.index}
        </span>

        {/* Category tag */}
        <span
          className="font-mono"
          style={{
            fontSize:        9,
            letterSpacing:   '0.12em',
            color:           'var(--color-gray-mid)',
            textTransform:   'uppercase',
            border:          '1px solid var(--color-gray-light)',
            borderRadius:    2,
            padding:         '4px 8px',
          }}
        >
          {product.tag}
        </span>
      </div>

      {/* ── Product name ───────────────────────────────────────────── */}
      <h3
        className="font-display"
        style={{
          fontSize:      'clamp(26px, 2.5vw, 34px)',
          fontWeight:    400,
          letterSpacing: '-0.015em',
          lineHeight:    1.05,
          color:         'var(--color-black)',
          marginBottom:  16,
        }}
      >
        {product.name}
      </h3>

      {/* ── Thin divider ───────────────────────────────────────────── */}
      <div
        style={{
          height:          1,
          backgroundColor: 'var(--color-gray-light)',
          marginBottom:    20,
        }}
      />

      {/* ── Description ────────────────────────────────────────────── */}
      <p
        className="font-body"
        style={{
          fontSize:    15,
          fontWeight:  300,
          lineHeight:  1.65,
          color:       'var(--color-gray-dark)',
          flex:        1,
          marginBottom: 8,
        }}
      >
        {product.description}
      </p>

      {/* ── Protocol detail ────────────────────────────────────────── */}
      <p
        className="font-mono"
        style={{
          fontSize:      10,
          letterSpacing: '0.1em',
          color:         'var(--color-gray-mid)',
          textTransform: 'uppercase',
          marginBottom:  28,
        }}
      >
        {product.detail}
      </p>

      {/* ── Bottom row: price + CTA ────────────────────────────────── */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          borderTop:      '1px solid var(--color-gray-light)',
          paddingTop:     20,
        }}
      >
        {/* Pricing placeholder */}
        <span
          className="font-mono"
          style={{
            fontSize:      10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color:         'var(--color-gray-mid)',
          }}
        >
          Starting at $— / mo
        </span>

        {/* Subscribe CTA */}
        <button
          onClick={onSubscribe}
          style={{
            display:     'flex',
            alignItems:  'center',
            gap:         6,
            background:  'none',
            border:      'none',
            padding:     0,
            cursor:      'pointer',
            color:       'var(--color-black)',
            fontFamily:  'var(--font-mono)',
            fontSize:    10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            transition:  'color 0.2s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-longevity)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-black)')}
          aria-label={`Subscribe to ${product.name}`}
        >
          Subscribe
          <ArrowRight size={12} strokeWidth={1.5} />
        </button>
      </div>

      {/* ── Subtle corner accent ───────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position:        'absolute',
          bottom:          0,
          right:           0,
          width:           48,
          height:          48,
          borderTop:       '1px solid var(--color-gray-light)',
          borderLeft:      '1px solid var(--color-gray-light)',
          borderRadius:    0,
          pointerEvents:   'none',
          opacity:         0.5,
        }}
      />
    </motion.article>
  )
}
