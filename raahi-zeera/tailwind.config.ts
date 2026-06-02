import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-nunito)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      colors: {
        green: {
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          500: "#4CAF50",
          600: "#43A047",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
        },
        brand: {
          primary: "#1B5E20",
          secondary: "#4CAF50",
          accent: "#81C784",
          light: "#E8F5E9",
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "bubble-up": "bubbleUp 6s ease-in infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        bubbleUp: {
          "0%": { transform: "translateY(0) scale(0.8)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "100%": { transform: "translateY(-100vh) scale(1.2)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
