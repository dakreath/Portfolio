import tailwindAnimate from 'tailwindcss-animate'

// Colors come from the variables in src/index.css, change them there.
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // only five text sizes: eyebrow (small labels), body, lead, title, display (the hero)
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        lead: ['clamp(1.25rem, 1.6vw, 1.5rem)', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        title: ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        display: ['clamp(1.625rem, 3vw, 2.75rem)', { lineHeight: '1.15', letterSpacing: '-0.03em' }],
      },
      // section spacing + page margins, both grow with the screen
      spacing: {
        section: 'clamp(5rem, 11vw, 10rem)',
        gutter: 'var(--gutter)',
      },
      maxWidth: { page: '1440px' },
      // names describe the job, values live in index.css
      colors: {
        background: color('page'), // #0f0e17
        foreground: color('headline'), // #fffffe
        copy: color('paragraph'), // #a7a9be
        primary: { DEFAULT: color('orange'), foreground: color('headline') }, // orange buttons, white text
        highlight: color('orange'), // small labels
        secondary: { DEFAULT: color('red'), foreground: color('headline') }, // link hovers
        tertiary: { DEFAULT: color('pink'), foreground: color('page') }, // pills, dark text
        success: color('green'), // "done" dot
        stroke: color('stroke'), // black band
        muted: { DEFAULT: color('page'), foreground: color('paragraph') }, // small labels
        accent: { DEFAULT: color('pink'), foreground: color('page') }, // the chosen item in the ⌘K menu
        card: { DEFAULT: color('page'), foreground: color('headline') },
        popover: { DEFAULT: color('page'), foreground: color('headline') },
        destructive: { DEFAULT: color('red'), foreground: color('headline') },
        // faint white lines, black ones vanish on a dark page
        border: 'rgb(var(--headline) / 0.14)',
        input: 'rgb(var(--headline) / 0.2)',
        ring: color('orange'), // focus outline
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        // Roboto for text, Geist Mono for the code-style labels
        sans: ['Roboto', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      // Index menu items: overshoot a little, then settle
      keyframes: {
        'bounce-in': {
          '0%': { opacity: '0', transform: 'translateY(32px) scale(0.96)' },
          '55%': { opacity: '1', transform: 'translateY(-8px) scale(1.02)' },
          '75%': { transform: 'translateY(3px) scale(0.995)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'bounce-in': 'bounce-in 0.7s ease-out both',
      },
    },
  },
  // fade/open/close animations for shadcn + the hero
  plugins: [tailwindAnimate],
}
