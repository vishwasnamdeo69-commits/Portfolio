import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#f6f6f6",
          secondary: "#efefef",
          pure: "#ffffff",
        },
        ink: {
          DEFAULT: "#111111",
          soft: "#2b2b2b",
          mute: "#5f5f5f",
        },
        accent: {
          blue: "#4f7cff",
          violet: "#836FFF",
          navy: "#091326",
        },
        line: {
          soft: "rgba(0,0,0,0.06)",
          border: "rgba(0,0,0,0.08)",
        },
      },
      fontFamily: {
        display: ["var(--font-space)", "Inter", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.14em",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        pill: "0 8px 32px -8px rgba(0,0,0,0.18), 0 2px 8px -2px rgba(0,0,0,0.06)",
        card: "0 30px 60px -30px rgba(15,23,42,0.18), 0 8px 24px -12px rgba(15,23,42,0.08)",
        glow: "0 0 60px rgba(79,124,255,0.18)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulse2: "pulse2 3.6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulse2: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
