/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        raised: token("raised"),
        ink: token("ink"),
        muted: token("muted"),
        rule: token("rule"),
        accent: token("accent"),
        "accent-soft": token("accent-soft"),
        "on-accent": token("on-accent"),
        // Legacy aliases, removed once every component is migrated.
        highlight: token("accent"),
        matte: token("ink"),
        surface: token("paper"),
        card: token("raised"),
      },
      fontFamily: {
        sans: [
          '"Schibsted Grotesk Variable"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      maxWidth: {
        page: "72rem",
        prose: "40rem",
      },
      letterSpacing: {
        display: "-0.035em",
        heading: "-0.02em",
      },
    },
  },
  plugins: [],
};
