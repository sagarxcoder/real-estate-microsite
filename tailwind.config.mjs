// ─────────────────────────────────────────────────────────────────────────────
// Tailwind CSS Configuration – Worldhome SOBO Design System v2
// Typography:
//   Display  → Italiana        (ultra-luxury condensed serif, large headings)
//   Cursive  → Cormorant Garamond italic  (script-like elegance, accent text)
//   Heading  → Cormorant Garamond         (section headings)
//   Body     → DM Sans                   (modern humanist sans-serif, readable)
// ─────────────────────────────────────────────────────────────────────────────
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Brand Colours ──────────────────────────────────────────────────────
      colors: {
        gold: {
          50:  '#fdf9ee',
          100: '#f8edcc',
          200: '#f0d898',
          300: '#e6be5e',
          400: '#dda73a',
          DEFAULT: '#C49A2A',
          600: '#a67e1e',
          700: '#7f5f15',
          800: '#5a430f',
          900: '#36290a',
        },
        charcoal: {
          50:  '#f5f5f5',
          100: '#e9e9e9',
          200: '#d0d0d0',
          300: '#ababab',
          400: '#7a7a7a',
          500: '#525252',
          600: '#3d3d3d',
          DEFAULT: '#1A1A1A',
          800: '#141414',
          900: '#0A0A0A',
        },
        cream: {
          50:  '#fdfcfa',
          100: '#FAF7F2',
          DEFAULT: '#F0EBE0',
          300: '#E5DDD0',
          400: '#D6CABC',
        },
        stone: {
          DEFAULT: '#6B6B6B',
          light: '#9A9A9A',
          dark: '#4A4A4A',
        },
      },

      // ── Typography ─────────────────────────────────────────────────────────
      fontFamily: {
        // Playfair Display – prominent luxury serif, renders boldly on all platforms
        // High-contrast strokes, authoritative weight: the gold standard for luxury RE
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // Cormorant Garamond – section headings + italic cursive accent lines
        // Used at italic/light weight for the elegant script-like feel
        heading:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // DM Sans – body copy, UI, form fields (warm, modern humanist sans-serif)
        body:     ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },

      // ── Container ──────────────────────────────────────────────────────────
      maxWidth: {
        container: '1280px',
        narrow:    '800px',
      },

      // ── Keyframe Animations ────────────────────────────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(36px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-left': {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-right': {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-up': {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Hero image Ken Burns (slow zoom)
        'ken-burns': {
          '0%':   { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        // Floating up-down (for cards/badges)
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        // Gold shimmer sweep
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        // Pulse ring (for location dot on map)
        'pulse-ring': {
          '0%':   { transform: 'scale(1)',   opacity: '1'   },
          '100%': { transform: 'scale(2.5)', opacity: '0'   },
        },
        // Scroll indicator bounce
        'bounce-down': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(6px)' },
        },
        // Line draw (width 0 → 100%) for gold dividers
        'draw-line': {
          '0%':   { width: '0' },
          '100%': { width: '3rem' },
        },
        // Counter number (purely via CSS custom props + JS)
        'count': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':       'fade-up 0.75s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-in':       'fade-in 0.6s ease-out forwards',
        'fade-left':     'fade-left 0.75s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-right':    'fade-right 0.75s cubic-bezier(0.22,1,0.36,1) forwards',
        'scale-up':      'scale-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        'ken-burns':     'ken-burns 8s ease-out forwards',
        float:           'float 4s ease-in-out infinite',
        shimmer:         'shimmer 2.5s infinite linear',
        'pulse-ring':    'pulse-ring 2s ease-out infinite',
        'bounce-down':   'bounce-down 1.5s ease-in-out infinite',
        'draw-line':     'draw-line 0.6s ease-out forwards',
        count:           'count 0.5s ease-out forwards',
      },

      // ── Box Shadows ────────────────────────────────────────────────────────
      boxShadow: {
        luxury:        '0 8px 40px rgba(196, 154, 42, 0.18)',
        'luxury-lg':   '0 16px 64px rgba(196, 154, 42, 0.25)',
        card:          '0 4px 24px rgba(0, 0, 0, 0.07)',
        'card-hover':  '0 16px 56px rgba(0, 0, 0, 0.14)',
        modal:         '0 32px 100px rgba(0, 0, 0, 0.45)',
        'inner-gold':  'inset 0 0 0 1px rgba(196, 154, 42, 0.3)',
      },

      // ── Transitions ────────────────────────────────────────────────────────
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
    },
  },
  plugins: [],
};
