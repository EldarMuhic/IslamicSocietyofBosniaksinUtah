/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandGreen: '#2E8B57',  // dark green
        brandLight: '#E6F4EA',  // light green
      },
    },
  },
  plugins: [],
};
