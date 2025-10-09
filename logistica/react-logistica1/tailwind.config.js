/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {

      colors: {

        brand: {

          50: "#f5fbff",
          100: "#e6f5ff",
          500: "#0ea5e9",
          700: "#0a7490",

        },


      },

      borderRadius: {

        xl: '1rem',

      }

    },
  },
  plugins: [],
}
