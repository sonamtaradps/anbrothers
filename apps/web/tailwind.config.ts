import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Architectural White Design System
        background: {
          DEFAULT: "#FFFFFF",
          primary: "#FFFFFF",
        },
        surface: {
          DEFAULT: "#F8FAFC",
          border: "#E2E8F0",
        },
        // Industrial Teal brand accent
        teal: {
          DEFAULT: "#0D9488",
          600: "#14B8A6",
        },
        // Safety Amber highlights
        amber: {
          DEFAULT: "#D97706",
        },
        // Dark mode variants (kept for compatibility)
        dark: {
          background: "#070B0E",
          surface: "#0F161C",
          teal: "#0D9488",
          amber: "#F59E0B",
        },
        // Light palette tokens
        canvas: "#FFFFFF",
        "primary-ink": "#0F172A",
        "primary-ink-muted": "#475569",
        "secondary-ink": "#64748B",
        "surface-muted": "#F1F5F9",
        "accent-lime": "#84CC16",
        "accent-cyan": "#06B6D4",
      },
      fontFamily: {
        // Industrial display headings
        display: ["Inter Tight", "Space Grotesk", "Syne", "sans-serif"],
        // Mobile readability
        sans: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        // Technical specs and numbers
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
      },
    },
  },
  plugins: [],
}
export default config