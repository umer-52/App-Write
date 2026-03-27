import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1.1" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      colors: {
        primary: {
          DEFAULT: "#fd366e",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#7c3aed",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#fe9458",
          foreground: "#0d0d0f",
        },
        muted: {
          DEFAULT: "rgba(255, 255, 255, 0.55)",
          foreground: "rgba(255, 255, 255, 0.45)",
        },
        background: {
          DEFAULT: "#0d0d0f",
          elevated: "#111113",
        },
        pink: {
          50: "#fdf2f8",
          100: "#fce7f3",
          200: "#fbcfe8",
          300: "#f9a8d4",
          400: "#f472b6",
          500: "#ec4899",
          600: "#db2777",
          700: "#be185d",
          800: "#9d174d",
          900: "#831843",
        },
        brand: {
          pink: "#fd366e",
          "pink-dark": "#c41a57",
          "pink-light": "#ff6b9d",
          orange: "#fe9458",
          purple: "#7c3aed",
          cyan: "#06b6d4",
          blue: "#1d4ed8",
        },
        dark: {
          50: "#18181b",
          100: "#141416",
          200: "#111113",
          300: "#0d0d0f",
          400: "#09090b",
        },
        gray: {
          850: "#1a1a2e",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(253,54,110,0.25) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        "pink-gradient": "linear-gradient(135deg, #fd366e 0%, #fe9458 100%)",
        "purple-gradient": "linear-gradient(135deg, #7c3aed 0%, #fd366e 100%)",
        "dark-gradient": "linear-gradient(180deg, #0d0d0f 0%, #141416 100%)",
        "hero-layered":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30,58,138,0.20) 0%, transparent 65%), radial-gradient(ellipse 70% 55% at 50% 0%, rgba(253,54,110,0.10) 0%, transparent 70%), linear-gradient(180deg, #09090b 0%, #0d0d0f 100%)",
        "shine-gradient":
          "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-up-delay": "fadeUp 0.6s ease-out 0.2s forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        marquee: "marquee 30s linear infinite",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        "slide-down": "slideDown 0.3s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08)",
        glow: "0 0 30px rgba(253, 54, 110, 0.3)",
        "glow-sm": "0 0 15px rgba(253, 54, 110, 0.2)",
        "glow-lg": "0 0 60px rgba(253, 54, 110, 0.4)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.4)",
        card: "0 1px 1px rgba(0,0,0,0.1), 0 4px 24px rgba(0,0,0,0.3)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderColor: {
        glass: "rgba(255,255,255,0.08)",
        "glass-hover": "rgba(255,255,255,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
