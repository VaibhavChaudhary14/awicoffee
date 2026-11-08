/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Brand Identity Palette from November 2026 Guidelines
        forest: {
          DEFAULT: "#0D4D31",
          deep: "#083321",
          light: "#176342",
          card: "#0D4D31",
        },
        cream: {
          DEFAULT: "#F5EBD7",
          light: "#FFFBF5",
          surface: "#EFE3CB",
          dark: "#E4D4B6",
          card: "#FFFFFF",
        },
        saffron: {
          DEFAULT: "#D1944A",
          dark: "#B87E38",
          light: "#E5AB64",
          tint: "rgba(209, 148, 74, 0.16)",
        },
        sage: {
          DEFAULT: "#9DB58A",
          dark: "#849B72",
          light: "#B8CBA9",
          tint: "rgba(157, 181, 138, 0.2)",
        },
        brand: {
          forest: "#0D4D31",
          cream: "#F5EBD7",
          saffron: "#D1944A",
          sage: "#9DB58A",
          // Backward compatibility mappings
          orange: "#D1944A",
          yellow: "#D1944A",
          brown: "#0D4D31",
        },
        dock: {
          surface: "#0D4D31",
          border: "#176342",
          card: "#083321",
          cardHover: "#176342",
          cardActive: "#9DB58A",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
        editorial: ["var(--font-fraunces)", "Fraunces", "serif"],
        chunky: ["var(--font-fraunces)", "Fraunces", "Fredoka", "serif"],
        sans: ["var(--font-dmsans)", "DM Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      borderRadius: {
        pill: "9999px",
        "2xl": "1.25rem",
        "3xl": "2rem",
      },
      boxShadow: {
        forest: "0 8px 0px 0px #0D4D31",
        "forest-sm": "0 4px 0px 0px #0D4D31",
        chunky: "0 8px 0px 0px #0D4D31",
        "chunky-sm": "0 4px 0px 0px #0D4D31",
        warm: "0 10px 30px -5px rgba(13, 77, 49, 0.12), 0 4px 12px -2px rgba(13, 77, 49, 0.06)",
        dock: "0 20px 50px -10px rgba(8, 51, 33, 0.5), 0 0 0 1px rgba(23, 99, 66, 0.5)",
        pill: "0 6px 20px -3px rgba(209, 148, 74, 0.35)",
        soft: "0 4px 20px rgba(13, 77, 49, 0.08)",
      },
      animation: {
        "float-gentle": "subtleFloat 6s ease-in-out infinite",
        "float-slow": "subtleFloatSlow 8s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 2.5s ease-in-out infinite",
        scroll:
          "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
        spotlight: "spotlight 2s ease .75s 1 forwards",
      },
      keyframes: {
        scroll: {
          to: {
            transform: "translate(calc(-50% - 0.5rem))",
          },
        },
        spotlight: {
          "0%": {
            opacity: 0,
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: 1,
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        subtleFloat: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(0.8deg)" },
        },
        subtleFloatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(10px) rotate(-1deg)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.85, transform: "scale(0.98)" },
        },
      },
    },
  },
  plugins: [],
};
