// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "./src/**/*.css"],
  theme: {
    extend: {
      colors: {
        primary: "#aa3bff",
        "primary-dark": "#c084fc",
        background: "var(--bg)",
        foreground: "var(--text)"
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease-out forwards"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  darkMode: "class",
  plugins: []
};
