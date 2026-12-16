/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        municipal: {
          50: '#f0f5fa',
          100: '#e1ecf5',
          200: '#c3d8eb',
          300: '#94bce0',
          400: '#5e9ad1',
          500: '#387dc1',
          600: '#2862a3',
          700: '#1e4c82',
          800: '#1a3e6a',
          900: '#142f51',
          950: '#0a1d34',
        },
        stallis: {
          gold: '#e69d00',
          darkgold: '#b87d00',
          navy: '#0d2238',
          blue: '#1a446c',
          green: '#1b6b44',
          accent: '#c82333',
        },
        wxo: {
          blue: '#0f62fe',
          darkblue: '#002d9c',
          purple: '#8a3ffc',
          teal: '#0072c3',
          cyan: '#1192e8',
          carbon: '#161616',
          darkbg: '#121619',
          card: '#1f2429',
          border: '#343a40',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        'wxo': '0 12px 32px -4px rgba(15, 98, 254, 0.25), 0 4px 16px rgba(0, 0, 0, 0.12)',
        'elevated': '0 20px 40px -8px rgba(13, 34, 56, 0.15), 0 8px 16px -4px rgba(13, 34, 56, 0.08)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'bounce-soft': 'bounceSoft 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        }
      }
    },
  },
  plugins: [],
}
