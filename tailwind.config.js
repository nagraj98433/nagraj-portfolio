/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#0B0C0F',
          2: '#13141A',
          3: '#1C1D26',
        },
        accent: {
          DEFAULT: '#7EE8A2',
          blue: '#5BC9F5',
        },
        muted: '#888A99',
      },
      animation: {
        pulse2: 'pulse2 2s infinite',
        fadeUp: 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        pulse2: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
