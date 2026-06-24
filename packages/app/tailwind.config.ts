import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        success: { light: "#d1fae5", DEFAULT: "#10b981", dark: "#065f46" },
        warning: { light: "#fef3c7", DEFAULT: "#f59e0b", dark: "#92400e" },
        error:   { light: "#fee2e2", DEFAULT: "#ef4444", dark: "#991b1b" },
        info:    { light: "#dbeafe", DEFAULT: "#3b82f6", dark: "#1e40af" },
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
        "fade-up":          "fade-up 0.6s ease forwards",
        "fade-up-delay-1":  "fade-up 0.6s 0.15s ease forwards",
        "fade-up-delay-2":  "fade-up 0.6s 0.3s ease forwards",
        "fade-up-delay-3":  "fade-up 0.6s 0.45s ease forwards",
        "fade-in-scale":    "fade-in-scale 0.4s ease forwards",
        float:              "float 4s ease-in-out infinite",
        shimmer:            "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
