import React, { useState, useRef } from 'react'
import Button from './ui/Button'

export default function DeliveryForm() {
  // campo controlado (valor sincronizado com state)
  const [destination, setDestination] = useState('')

  // campo não-controlado (acessível via ref diretamente no DOM)
  const driverRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault() // evita reload automático do form

    // lê valor do input não-controlado via ref
    const driver = driverRef.current ? driverRef.current.value : ''

    // aqui você normalmente atualizaria o estado do pai ou chamaria uma API
    alert(`Destino: ${destination}\nMotorista: ${driver}`)

    // limpa o campo controlado
    setDestination('')
    // limpa o campo não-controlado
    if (driverRef.current) driverRef.current.value = ''
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Cadastrar Entrega</h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* input controlado */}
        <input
          type="text"
          placeholder="Destino"
          value={destination} // value vem do state -> controlado
          onChange={(e) => setDestination(e.target.value)} // atualiza state ao digitar
          className="border px-3 py-2 rounded-md"
        />

        {/* input não-controlado (ref usado para ler valor) */}
        <input
          type="text"
          placeholder="Nome do Motorista"
          ref={driverRef}
          className="border px-3 py-2 rounded-md"
        />

        {/* usamos o Button customizado */}
        <Button type="submit" variant="primary">Registrar</Button>
      </form>
    </div>
  )
}
