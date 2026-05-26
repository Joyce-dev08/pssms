/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#02040a',
        },
        primary: {
          DEFAULT: '#6366f1', // Indigo
          light: '#a5b4fc',
          dark: '#4f46e5',
          500: '#6366f1',
          600: '#4f46e5',
          900: '#1e1b4b',
        },
        secondary: {
          DEFAULT: '#06b6d4', // Cyan
          dark: '#0891b2',
        },
        accent: {
          500: '#06b6d4',
        },
        dark: '#02040a',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
