// tailwind.config.js
// Aqui configuramos: caminhos de arquivo para 'content' (onde Tailwind deve procurar classes),
// customizações do tema (cores, espaçamentos, radii etc.) e plugins (ex.: forms).

// Import opcional de plugin oficial (ex.: forms). Você deve instalá-lo: npm i -D @tailwindcss/forms
import forms from '@tailwindcss/forms'

// Exporta a configuração (Esm)
export default {
  // 'content' diz ao Tailwind onde procurar classes usadas no seu projeto
  content: [
    './index.html',        // necessário para o template HTML
    './src/**/*.{js,jsx}', // inclui todos os arquivos JS/JSX dentro de src
  ],
  // 'theme.extend' permite adicionar/alterar tokens (cores, espaçamentos...)
  theme: {
    extend: {
      // Exemplo: adicionando 'brand' como cor customizada
      colors: {
        brand: {
          50: '#f5fbff',
          100: '#e6f5ff',
          500: '#0ea5e9', // use `bg-brand-500` por exemplo
          700: '#0a7490',
        },
      },
      borderRadius: {
        xl: '1rem', // sobrescreve/acomoda o token `xl`
      },
    },
  },
  // Plugins oficiais ou customizados
  plugins: [
    forms, // plugin de formulários do Tailwind (ajuda inputs, selects) - opcional.
    // você pode adicionar plugins adicionais aqui.
  ],
}
