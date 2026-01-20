import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        onyx: "#050505", 
        gold: {
          DEFAULT: "#D4AF37", 
          light: "#F2D06B",
          dim: "rgba(212, 175, 55, 0.1)",
        },
        status: {
          green: "#00E096",
          amber: "#FFB946",
        },
        txt: {
          main: "#FFFFFF",
          muted: "#888888",
          dim: "#AAAAAA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "monospace"],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #D4AF37, #F2D06B)', 
      },
    },
  },
  plugins: [],
};
export default config;