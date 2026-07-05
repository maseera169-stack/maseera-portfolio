/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        chamber: "#050505",
        "dust-1": "#2A1F16",
        "dust-2": "#5A4633",
        "dust-3": "#8C6A3E",
        "dust-4": "#C2A27C",
        "gold-1": "#D4AF37",
        "gold-2": "#FFD36E",
        "gold-3": "#FFF1C1",
        "warm-white": "#F7F2E8",
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        support: ["Cormorant Garamond", "serif"],
      },
    },
  },
  plugins: [],
};
