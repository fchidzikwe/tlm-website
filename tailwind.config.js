/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a1a1a',      // Rich black
        secondary: '#dc2626',     // Vibrant red (red-600)
        accent: '#991b1b',        // Dark red (red-800)
        'red-light': '#fca5a5',   // Light red (red-300)
        'gray-dark': '#374151',   // Dark gray (gray-700)
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
