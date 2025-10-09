import React, { useState } from 'react'
import Button from './ui/Button' // usamos nosso botão padrão

export default function TruckList() {
  // estado local com lista de entregas (cada item tem id, destino, status)
  const [deliveries, setDeliveries] = useState([
    { id: 1, destino: 'São Paulo', status: 'Em trânsito' },
    { id: 2, destino: 'Curitiba', status: 'Concluída' },
  ])

  // remover por id (gestão imutável do estado)
  const removeDelivery = (id) => {
    // filter retorna uma nova array sem o item removido
    setDeliveries((prev) => prev.filter((d) => d.id !== id))
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Entregas Atuais</h3>

      {/* renderização condicional: mostra mensagem quando array vazio */}
      {deliveries.length === 0 ? (
        <p className="text-gray-500 italic">Nenhuma entrega registrada.</p>
      ) : (
        <ul>
          {/* percorre cada entrega e renderiza um item.
              A prop key é obrigatória para listas no React e deve ser única e estável.
          */}
          {deliveries.map((d) => (
            <li key={d.id} className="flex justify-between items-center py-2 border-b">
              <div>
                <div className="font-medium">{d.destino}</div>
                <div className="text-sm text-gray-500">{d.status}</div>
              </div>

              {/* usamos nosso botão reutilizável */}
              <Button variant="secondary" onClick={() => removeDelivery(d.id)}>
                Remover
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
