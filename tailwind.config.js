/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B1220', // Deep Navy
        card: '#111827', // Slate-900 style
        primary: {
          DEFAULT: '#2563EB', // Blue
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#14B8A6', // Teal
          foreground: '#FFFFFF',
        },
        muted: '#9CA3AF',
        text: '#E5E7EB',
        severity: {
          p0: '#DC2626', // Red
          p1: '#F97316', // Orange
          p2: '#EAB308', // Yellow
          p3: '#22C55E', // Green
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
