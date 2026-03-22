import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "monospace"],
        mono: ["var(--font-share-tech-mono)", "monospace"],
      },
      colors: {
        bg: "#030306",
        surface: "#0a0a0f",
        "neon-cyan": "#00ffff",
        "neon-pink": "#ff0077",
        "neon-purple": "#7000ff",
        "neon-green": "#00ff41",
        "text-dim": "#555577",
      },
      animation: {
        "rgb-border": "rgb-border 3s linear infinite",
        glitch: "glitch 2s step-end infinite",
        scanline: "scanline 8s linear infinite",
        flicker: "flicker 0.15s infinite",
        "pulse-neon": "pulse-neon 2s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        blob: "blob 8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        "rgb-border": {
          "0%": { "border-color": "#00ffff" },
          "33%": { "border-color": "#ff0077" },
          "66%": { "border-color": "#7000ff" },
          "100%": { "border-color": "#00ffff" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        "pulse-neon": {
          "0%, 100%": { boxShadow: "0 0 5px #00ffff, 0 0 20px #00ffff33" },
          "50%": { boxShadow: "0 0 20px #00ffff, 0 0 60px #00ffff66" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" },
          "25%": { borderRadius: "58% 42% 75% 25% / 76% 46% 54% 24%" },
          "50%": { borderRadius: "50% 50% 33% 67% / 55% 27% 73% 45%" },
          "75%": { borderRadius: "33% 67% 58% 42% / 63% 68% 32% 37%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
