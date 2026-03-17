/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['Figtree', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      colors: {
        canvas: '#f7f6f3',
        surface: '#ffffff',
        'surface-2': '#f0efec',
        border: '#e4e2db',
        'border-strong': '#ccc9bf',
        ink: '#18181b',
        'ink-2': '#3f3f46',
        muted: '#71717a',
        faint: '#a1a1aa',
        accent: '#16a34a',
        'accent-hover': '#15803d',
        'accent-light': '#f0fdf4',
        'accent-mid': '#dcfce7',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)',
        'input-focus': '0 0 0 3px rgba(22,163,74,0.15)',
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(12px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
