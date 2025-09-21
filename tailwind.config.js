/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFFFF",
        accent: "#D1A54A",
        warmLight: "#FAF9F6",
        darkText: "#222222",
      },
      fontFamily: {
        body: ["Helvetica Neue", "Arial", "sans-serif"],
        heading: ["Arial Black", "Arial", "sans-serif"],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.2" }],
        h2: ["2.5rem", { lineHeight: "1.3" }],
        h3: ["1.875rem", { lineHeight: "1.4" }],
        body: ["1rem", { lineHeight: "1.6" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
      },
      spacing: {
        sectionLarge: "6rem",
        sectionMedium: "4rem",
        sectionSmall: "2rem",
      },
      borderRadius: {
        md: "0.5rem",
        lg: "1rem",
      },
      maxWidth: {
        content: "60ch",
        hero: "70ch",
      },
    },
  },
  plugins: [],
};
