import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: { 500: "#F97316", 600: "#EA580C" },
        civic: { 50: "#F8FAFC", 900: "#0F172A" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 40px -12px rgba(15, 23, 42, 0.12)",
        glass: "0 8px 32px rgba(79, 70, 229, 0.12)",
      },
      backgroundImage: {
        mesh: "radial-gradient(at 20% 20%, rgba(79,70,229,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(249,115,22,0.16) 0px, transparent 45%), radial-gradient(at 80% 80%, rgba(16,185,129,0.12) 0px, transparent 45%)",
      },
    },
  },
  plugins: [],
};
export default config;
