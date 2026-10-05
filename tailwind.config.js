/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // "House lights down" palette: plum-tinted near-black so the stage photos carry the colour.
        ink: {
          DEFAULT: "#0e0c10",
          raised: "#16131a",
          high: "#211d26",
        },
        bone: "#f2ece3",
        mute: "#a79f98",
        // Single accent: marigold, taken from the garlands and gilt work in the stage photos.
        marigold: {
          DEFAULT: "#e8a23f",
          soft: "#f1bd6f",
          deep: "#b97a22",
        },
        curtain: "#3a0d16",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Radius rule: interactive controls are full pills, media + cards 20px, nested media 14px.
      borderRadius: {
        card: "20px",
        inner: "14px",
      },
      maxWidth: {
        page: "1360px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      zIndex: {
        nav: "40",
        bar: "45",
        overlay: "60",
        grain: "70",
      },
    },
  },
  plugins: [],
};
