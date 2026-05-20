/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: [
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif"
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      colors: {
        midnight: "#0b1220",
        ink: "#dbe4f0",
        charcoal: "#aeb9c9",
        muted: "#8290a6",
        line: "#26364d",
        panel: "#101827",
        pearl: "#0d1524",
        mist: "#182236",
        accent: "#86bff8"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.24)",
        premium: "0 30px 90px rgba(0, 0, 0, 0.34), 0 0 60px rgba(134, 191, 248, 0.06)",
        card: "0 16px 50px rgba(0, 0, 0, 0.20)"
      }
    }
  },
  plugins: []
};
