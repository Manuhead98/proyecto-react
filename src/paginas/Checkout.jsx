import React from 'react'
import { useContextoCarrito } from '../contexto/ContextoCarrito'

export default function Checkout() {
  const { carrito, total, vaciarCarrito } = useContextoCarrito()

  const handleConfirmar = () => {
    alert(`Compra simulada por $${total.toFixed(2)}. ¡Gracias!`)
    vaciarCarrito()
  }

  return (
    <div>
      <h2>Checkout</h2>
      <p>Items: {carrito.length}</p>
      <h4>Total: ${total.toFixed(2)}</h4>
      <button className="btn btn-primary" onClick={handleConfirmar}>Confirmar compra</button>
    </div>
  )
}
