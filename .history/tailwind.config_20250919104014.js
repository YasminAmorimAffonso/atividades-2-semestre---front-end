/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ garante que Tailwind analise todos os arquivos
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}