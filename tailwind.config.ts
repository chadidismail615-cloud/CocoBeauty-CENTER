import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /* Canvas — warm alabaster linen */
        linen: {
          DEFAULT: "#FAF7F2",
          deep: "#F3EDE2",
          card: "#FFFDFA",
        },
        /* Primary text — deep obsidian espresso */
        espresso: {
          DEFAULT: "#1A1412",
          soft: "#4A3F3A",
          muted: "#6E615A",
        },
        /* Brand — deep cherry velvet */
        cherry: {
          DEFAULT: "#4A0E17",
          hover: "#32080E",
          tint: "#6B1F2B",
        },
        /* Metallic — muted antique bronze */
        bronze: {
          DEFAULT: "#C5A059",
          deep: "#B89569",
          soft: "#D8BE8D",
        },

        /* ---- Legacy aliases -------------------------------------------------
           The pre-rebuild components use velvet/alabaster/champagne class names.
           Mapping them onto the new palette keeps untouched components coherent
           instead of stranding them on the old cream/gold scheme. Remove these
           once every component has been migrated to the names above. */
        velvet: { DEFAULT: "#FAF7F2", 50: "#FFFDFA", 100: "#F3EDE2", 900: "#EDE4D6" },
        alabaster: { DEFAULT: "#1A1412", warm: "#4A3F3A" },
        champagne: { DEFAULT: "#C5A059", deep: "#B89569", light: "#D8BE8D" },
        rose: { emerald: "#6B1F2B", smoke: "#4A0E17" },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-body)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        arabic: ["var(--font-body)", "Segoe UI", "Tahoma", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.03em",
        whisper: "0.2em",
        wide: "0.15em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        /* Ambient dark-cherry diffusion — tinted to the canvas, never pure black */
        ambient: "0 24px 60px -28px rgba(74, 14, 23, 0.16), 0 4px 16px -6px rgba(74, 14, 23, 0.06)",
        lift: "0 36px 80px -32px rgba(74, 14, 23, 0.26), 0 8px 24px -10px rgba(74, 14, 23, 0.10)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.65)",
      },
      backgroundImage: {
        "linen-wash":
          "radial-gradient(at 18% 8%, rgba(197,160,89,0.10) 0px, transparent 55%), radial-gradient(at 82% 88%, rgba(74,14,23,0.07) 0px, transparent 55%), linear-gradient(170deg, #FAF7F2 0%, #F3EDE2 100%)",
        "cherry-bronze": "linear-gradient(135deg, #4A0E17 0%, #C5A059 100%)",
      },
      animation: {
        marquee: "marquee 60s linear infinite",
        "marquee-rev": "marquee-rev 60s linear infinite",
        shimmer: "shimmer 6s ease-in-out infinite",
        "float-slow": "float 14s ease-in-out infinite",
        "liquid-pulse": "liquid-pulse 4s ease-in-out infinite",
        "halo": "halo 3.6s ease-in-out infinite",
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
        halo: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.06)" },
        },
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
