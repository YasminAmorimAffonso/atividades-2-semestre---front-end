// Import React (necessário para JSX)
import React from 'react'

// Componente Button reutilizável.
// - props:
//   - children: conteúdo do botão (texto ou ícones)
//   - variant: 'primary' | 'secondary' (controla classes CSS criadas em index.css)
//   - className: classes adicionais que o consumidor queira passar
export default function Button({ children, variant = 'primary', className = '', ...props }) {
  // determina a classe base do botão
  // 'btn' vem do index.css (usamos @apply para composição)
  // 'btn-primary' / 'btn-secondary' definem variantes de cor
  const base = 'btn'
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary'

  // junta as classes (base + variante + possíveis classes extras passadas via prop)
  // e as entrega para o elemento <button>
  const classes = `${base} ${variantClass} ${className}`.trim()

  // retorna o botão - passamos "props" para suportar onClick, disabled, type etc.
  return (
    // cada atributo aqui pode ser explicado para os alunos:
    // - type: permite controlar o comportamento do botão em um <form>
    // - className: classes CSS
    // - {...props}: permite passar onClick, disabled, aria-*, etc.
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
