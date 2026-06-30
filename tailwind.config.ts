import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a0e1a",
          deep: "#060911",
          panel: "#0d1321",
          border: "#1c2638",
        },
        glow: {
          DEFAULT: "#00ff9d",
          bright: "#39ff14",
          dim: "#00b377",
        },
        ink: {
          DEFAULT: "#0f172a",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 8px rgba(0, 255, 157, 0.55), 0 0 24px rgba(0, 255, 157, 0.25)",
        "glow-lg": "0 0 16px rgba(0, 255, 157, 0.6), 0 0 48px rgba(0, 255, 157, 0.3)",
        "glow-soft": "0 0 12px rgba(0, 255, 157, 0.18)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "8%": { opacity: "0.4" },
          "10%": { opacity: "1" },
          "20%": { opacity: "0.7" },
          "22%": { opacity: "1" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 8px rgba(0,255,157,0.4), 0 0 20px rgba(0,255,157,0.15)" },
          "50%": { boxShadow: "0 0 16px rgba(0,255,157,0.7), 0 0 40px rgba(0,255,157,0.35)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flicker: "flicker 2.4s ease-in-out 1",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        scan: "scan 6s linear infinite",
        "fade-in": "fade-in 0.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
