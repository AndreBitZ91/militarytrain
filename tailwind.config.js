/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'military-green': '#556B2F',
        'military-green-dark': '#4B5320',
        'tactical-orange': '#FF4500',
        'tactical-yellow': '#FACC15',
        'surface-dark': '#13140F',
        'surface-card': '#2C2C2C',
        'surface-elevated': '#1E1E1E',
      },
      fontFamily: {
        'archivo': ['Archivo Narrow', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
