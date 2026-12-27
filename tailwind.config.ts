import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        space: "#020a05",      // page background (deep green-black)
        deep: "#04150c",       // darker panels
        panel: "#071d11",      // card panels
        panel2: "#0a2917",     // lighter panels / hover
        line: "#1d4b2c",       // subtle borders
        neon: "#4ade80",       // primary neon green
        lime: "#a3e635",       // lime accent
        mint: "#86efac",       // soft green for secondary text
        cyan: "#67e8f9",       // sparing cyan accent
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        head: ["var(--font-head)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(74, 222, 128, 0.22)",
        "glow-sm": "0 0 12px rgba(74, 222, 128, 0.18)",
        "glow-lg": "0 0 60px rgba(74, 222, 128, 0.28)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "spin-slower": { to: { transform: "rotate(-360deg)" } },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "drop-shadow(0 0 6px rgba(74,222,128,.5))" },
          "50%": { opacity: ".85", filter: "drop-shadow(0 0 18px rgba(74,222,128,.8))" },
        },
        scan: {
          "0%": { top: "-10%" },
          "100%": { top: "110%" },
        },
        plane: {
          "0%": { offsetDistance: "0%" },
          "100%": { offsetDistance: "100%" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 22s linear infinite",
        "spin-slower": "spin-slower 14s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        scan: "scan 7s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
