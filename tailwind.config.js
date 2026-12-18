/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#050E33", // hero / footer background
        navy: "#0A1F6B", // primary deep navy
        electric: "#1F7BFF", // electric blue
        neon: "#38D6FF", // cyan accent
        mist: "#EEF5FF", // very light blue page background
        ink: "#0A1640", // text on light
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        body: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: { glow: "0 14px 40px -14px rgba(31,123,255,.55)" },
    },
  },
  plugins: [],
};
