import React from 'react'
import TruckList from './components/TruckList'
import DeliveryForm from './components/DeliveryForm'
import './index.css' // importa estilos (Tailwind + nossos @apply)

export default function App() {
  // Aqui podemos mostrar o layout com grid (Tailwind) e usar as classes
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-blue-600">Painel de Logística 🚚</h1>
        <p className="text-gray-600">Exemplo didático com Tailwind + @apply + componentes</p>
      </header>

      <main className="grid md:grid-cols-3 gap-6">
        {/* contador poderia estar aqui (exemplo simples), mas o foco é Button + @apply */}
        <div className="card">
          <h3 className="font-semibold mb-2">Resumo</h3>
          <p className="text-sm text-gray-600">Exemplo de projeto para ensino de React + Tailwind.</p>
        </div>

        {/* Lista de entregas */}
        <TruckList />

        {/* Formulário de cadastro */}
        <DeliveryForm />
      </main>
    </div>
  )
}
