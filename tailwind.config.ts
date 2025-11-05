import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neo-red': '#ff6666',
        'neo-yellow': '#ffff33',
        'neo-blue': '#3399ff',
        'neo-black': '#000000',
        'neo-white': '#ffffff',
        'neo-dark': '#1a1a1a',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      boxShadow: {
        'neo': '4px 4px 0px rgba(0, 0, 0, 0.5)',
        'neo-lg': '6px 6px 0px rgba(0, 0, 0, 0.5)',
        'neo-hover': '8px 8px 0px rgba(0, 0, 0, 0.5)',
      },
      fontFamily: {
        'display': ['system-ui', 'sans-serif'],
      },
      animation: {
        'wiggle': 'wiggle 0.2s ease-in-out',
        'pop': 'pop 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      keyframes: {
        'wiggle': {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-2deg)' },
          '75%': { transform: 'rotate(2deg)' },
        },
        'pop': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      spacing: {
        '4.5': '1.125rem',
      },
    },
  },
  plugins: [],
}

export default config
