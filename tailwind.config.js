/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0077b6',
          dark: '#023e8a',
          light: '#90e0ef',
        },
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
}
