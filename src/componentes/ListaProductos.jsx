import React from 'react'
import TarjetaProducto from './TarjetaProducto'

export default function ListaProductos({ productos, onAgregar }) {
  return (
    <div className="row g-3 mt-3">
      {productos.map(p => (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id}>
          <TarjetaProducto producto={p} onAgregar={onAgregar} />
        </div>
      ))}
    </div>
  )
}
