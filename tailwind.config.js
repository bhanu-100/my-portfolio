/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00eaff",
        dark: "#0a0f1f",
        light: "#d9f7ff",
      },
    },
  },
  plugins: [],
};
