import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171126",
        surface: "#FBFAFF",
        card: "#FFFFFF",
        line: "#E7E1F5",
        muted: "#6E6584",
        genz: {
          50: "#F5F2FC",
          100: "#EAE2F9",
          200: "#D3C1F2",
          300: "#B598E8",
          400: "#9269DB",
          500: "#7645CC",
          600: "#5F32AD",
          700: "#4B2589",
          800: "#331A5E",
          900: "#1F0F3D",
        },
        accent: "#C9A6FF",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(31, 15, 61, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
