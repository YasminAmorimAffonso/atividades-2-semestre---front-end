/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#0ea5e9', // exemplo de cor custom
        }
      }
    }
  },
  plugins: [],
}
