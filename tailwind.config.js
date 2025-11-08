/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'primary': "#5f6FFF",
        'dark-bg': '#0f172a', // Dark navy blue background
        'dark-card': '#1e293b', // Dark card background
        'dark-text': '#e2e8f0', // Light text for dark mode
        'accent': '#ff6b35' // Orange accent color for dark mode
      },
      gridTemplateColumns: {
        'auto': "repeat(auto-fill, minmax(200px, 1fr))"
      },
    },
  },
  plugins: [],
}