/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f8ff',
          100: '#e0f0fe',
          500: '#667eea',
          600: '#5a6fd8',
          700: '#4f46e5',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7', 
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
        }
      },
      animation: {
        'bounce-subtle': 'bounce 1s ease-in-out 3',
        'pulse-success': 'pulse 1.5s ease-in-out',
      }
    },
  },
  plugins: [],
}