import type { Config } from "tailwindcss";

export default {
  content: ["./popup.html", "./options.html", "./estimator.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "hsl(var(--ls-ink) / <alpha-value>)",
        muted: "hsl(var(--ls-muted) / <alpha-value>)",
        background: "hsl(var(--ls-bg) / <alpha-value>)",
        panel: "hsl(var(--ls-panel) / <alpha-value>)",
        line: "hsl(var(--ls-line) / <alpha-value>)",
        accent: "hsl(var(--ls-accent) / <alpha-value>)",
        accentSoft: "hsl(var(--ls-accent-soft) / <alpha-value>)",
        warning: "hsl(var(--ls-warning) / <alpha-value>)"
      },
      boxShadow: {
        panel: "0 18px 48px -24px rgba(23, 34, 19, 0.28)"
      },
      fontFamily: {
        sans: ["Aptos", "\"Trebuchet MS\"", "Verdana", "sans-serif"],
        display: ["\"Iowan Old Style\"", "\"Palatino Linotype\"", "serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
