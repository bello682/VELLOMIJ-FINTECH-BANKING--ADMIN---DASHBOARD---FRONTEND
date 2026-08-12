export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        /* ── Dark base ── */
        navy: {
          950: "#04070F",
          900: "#0A0F1E",
          800: "#0F1629",
          700: "#151D35",
          600: "#1C2640",
        },
        /* ── Brand purple ── */
        brand: {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#6D28D9",
          700: "#5B21B6",
          800: "#4C1D95",
          900: "#3B0764",
        },
        /* ── Status ── */
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(109,40,217,0.15) 0%, rgba(76,29,149,0.05) 100%)",
      },
      boxShadow: {
        "brand-glow": "0 0 40px rgba(109, 40, 217, 0.25)",
        "brand-sm": "0 0 15px rgba(109, 40, 217, 0.15)",
        card: "0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)",
        "card-hover": "0 4px 20px rgba(0,0,0,0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 6s ease-in-out infinite",
        "slide-in": "slideIn 0.3s ease-out",
        "fade-up": "fadeUp 0.4s ease-out",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        slideIn: {
          from: { transform: "translateX(-100%)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        fadeUp: {
          from: { transform: "translateY(16px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
