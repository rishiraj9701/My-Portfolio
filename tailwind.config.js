/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          light: '#9E9D9A',
          DEFAULT: '#8E8D8A',
          dark: '#7D7C79',
          deep: '#6C6B68'
        }
      },
      fontFamily: {
        sans: [
          '"DM Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ],
        serif: [
          '"Instrument Serif"',
          'Playfair Display',
          'Georgia',
          'serif'
        ]
      }
    },
  },
  plugins: [],
}
