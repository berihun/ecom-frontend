/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "banner-color1": "#FDC200",
        "banner-color2": "#FF2C2C",
        "banner-color3": "#21AD61",
        "banner-color4": "#723DA6",
      },
    },
  },
  plugins: [],
};