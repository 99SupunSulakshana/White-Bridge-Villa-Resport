import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAF9F6",
        sand: "#F0ECE3",
        charcoal: "#1C1C1A",
        olive: { DEFAULT: "#4A5D4E", dark: "#3A4A3E", light: "#6B7F6F" },
        // Muted gold: use `gold` for decorative / dark-bg accents,
        // `gold-deep` for small text on light backgrounds (AA contrast).
        gold: { DEFAULT: "#C5A059", deep: "#86662A" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.28em" },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        rise: {
          from: { opacity: "0", transform: "translateY(16px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        slideInRight: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        kenburns: { from: { transform: "scale(1.08)" }, to: { transform: "scale(1)" } },
      },
      animation: {
        fadeIn: "fadeIn 400ms ease-out both",
        rise: "rise 500ms cubic-bezier(0.22,1,0.36,1) both",
        slideInRight: "slideInRight 500ms cubic-bezier(0.22,1,0.36,1) both",
        kenburns: "kenburns 12s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
