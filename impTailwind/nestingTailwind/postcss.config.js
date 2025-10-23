// postcss.config.js
export default {
  plugins: {
    // postcss-nesting deve vir antes do tailwind para processar regras aninhadas
    'postcss-nesting': {},
    tailwindcss: {},
    autoprefixer: {},
  },
}
