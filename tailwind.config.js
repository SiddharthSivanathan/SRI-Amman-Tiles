/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#007FFF",
        "primary-light": "#1A90FF",
        accent: "#F5C518",
        navy: "#0A2540",
        cream: "#FFF9E0",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        tamil: ["Noto Sans Tamil", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
}
