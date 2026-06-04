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
        primary: "#076cec",
        secondary: "#35c7df",
        tertiary: "#263036",
        heading: "#003242",
        nav: "#030d1d",
        muted: "#6d6c6c",
        surface: "#f4f8fc",
        "surface-alt": "#eef6ff",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        heading: ["var(--font-titillium)", "system-ui", "sans-serif"],
        body: ["var(--font-roboto)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        medik: "0 22px 29px 0 rgba(7, 108, 236, 0.1)",
        "medik-accent": "-5px -5px 0px 0px #076cec",
        "medik-secondary": "5px 5px 0px 0px #35c7df",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "color-cycle": "colorCycle 4s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        colorCycle: {
          "0%": { color: "#076cec" },
          "50%": { color: "#35c7df" },
          "100%": { color: "#263036" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
