import React from 'react'
import { useContextoCarrito } from '../contexto/ContextoCarrito'

export default function Carrito() {
  const { carrito, quitarDelCarrito, actualizarCantidad, vaciarCarrito, total } = useContextoCarrito()

  if (carrito.length === 0) return <div className="p-3">El carrito está vacío</div>

  return (
    <div>
      {carrito.map(item => (
        <div key={item.id} className="d-flex align-items-center mb-3 border-bottom pb-2">
          <img src={item.image} alt="" style={{ width: 64, height: 64, objectFit: 'contain' }} />
          <div className="ms-3 flex-grow-1">
            <div>{item.title}</div>
            <div>${item.price.toFixed(2)} </div>
          </div>
          <div className="d-flex align-items-center">
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => actualizarCantidad(item.id, Number(e.target.value))}
              style={{ width: 70 }}
              className="form-control form-control-sm me-2"
            />
            <button className="btn btn-sm btn-danger" onClick={() => quitarDelCarrito(item.id)}>Quitar</button>
          </div>
        </div>
      ))}

      <div className="d-flex justify-content-between align-items-center mt-3">
        <strong>Total: ${total.toFixed(2)}</strong>
        <div>
          <button className="btn btn-outline-danger me-2" onClick={vaciarCarrito}>Vaciar</button>
        </div>
      </div>
    </div>
  )
}
