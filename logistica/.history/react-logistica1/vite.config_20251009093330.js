// Importa a função para definir a config do Vite
import { defineConfig } from 'vite'
// Plugin para React (JSX / Fast Refresh)
import react from '@vitejs/plugin-react'
// Plugin oficial do Tailwind para Vite — recomendado para Vite (mais rápido e seguro).
// Instalamos esse pacote com: npm install -D @tailwindcss/vite
import tailwindcss from '@tailwindcss/vite'

// Exporta a configuração do Vite (ES Module)
export default defineConfig({
  // Plugins que o Vite usará ao rodar e buildar o projeto
  plugins: [
    react(),       // habilita suporte React/JSX no Vite
    tailwindcss(), // integra Tailwind diretamente ao pipeline do Vite (recomendado pela doc). :contentReference[oaicite:5]{index=5}
  ],
})
