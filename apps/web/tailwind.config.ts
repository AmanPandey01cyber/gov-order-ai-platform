import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Custom Government Visual Identity
        gov: {
          navy: {
            DEFAULT: "#0B2545",
            50: "#f0f4f9",
            100: "#dbe5f0",
            200: "#bacfe5",
            300: "#8fb3d6",
            400: "#5d90c3",
            500: "#3d73af",
            600: "#2d5992",
            700: "#254877",
            800: "#1e3a61",
            900: "#0B2545",
            950: "#061324"
          },
          saffron: {
            DEFAULT: "#EA580C",
            50: "#fff7ed",
            100: "#ffedd5",
            200: "#fed7aa",
            300: "#fdba74",
            400: "#fb923c",
            500: "#EA580C",
            600: "#c2410c",
            700: "#9a3412",
            800: "#7c2d12",
            900: "#431407"
          },
          gold: "#D97706",
          emerald: "#059669",
          slate: "#334155"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-lexend)", "var(--font-inter)", "sans-serif"]
      }
    },
  },
  plugins: [],
};
export default config;
