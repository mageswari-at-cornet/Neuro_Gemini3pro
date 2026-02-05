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
        // Clinical Semantics
        "neuro-cyan": {
          DEFAULT: "#06b6d4", // cyan-500
          dim: "rgba(6, 182, 212, 0.2)",
        },
        "neuro-red": {
          DEFAULT: "#ef4444", // red-500
          dim: "rgba(239, 68, 68, 0.2)",
        },
        "neuro-amber": {
          DEFAULT: "#f59e0b", // amber-500
          dim: "rgba(245, 158, 11, 0.2)",
        },
        "neuro-slate": "#64748b",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
      }
    },
  },
  plugins: [],
};
export default config;
