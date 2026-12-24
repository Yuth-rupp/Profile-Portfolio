/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Bricolage Grotesque"',
          '"Kantumruy Pro"',
          "sans-serif",
        ],
        sans: [
          '"Inter"',
          '"Kantumruy Pro"',
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        hand: ['"Caveat"', "cursive"],
        khmer: ['"Kantumruy Pro"', '"Inter"', "sans-serif"],
      },
      colors: {
        crimson: {
          DEFAULT: "var(--color-crimson)",
          deep: "var(--color-crimson-deep)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          soft: "var(--color-ink-soft)",
        },
        gold: {
          DEFAULT: "var(--color-gold)",
          hover: "var(--color-gold-hover)",
        },
        cream: "var(--color-cream)",
        paper: "var(--color-white)",
      },
      boxShadow: {
        editorial: "4px 4px 0 #140D0B",
        "editorial-sm": "3px 3px 0 #140D0B",
        "editorial-lg": "6px 6px 0 #140D0B",
        "editorial-gold": "4px 4px 0 #D9A032",
      },
    },
  },
  plugins: [],
};
