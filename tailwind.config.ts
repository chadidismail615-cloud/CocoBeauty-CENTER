import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Inverted to a light editorial palette while preserving class names
        velvet: {
          DEFAULT: "#FAF5EC",
          50: "#FFFDF8",
          100: "#F6EFE3",
          900: "#EFE6D4",
        },
        alabaster: {
          DEFAULT: "#1A1410",
          warm: "#2A1F18",
        },
        champagne: {
          DEFAULT: "#B88A4E",
          deep: "#8E6735",
          light: "#D9B886",
        },
        rose: {
          emerald: "#9B6B5C",
          smoke: "#7A4F46",
        },
        bg: "var(--bg)",
        fg: "var(--fg)",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
        arabic: ["var(--font-arabic)", "serif"],
      },
      letterSpacing: {
        editorial: "-0.03em",
        whisper: "0.32em",
      },
      animation: {
        "marquee": "marquee 60s linear infinite",
        "marquee-rev": "marquee-rev 60s linear infinite",
        "shimmer": "shimmer 6s ease-in-out infinite",
        "float-slow": "float 14s ease-in-out infinite",
        "liquid-pulse": "liquid-pulse 4s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-30px) rotate(2deg)" },
        },
        "liquid-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.4" },
          "50%": { transform: "scale(1.08)", opacity: "0.7" },
        },
      },
      backgroundImage: {
        "champagne-grain": "radial-gradient(ellipse at top, rgba(227,199,158,0.12), transparent 60%), radial-gradient(ellipse at bottom, rgba(155,107,92,0.08), transparent 60%)",
        "velvet-mesh": "radial-gradient(at 20% 10%, rgba(217,184,134,0.22) 0px, transparent 55%), radial-gradient(at 80% 90%, rgba(184,138,78,0.18) 0px, transparent 55%), radial-gradient(at 50% 50%, rgba(250,245,236,0) 0px, transparent 70%)",
      },
      transitionTimingFunction: {
        liquid: "cubic-bezier(0.22, 1, 0.36, 1)",
        silk: "cubic-bezier(0.83, 0, 0.17, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
