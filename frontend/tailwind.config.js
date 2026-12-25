/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#153D32",
          deep: "#102E26",
        },
        sand: "#E9DFC9",
        ivory: "#F7F5EF",
        sage: "#8CA995",
        graphite: "#252C28",
        brass: "#B88B55",
        muted: "#68746D",
        border: "#E4E5DD",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ['"DM Sans"', "Inter", "sans-serif"],
        mono: ['"DM Mono"', '"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
