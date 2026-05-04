/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        main: {
          DEFAULT: "#D9BF77", // main
          light: "#E6D59B",   // lighter
          dark: "#B89F5A",    // darker
        },
      },
    },
  },
  plugins: [],
}
