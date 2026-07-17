/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#e8262c",
          redDim: "#8c1418",
          dark: "#0a0a0b",
          darker: "#050505",
          panel: "#141416",
          panelLight: "#1c1c1f",
          line: "#2a2a2d",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glowRed: "0 0 40px rgba(232, 38, 44, 0.35)",
      },
    },
  },
  plugins: [],
};
