/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}", "../shared/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#09111d",
        mist: "#b2bfce",
        ember: "#f59e0b",
        surf: "#60a5fa",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(8, 15, 26, 0.45)",
      },
      animation: {
        rise: "rise 0.55s ease-out both",
      },
      keyframes: {
        rise: {
          "0%": { opacity: 0, transform: "translateY(18px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
