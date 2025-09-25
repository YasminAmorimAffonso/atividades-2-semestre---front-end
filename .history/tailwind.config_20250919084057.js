/** @type {import('tailwindcss').Config} */
export default {
  content: [
    ".index.html", //Arquivo base HTML do Vite
    "./src/**/*.{js,ts,jsx,tsx}", //Pega todos os arquivos do React
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

