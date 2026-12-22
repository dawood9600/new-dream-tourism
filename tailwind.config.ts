import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FAF9F6",
          100: "#F4F0E8",
          200: "#E8E0D2",
          300: "#D5C7AE",
          400: "#B8A280",
          500: "#9A805B",
        },
        amberx: {
          DEFAULT: "#D97706",
          light: "#F59E0B",
          dark: "#B45309",
          soft: "#FEF3C7",
        },
        charcoal: {
          DEFAULT: "#111827",
          soft: "#1F2937",
          deep: "#0B0F19",
          muted: "#374151",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(17, 24, 39, 0.04), 0 8px 24px -12px rgba(17, 24, 39, 0.08)",
        "card-hover": "0 4px 12px rgba(17, 24, 39, 0.06), 0 18px 36px -14px rgba(17, 24, 39, 0.14)",
        float: "0 12px 40px -10px rgba(17, 24, 39, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
