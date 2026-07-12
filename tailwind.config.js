/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563eb",
          dark: "#1e3a8a",
          light: "#60a5fa",
        },
        dark: "#0f172a",
      },
    },
  },
  plugins: [],
};
