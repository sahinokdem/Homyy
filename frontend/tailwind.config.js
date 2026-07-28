/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF385C', // Airbnb-inspired rausch
          dark: '#E31C5F',
          light: '#FF5A78',
        },
        ink: '#222222',
        muted: '#717171',
        line: '#DDDDDD',
        surface: '#F7F7F7',
      },
      fontFamily: {
        sans: [
          'Circular', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI',
          'Roboto', 'Helvetica Neue', 'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 6px 16px rgba(0,0,0,0.12)',
        float: '0 2px 4px rgba(0,0,0,0.18)',
      },
      borderRadius: {
        xl2: '1rem',
      },
    },
  },
  plugins: [],
};
