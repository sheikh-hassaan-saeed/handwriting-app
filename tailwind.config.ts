import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // lib/markdown.ts renders HTML with Tailwind classes (tables, links, lists)
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          DEFAULT: "#1B3499",
          sky: "#7FA8D8",
          soft: "#EEF2FB",
        },
      },
      fontFamily: {
        caveat: ["var(--font-caveat)", "cursive"],
        "homemade-apple": ["var(--font-homemade-apple)", "cursive"],
        "patrick-hand": ["var(--font-patrick-hand)", "cursive"],
        "dancing-script": ["var(--font-dancing-script)", "cursive"],
        "architects-daughter": ["var(--font-architects-daughter)", "cursive"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
