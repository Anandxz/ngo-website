import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        serifDisplay: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-manrope)", "Arial", "sans-serif"]
      },
      colors: {
        brand: {
          ink: "#132326",
          forest: "#123f3d",
          teal: "#2f706d",
          sage: "#dce9de",
          ivory: "#fbf7ec",
          gold: "#b59a44",
          sky: "#d9edf2"
        }
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.045)" }
        },
        softPulse: {
          "0%, 100%": { opacity: "0.62" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        fadeUp: "fadeUp 720ms ease-out both",
        fadeIn: "fadeIn 600ms ease-out both",
        slowZoom: "slowZoom 7000ms ease-out both",
        softPulse: "softPulse 2400ms ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
