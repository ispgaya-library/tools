/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        ispgaya: {
          navy: '#0a1628',
          blue: '#1a3a6e',
          accent: '#2563eb',
          light: '#e8f0fe',
        },
      },
    },
  },
  plugins: [],
}
