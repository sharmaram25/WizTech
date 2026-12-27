// Colours follow the room: the nearest element that sets --room and --room-ink decides
// what "room" and "ink" mean, so one component works on white and on any product colour.
const blend = (amount, into = 'transparent') => `color-mix(in srgb, var(--room-ink) ${amount}%, ${into})`;

/** @type {import('tailwindcss').Config} */
export default {
  // Hover styles only where there is a real pointer, so that nothing stays lit after a tap.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        room: 'var(--room)',
        ink: 'var(--room-ink)',
        mute: blend(78, 'var(--room)'),
        line: blend(16),
        wash: blend(7),
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        danger: '#b3261e'
      },
      fontFamily: {
        sans: ['Mona Sans', 'Mona Sans Fallback', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        tile: '1.75rem'
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.2, 0.9, 0.25, 1)'
      },
      keyframes: {
        fade: { from: { opacity: 0 } },
        rise: { from: { opacity: 0, transform: 'translateY(1.25rem)' } },
        open: { from: { opacity: 0, transform: 'scaleX(0.8)' } },
        bump: { '40%': { transform: 'scale(1.5)' } }
      },
      animation: {
        fade: 'fade 250ms ease-out both',
        rise: 'rise 450ms cubic-bezier(0.2, 0.9, 0.25, 1) both',
        open: 'open 500ms cubic-bezier(0.2, 0.9, 0.25, 1) both',
        bump: 'bump 350ms ease-out'
      }
    }
  },
  plugins: []
};
