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
        // Industrial Obsidian
        background: {
          primary: "#070B0E",
          // Added for consistency with existing CSS
          DEFAULT: "#070B0E",
        },
        // Brushed Gunmetal surface
        surface: {
          DEFAULT: "#0F161C",
          border: "rgba(255,255,255,0.08)",
        },
        // Precision Teal brand accent
        teal: {
          DEFAULT: "#0D9488",
          600: "#14B8A6",
        },
        // Safety Amber highlights
        amber: {
          DEFAULT: "#F59E0B",
        },
        // Dark mode variants
        dark: {
          background: "#070B0E",
          surface: "#0F161C",
          teal: "#0D9488",
          amber: "#F59E0B",
        },
      },
      fontFamily: {
        // Industrial display headings
        display: ["Space Grotesk", "Syne", "sans-serif"],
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