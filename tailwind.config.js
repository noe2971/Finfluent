/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Security-paper background and the ink it is printed with.
        paper: { DEFAULT: "#F2F3EF", deep: "#E8EAE3", card: "#FFFFFF" },
        ink: {
          DEFAULT: "#1F1A3D",
          950: "#120E28",
          900: "#1F1A3D",
          800: "#2B2650",
          700: "#3A3560",
          600: "#4A4570",
          500: "#5A5679",
          // Darkened so small secondary text passes WCAG AA on white and paper.
          400: "#6E6A8A",
          300: "#B4B2C5",
          200: "#D3D2DE",
          100: "#E5E4EC",
          50: "#F3F2F7",
        },
        // Money: balances, gains, the primary data colour.
        note: { DEFAULT: "#16775A", dark: "#0F5A44", light: "#2FA47F", bright: "#5FD3A8", tint: "#E3F2EC" },
        // Learning and the AI coach.
        lavender: { DEFAULT: "#8174E0", dark: "#5446C2", light: "#B3A9F5", tint: "#EEECFB" },
        // Achievements and highlights.
        marigold: { DEFAULT: "#F0A230", dark: "#8F5806", light: "#FFC871", tint: "#FDF1DC" },
        // Losses, overspending and errors.
        rose: { DEFAULT: "#C0394F", dark: "#97263A", light: "#F2A7B4", tint: "#FBE8EB" },
      },
      fontFamily: {
        // Eczar: a sturdy display serif drawn for Latin and Devanagari together.
        display: ["Eczar", "Georgia", "serif"],
        sans: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        panel: "20px",
        control: "10px",
      },
      boxShadow: {
        lift: "0 1px 0 rgba(31,26,61,0.04), 0 12px 32px -12px rgba(31,26,61,0.18)",
        float: "0 24px 60px -20px rgba(31,26,61,0.35)",
        note: "0 40px 80px -30px rgba(10,6,30,0.85), 0 18px 36px -18px rgba(10,6,30,0.6)",
        glow: "0 0 0 1px rgba(95,211,168,0.35), 0 12px 40px -10px rgba(95,211,168,0.55)",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
