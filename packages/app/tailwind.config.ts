import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ── Gold — primary brand color ─────────────────────────────────
        brand: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",   // main gold
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        gold: {
          light:   "#fef9c3",
          DEFAULT: "#f59e0b",
          dark:    "#92400e",
          muted:   "#2d1f00",
          glow:    "rgba(245,158,11,0.25)",
        },
        // ── Crimson — energy / urgency accent ─────────────────────────
        crimson: {
          light:   "#fee2e2",
          DEFAULT: "#dc2626",
          dark:    "#991b1b",
          muted:   "#2d0000",
          glow:    "rgba(220,38,38,0.22)",
        },
        // ── Surface tokens ─────────────────────────────────────────────
        surface: {
          base:    "#05080f",
          raised:  "#0c1220",   // more contrast vs base
          overlay: "#131a2e",   // clearly elevated
          border:  "#1e2a42",   // slightly brighter border
          muted:   "#243044",
        },
        // ── Text tokens ────────────────────────────────────────────────
        ink: {
          primary:   "#f0f4ff",  // slightly brighter headings
          secondary: "#a0b0cc",  // AA contrast on dark surfaces
          tertiary:  "#5a6e8a",  // muted labels/placeholders
        },
        // ── Keep semantic colors ───────────────────────────────────────
        success: { light: "#d1fae5", DEFAULT: "#10b981", dark: "#065f46" },
        warning: { light: "#fef3c7", DEFAULT: "#f59e0b", dark: "#92400e" },
        error:   { light: "#fee2e2", DEFAULT: "#ef4444", dark: "#991b1b" },
        info:    { light: "#fef3c7", DEFAULT: "#f59e0b", dark: "#92400e" },
      },
      backgroundImage: {
        "gold-gradient":    "linear-gradient(135deg, #fbbf24 0%, #f59e0b 60%, #d97706 100%)",
        "crimson-gradient": "linear-gradient(135deg, #ef4444 0%, #dc2626 60%, #991b1b 100%)",
        "surface-gradient": "linear-gradient(180deg, #0a0f1e 0%, #05080f 100%)",
        "card-shine":       "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)",
      },
      boxShadow: {
        "gold-sm":    "0 0 12px rgba(245,158,11,0.25)",
        "gold-md":    "0 0 24px rgba(245,158,11,0.32)",
        "gold-lg":    "0 0 48px rgba(245,158,11,0.40)",
        "crimson-sm": "0 0 12px rgba(220,38,38,0.25)",
        "crimson-md": "0 0 24px rgba(220,38,38,0.32)",
        "surface":    "0 1px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(26,35,64,0.8)",
        "surface-lg": "0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(26,35,64,0.6)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-scale": {
          "0%":   { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up":       "fade-up 0.6s ease forwards",
        "fade-in-scale": "fade-in-scale 0.4s ease forwards",
        float:           "float 4s ease-in-out infinite",
        shimmer:         "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
