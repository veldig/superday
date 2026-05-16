/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        black:          '#0A0A0A',
        white:          '#F8F6F2',
        'gray-light':   '#E8E4DE',
        'gray-mid':     '#9E9890',
        'gray-dark':    '#3A3830',
        longevity:      '#1A3BFF',
        ed:             '#FF6B2B',
        weight:         '#C9A84C',
        testosterone:   '#CC2936',
        antifungal:     '#1E7B4E',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      fontSize: {
        'hero':    ['clamp(72px, 10vw, 120px)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'section': ['clamp(48px, 6vw, 72px)',  { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'label':   ['11px',                    { lineHeight: '1',    letterSpacing: '0.15em'  }],
        'cta':     ['13px',                    { lineHeight: '1',    letterSpacing: '0.12em'  }],
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        section: '120px',
        'section-mobile': '80px',
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
        md: '4px',
        lg: '4px',
        full: '2px', // override pill — nothing is pill-shaped
      },
    },
  },
  plugins: [],
}
