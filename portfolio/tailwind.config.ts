import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark base with electric accent + soft glow
        slate: {
          950: "#0a0e1a", // Deep dark base
        },
        // Electric accent (cyan/purple hybrid)
        electric: {
          50: "#f0f7ff",
          100: "#e0efff",
          400: "#00d9ff", // Electric cyan
          500: "#00b8e6",
          600: "#0088cc",
        },
        // Soft secondary glow (soft purple/pink)
        glow: {
          300: "#e8d5f2",
          400: "#d4b5ff",
          500: "#c084fc",
        },
      },
      fontFamily: {
        // Display: Expressive, bold
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        // Body: Clean, readable
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        // Mono: Tags, code snippets
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        display: ["4.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["5.625rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-sm": ["3.375rem", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        h1: ["3rem", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        h2: ["2.25rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        h3: ["1.875rem", { lineHeight: "1.3" }],
        h4: ["1.5rem", { lineHeight: "1.35" }],
        body: ["1.0625rem", { lineHeight: "1.6", letterSpacing: "-0.003em" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.6" }],
        tag: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.05em" }],
      },
      spacing: {
        // Spacing scale: 4px base
        xs: "0.25rem", // 4px
        sm: "0.5rem", // 8px
        md: "1rem", // 16px
        lg: "1.5rem", // 24px
        xl: "2rem", // 32px
        "2xl": "2.5rem", // 40px
        "3xl": "3rem", // 48px
        "4xl": "4rem", // 64px
        "5xl": "5rem", // 80px
        "6xl": "6rem", // 96px
      },
      borderRadius: {
        xs: "0.375rem", // 6px
        sm: "0.5rem", // 8px
        md: "0.75rem", // 12px
        lg: "1rem", // 16px
        xl: "1.5rem", // 24px
        "2xl": "2rem", // 32px
        "3xl": "3rem", // 48px
      },
      boxShadow: {
        // Soft shadows for depth
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        // Glow shadows
        "glow-sm": "0 0 12px rgba(0, 217, 255, 0.3), 0 0 24px rgba(0, 217, 255, 0.15)",
        "glow-md": "0 0 20px rgba(0, 217, 255, 0.4), 0 0 40px rgba(0, 217, 255, 0.25)",
        "glow-lg": "0 0 30px rgba(0, 217, 255, 0.5), 0 0 60px rgba(0, 217, 255, 0.35)",
        "glow-purple": "0 0 20px rgba(192, 132, 252, 0.4), 0 0 40px rgba(192, 132, 252, 0.2)",
      },
      backgroundImage: {
        // Gradient mesh backgrounds
        "gradient-mesh": `
          linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, transparent 50%),
          linear-gradient(45deg, rgba(192, 132, 252, 0.08) 0%, transparent 50%)
        `,
        "gradient-mesh-dark": `
          radial-gradient(circle at 20% 50%, rgba(0, 217, 255, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(192, 132, 252, 0.1) 0%, transparent 50%)
        `,
      },
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
