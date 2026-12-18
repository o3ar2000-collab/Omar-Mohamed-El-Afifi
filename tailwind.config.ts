import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101D32",
        teal: "#159F91",
        mint: "#5DE0D0",
        gold: "#D5A64A",
        paper: "#F5F7FA"
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
        tajawal: ["var(--font-tajawal)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 12px 40px rgba(16, 29, 50, .08)"
      }
    }
  },
  plugins: []
};
export default config;
