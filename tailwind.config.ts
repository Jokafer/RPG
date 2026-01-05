import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        panel: "#121418",
        card: "#171a1f",
        border: "rgba(255,255,255,0.08)",
        muted: "#8a93a3",
        accent: "#7c5cff",
        accentSoft: "rgba(124,92,255,0.18)",
        success: "#4ade80",
        danger: "#f87171",
        warning: "#fbbf24"
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
        card: "0 4px 16px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};

export default config;
